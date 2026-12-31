---
specdojo:
  id: prj-0001:pjr-7jpw-coordinator-scaffold
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-31T07:34:13Z"
  completed_at: "2026-12-31T09:12:02Z"
  conclusion: 統括の宣言・skill・権限設定・運用メモ・起動コマンドを置く config scaffold --coordinator を作った。Claude Code と Codex に対応する。0.24.0 に入れる
  derived_from:
    - PJR-T9Q7
  depends_on:
    - PJR-4QFT
---

# PJR-7JPW 統括の宣言・skill・権限設定・運用メモ・起動コマンドを置くコマンドを作る

## 1. 概要

統括の雛形はあるが置くコマンドが無く、手で写して書き換えている。統括の project に合わせて置けるようにする

## 2. 入力

- PJR-T9Q7 の「決定」と「設計の案」に従う。0.24.0 に入れる

## 3. 完了条件

- 統括の project の宣言（`coordinator.manages` と、管理される側の `coordinated_by`）を、設定へ書ける。片方だけの宣言を残さない。
- 統括の skill・権限設定・運用メモ・起動 script を、統括の project の ID と `base_path` に合わせて置ける（仮の名前は `config scaffold --coordinator`）。手で書き換える箇所が残らない。
- 起動 script は、統括の skill と権限設定で起動する。Claude Code と Codex に対応し、対応していない provider は、理由を示して何も書かずに止める。
- 今あるファイルは上書きしない。`--force` のときだけ上書きする。
- 配った写しは、ほかの配布ファイルと同じように `.specdojo/distributed-files.json` に記録し、`update` と `orchestrator brief` の注意の対象にする。統括を使わない利用者には、足りないファイルとして出さない。
- 権限設定は、今の雛形の拒否の範囲を広げない。
- `--dry-run` で、書くファイルと設定の差分を示す。
- 一時のリポジトリで、置いた後に `coordinator collect` が、管理する 2 つ以上の project を読める結合テストがある。
- 既存のリポジトリは、設定を変えずに今の形のまま動く。
- ガイドとリファレンスは、日本語版と英語版の両方を直す。
- 保護された設定（`.agents/`・`.claude/`・`.specdojo/`・`package.json` など）は変えない。変更が要るときは、文案を個票の対応結果と報告の `handoff` に書く。
- 足した動きの単体テストと、必要な結合テストがある。全件のテストは親の検証で確かめる。executor が流していないコマンドは、報告の `validations` に載せない。
- 迷った点は executor が決め、内容と理由を個票の対応結果に書く。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業                                                                                        | 担当   | 状態 | メモ                                                                            |
| --- | ------------------------------------------------------------------------------------------- | ------ | ---- | ------------------------------------------------------------------------------- |
| 1   | `config scaffold --coordinator` を作り、宣言・skill・権限設定・運用メモ・起動 script を置く | DEV    | done | `src/coordinator/scaffold.ts`・`scaffold-files.ts`                              |
| 2   | `templates/coordinator/` の雛形を差し込みの形に直し、起動の入口と英語の運用メモを足す       | DEV    | done | 許可と拒否の並びは変えていない                                                  |
| 3   | 配った写しの記録を、`update` と `orchestrator brief` の比較の対象にする                     | DEV    | done | `src/update/generated-drift.ts`                                                 |
| 4   | 単体テストと結合テストを書く                                                                | DEV    | done | 書いただけで、実行は親の検証に任せる                                            |
| 5   | ガイドとリファレンスの日本語版と英語版を直す                                                | DEV    | done | 英語版の `source_hash` も更新                                                   |
| 6   | Codex の実機で、起動と rule の読み込みを確かめる                                            | 利用者 | done | rule の読み込みと禁止はオーケストレーターが確かめた。起動は PJR-C3GF で確かめる |

## 5. 対応結果

### 5.1. 実施内容

`config scaffold --coordinator` を足した。統括の宣言と配布物を 1 回で置く。

```bash
npx specdojo config scaffold --coordinator --project prj-0000 \
  --manages prj-0001 --manages prj-0002 --provider claude --dry-run
```

- 書く前に宣言・provider・`base_path`・`package.json` を確かめ、誤りがあれば何も書かずに止まる。
- `coordinator.manages` と `coordinated_by` は、1 回の書き込みでそろえる。
- skill・権限設定・起動の入口・運用メモに、統括の project の ID と `base_path` を差し込む。
- 起動 script は `orch:coordinator:claude` と `orch:coordinator:codex`。
- 今あるファイルは残し、`--force` のときだけ上書きする。運用メモと同じ名前の npm script は `--force` でも残す。
- 配った写しを `.specdojo/distributed-files.json` に記録し、記録のある統括のファイルだけを `update` と `orchestrator brief` で比べる。
- ガイドに「統括の project を置く」の手順を、リファレンスにオプション・書くもの・止まる条件を足した。

保護された設定は変えていない。変更の文案も無い。

### 5.2. 決めたことと理由

- `--provider` は 1 回に 1 つとし、統括を起動する provider を指す。両方で起動するときは 2 回流す。
- `--project` を省けるのは、設定に統括が 1 つだけあるときに限る。ブランチや `current_project` から選ぶと、別の project を統括にするおそれがあるため。
- 統括はリポジトリに 1 つとする。skill と権限設定の置き場が 1 つのため。
- `--manages` は今の宣言へ足す。すでにこの統括を指している project も `manages` に入れ、片方だけの宣言を補う。
- 別のリポジトリの設定は書かない。相手がこの統括を指していなければ、相手に足す JSON を示して止める。
- Codex の rule は `<base_path>/.codex/rules/coordinator.rules` に置く。Codex は最上位から作業フォルダまでの `.codex/` を読むため、最上位に置くと、ほかの project のオーケストレーターまで close と `guarded-push` を拒まれ、拒否の範囲が広がる。根拠は <https://learn.chatgpt.com/docs/agent-configuration/rules.md> と <https://learn.chatgpt.com/docs/config-file/config-advanced.md>。
- Codex の sandbox は `--sandbox` でなく `-c sandbox_mode=workspace-write` で渡す。`orchestrator launch` も `--sandbox` を足すことがあり、重なると起動できないため。
- `base_path` が最上位・リポジトリの外・特殊な文字を含むときは拒む。書き込みの許可がリポジトリ全体へ広がるため。
- 運用メモは配った写しとして記録しない。利用者が書き足す文書で、違いを知らせても役に立たないため。
- 手で写した統括のファイルは比べない。書き換えて使う前提だったため、既存のリポジトリに新しい注意を出さないようにした。

### 5.3. 検証

- `npm run build`・`npm run check:src-imports` は成功した。
- `index stale-translations` は、古い英訳が 0 件だった。
- 足したテストは流していない。全件は親の検証で確かめる。
- コマンドの実物の動作も確かめていない。`config scaffold` は、`--dry-run` でも agent からの実行を拒まれるため。

### 5.4. 残課題

- Codex の実機での起動と、rule の読み込みが未確認。Codex でこのフォルダを信頼しないと rule は読まれないため、次の手順の案内に書いた。
- Codex の rule は統括の統合ブランチにだけ置くが、配った写しの記録は `main` に入る。このため `main` の作業ツリーでは、`update` の一覧に「消したファイル」として出ることがある。
- `orchestrator launch` は、`external_projects` と `repos` のリポジトリも編集できる場所に足す。前からの動きで、変えていない。ガイドに注意を書いた。
- skill の本文にある `daily_issues` と `max_derivation_depth` は、設定のキーとしては実装されていない。
- skill は、統括の project への question の起票を求める。ガイドの表では、統括の project で許す種類は epic・decision・todo で、食い違って見える。この項目の範囲の外のため直していない。

### 5.5. CHANGELOG に書く事項

- 追加: `config scaffold --coordinator` を足しました。複数の project をまとめて見る統括の project の宣言・skill・権限設定・運用メモ・起動 script を、project の ID と `base_path` に合わせて置きます。Claude Code と Codex に対応し、`--dry-run` で書くファイルと設定の差分を確かめられます（PJR-7JPW）。
- 変更: `specdojo update` と `orchestrator brief` が、`config scaffold --coordinator` で置いた統括のファイルも、新しい版の原本と比べるようになりました。統括を使わないリポジトリと、手で写したファイルには何も出しません（PJR-7JPW）。

### 5.9. オーケストレーターの確かめ（2026-12-31）

`cli` の `feature/onboarding-coordinator` で、組み立てたパッケージを空の一時のリポジトリに入れて確かめた。

- 統括 1 つと project 2 つを、`init`・`project add`・`config scaffold --coordinator`・`project prepare` だけで用意できた。設定を手で書く所は無かった。
- 無いパスと、足し済みの ID では、何も書かずに止まった。`project prepare` を流し直しても、今あるものは変わらなかった。
- それぞれの作業ツリーで、`--project` を付けずに起票でき、`coordinator collect` が 2 つの project の項目を読めた。
- 置いた Codex の rule を `codex execpolicy check`（0.180.0）で読ませ、`git push`・`guarded-push`・`register close`・`coordinator plan approve` が禁止になり、`collect` は止められないことを確かめた。Claude Code の設定は、許可と拒否の並びが前と同じで、書ける場所だけが統括の project に合うことを差分で確かめた。
- `cli` の `develop` に取り込んだ。0.24.0 に入れる。統括の agent を実際に起動する確かめは、PJR-C3GF（統括の 1 日分を通す）で行う。

## 6. 関連ドキュメント

- [[prj-0001:pjr-t9q7-onboarding-with-and-without-coordinator]]: 方針と設計の案
- [[specdojo:coordinator-orchestrator-guide]]: 統括を置く手順
- [[specdojo:command-reference-setup]]: `config scaffold --coordinator` の仕様
- [[specdojo:specdojo-config-reference]]: `coordinator` と `coordinated_by` のキー
