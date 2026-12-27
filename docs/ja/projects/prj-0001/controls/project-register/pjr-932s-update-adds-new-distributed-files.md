---
specdojo:
  id: prj-0001:pjr-932s-update-adds-new-distributed-files
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-27T07:26:36Z"
  due_on: "2026-12-30"
  completed_at: "2026-12-27T07:48:29Z"
  conclusion: 一括の更新で新しく配るファイルも足し、足りないことを brief と doctor が知らせるようにした
  commit_type: fix
---

# PJR-932S update が、新しく配るファイルを足し、足りないことを知らせる

## 1. 概要

更新で新しく配るファイル（0.22.0 では skill specdojo-commit-message）が、一括の更新では入らず、起動時の注意にも数えられないため、足りないまま気づけない。

## 2. 入力

- 利用者の問い（2026-12-27）: 0.22.0 のリリースに向けて specdojo update の修正は必要ないか
- 0.21.0 から 0.22.0 の候補への更新で確かめた事実: 対話の y では skill が入る。--apply-unmodified では入らず、brief の注意は 8 件（足りない 2 件を含まない）と出て、流した後は注意が消える

## 3. 完了条件

- `update --files-only --apply-unmodified` が、手元に無く、配布の記録（`.specdojo/distributed-files.json`）にも無いファイルを、新しく配るファイルとして足す。記録にあるのに手元に無いファイル（利用者が消したもの）と、「置かない」と記録したファイルは足さず、一覧に残す。記録そのものが無い古いリポジトリでの扱いを決めて理由を書く。
- 対話の無い一覧で、由来の表示が「新しく配るファイル」と「利用者が消したファイル」を区別し、それぞれの足し方の案内が出る。
- `orchestrator brief` の `distributed-files` の注意と、`doctor` の件数に、新しく配るファイルの不足を数える。利用者が「置かない」と記録したものは数えない。`brief` が案内するコマンドを流すと、その注意が消える。
- 0.21.0 で `init` したリポジトリ（claude と codex）を 0.22.0 に上げた形を一時のリポジトリで作り、`--apply-unmodified` の 1 回で skill 2 ファイルが入り、`brief` の注意が消えることを確かめる。provider ごとの配布の対象に無いファイルは足さない。
- `@specdojo/update` は変えない。0.1.2 から呼ばれる `update --files-only` の終了コードと、確かめるだけの動き（ファイルを変えない）は変えない。
- 日英の文書（コマンドリファレンス・Quick Start・`brief` の注意の説明）を同じ内容に直し、翻訳元のハッシュを更新する。`index stale-translations --strict` で古い翻訳が 0 件であることを確かめる。
- 変更履歴のファイル・保護された設定・文書の `status` は変えない。変更履歴に書く事項は対応結果の小節に書く。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。

## 4. 作業内容

| No  | 作業                                 | 担当 | 状態 | メモ                                                                                                                                         |
| --- | ------------------------------------ | ---- | ---- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 指摘の場所を読み、今の動きを確かめる | DEV  | done | `--files-only` は無いファイルを由来不明（`unknown`）とし、`--apply-unmodified` は `stale` だけを適用、`brief`・`doctor` は無いファイルを除外 |
| 2   | 直してテストを足す                   | DEV  | done | cli の `src/update/`・`brief`・`doctor` を直し、単体テストを足した。日英の文書 3 組と翻訳元のハッシュを更新                                  |
| 3   | 検証し、対応結果にまとめる           | DEV  | done | 変えた範囲のテスト・型検査・整形・古い翻訳の検査を流した。実物の 0.21.0 の CLI を使う確かめは人に残した（対応結果の「残課題」）              |

## 5. 対応結果

### 5.1. 実施内容

- 原因: `update --files-only` は、手元に無いファイルを由来不明（`unknown`）の候補にしていた。`--apply-unmodified` は記録上配ったままの写し（`stale`）だけを適用し、`orchestrator brief` と `doctor` の集計は無いファイルを除いていた。このため新しく配るファイルは一括では入らず、注意にも数えられなかった。
- 分類: 手元に無いファイルは、配布の記録（`.specdojo/distributed-files.json`）にも無ければ新しく配るファイル（`new-file`）、記録にあれば利用者が消したファイル、有効な「置かない」の記録があれば置かないファイルとする。
- `--apply-unmodified`: 配ったままの写しの更新に加えて、新しく配るファイルを聞かずに足す。消したファイルと置かないファイルは足さない。`--dry-run` は足す予定だけを示す。
- 一覧: 新しく配るファイルは `new distributed file; not yet in this repository` と示し、`--apply-unmodified` で足せることを案内する。消したファイルと置かないファイルは別の一覧に理由とともに示し、`npx specdojo config scaffold --provider <name>`（既存を上書きせず無いファイルを足す）を案内する。
- `brief` と `doctor`: 新しく配るファイルの不足を件数に入れ、内訳に `new and not yet added` を足した。新しく配るファイルがあるときも `--apply-unmodified` を案内する。消したファイルと置かないファイルは数えない。
- 対象は provider ごとの配布の対象（使用中の provider の agent 定義・skill・rules）に限る。使っていない provider のファイルは足さない。

### 5.2. 記録の無い古いリポジトリでの扱い

記録そのものが無いリポジトリでは、無いファイルをすべて新しく配るファイルとして扱い、`--apply-unmodified` で足す。理由は次のとおり。

- 記録が無いと、利用者が消したファイルと新しく配るファイルを見分ける材料が無い。
- 足しても既存のファイルを上書きせず、変更ファイルの一覧に出るため、利用者が見て消せる。
- 同じ実行で、原本と同じ中身の写しの記録ができる。別の扱いにしても次の実行からは新しく配るファイルになり、実行の回数で結果が変わる。

置かないファイルは対話の `k` で記録すれば、次からは足されず数えられない。

### 5.3. 確かめたこと

- 前の版で claude と codex を配った一時のリポジトリ（今の `templates` から skill `specdojo-commit-message` を除いた原本で配り、記録を作った形）を、skill のある版へ上げた。`--apply-unmodified` の 1 回で `.agents/skills/specdojo-commit-message/SKILL.md` と `.claude/skills/specdojo-commit-message/SKILL.md` が入り、`brief` の `distributed-files` の注意が消えた。使っていない provider の配布先（`.opencode`・`opencode.json`・`.specdojo/antigravity`・`.github`）は作られなかった（`tests/src/update/new-distributed-files.test.ts`）。
- `--apply-unmodified` を付けない一覧では、ファイルも記録も変わらない。`update --files-only` の終了コードを決める処理は変えていない。`@specdojo/update`（`packages/update/`）は変えていない。
- 変えた範囲の単体テスト（79 ファイル、1304 件）、`tsc -b --noEmit`、変えたファイルの `prettier --check` が通った。
- `index stale-translations --strict`: 469 件、古い翻訳 0 件。

### 5.4. 成果物

- cli: `src/update/scaffold-drift.ts`・`src/update/run.ts`・`src/update/distributed-status.ts`・`src/orchestrator/brief.ts`・`src/doctor/doctor.ts`
- cli のテスト: `tests/src/update/new-distributed-files.test.ts`（新規）、`tests/src/update/run.test.ts`・`tests/src/update/scaffold-drift.test.ts`・`tests/src/doctor/doctor.test.ts`・`tests/src/orchestrator/brief.test.ts`
- cli の文書（日英）: コマンドリファレンスの導入と設定・オーケストレーター、Quick Start ガイド。英語版は翻訳元のハッシュを更新した。

### 5.5. 変更履歴に書く事項

- Fixed: `update --files-only --apply-unmodified` が、新しい版で新しく配るファイル（手元にも配布の記録にも無いファイル）を足すようにした。0.22.0 では skill `specdojo-commit-message` が該当する。
- Fixed: `orchestrator brief` の `distributed-files` の注意と `doctor` の `distributed files` が、新しく配るファイルの不足を数えるようにした。文言の内訳に `new and not yet added` が加わる。
- Changed: `update --files-only` が、利用者が消したファイルと「置かない」と記録したファイルを、足さないファイルの一覧として理由と戻し方とともに示す。
- Changed: 配布の記録が無いリポジトリでは、無いファイルを新しく配るファイルとして扱う（以前は由来不明として一覧に残した）。

### 5.6. 残課題

- 実物の 0.21.0 の CLI で `init` したリポジトリを 0.22.0 の候補へ上げる確かめは流していない。executor の環境ではスクリプトの実行が承認待ちで止まったため、同じ形を単体テストで作って確かめた。リリースの前に人が実物で 1 回確かめる。
- 設定から生成して配るファイル（`lefthook.yml` の `tools/`・workflow・`.devcontainer/`）で新しく配るファイルは、`--files-only` では今までどおり候補にしない。devcontainer は scaffold の条件を既存のファイルから推し量るため、無いファイルを足すと選んでいない構成のファイルを足すおそれがある。必要なら別の項目で扱う。
- オーケストレーターの定義の正本（cli の `.agents/specdojo-orchestrator.agent.md`）は、`--apply-unmodified` を「未編集の写しだけを更新する」と書いている。新しく配るファイルも足すことを書き足す案がある。写しの作り直しを伴うため、この項目では変えていない。
- 確かめ用のスクリプト `tmp/pjr-932s/e2e.sh` が project の worktree に残っている（削除が承認待ちで止まった）。`tmp/` は commit の対象外。

## 6. 関連ドキュメント

- [[specdojo:command-reference-setup|CLIコマンドリファレンス（導入と設定）]]: `update --files-only`・配った写しの記録・`doctor` の説明を直した。
- [[specdojo:command-reference-orchestrator|CLIコマンドリファレンス（オーケストレーター）]]: `brief` の `distributed-files` の注意の説明を直した。
- [[specdojo:quick-start-guide|Quick Start ガイド]]: `--apply-unmodified` の説明を直した。
