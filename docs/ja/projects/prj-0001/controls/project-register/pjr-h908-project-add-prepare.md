---
specdojo:
  id: prj-0001:pjr-h908-project-add-prepare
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
  registered_at: "2026-12-31T07:33:27Z"
  completed_at: "2026-12-31T09:11:37Z"
  conclusion: すでにある設定に project を足す project add と、ブランチ・作業ツリー・名簿・登録簿を用意する project prepare を作った。0.24.0 に入れる
  derived_from:
    - PJR-T9Q7
  depends_on:
    - PJR-4QFT
---

# PJR-H908 すでにある設定に project を足し、統合ブランチ・作業ツリー・登録簿を用意するコマンドを作る

## 1. 概要

config init は設定に無い project を指定すると止まるため、2 つ目以降の project を手で足している。足す操作と用意をコマンドにする

## 2. 入力

- PJR-T9Q7 の「決定」と「設計の案」に従う。0.24.0 に入れる

## 3. 完了条件

- すでにある設定へ project を 1 つ足せる（仮の名前は `project add --project <id> --name <name>`）。登録簿などの置き場は `config init --project` と同じ既定にする。ID の重複は、何も書かずに止める。
- 変更対象のリポジトリの名前・パス・統合先を渡せる。パスの実在と、統合先のブランチの有無を、書く前に確かめる。
- ID が同じ設定の `external_projects` の先の project と重なるときは、commit の `Refs` が紛れることを警告する。見えないリポジトリとの重なりは調べない。
- 足した project の用意を続けて行える（仮の名前は `project prepare --project <id>`）。統合ブランチ、作業ツリー、人の名簿、登録簿を作る。`sync` が有効なら、送信と `register branch-push` は行わず、次にすることとして示す。
- 用意は、済んだものを飛ばす。途中で失敗しても、流し直して続きから終えられる。今あるファイル・ブランチ・作業ツリーを上書きしない。
- 統合ブランチは `main` から分ける。`main` が無いときは `orchestrator brief` の段階 1 と同じ判断にする。作業ツリーの既定の置き場は `<repo>-<project-id>` で、作るかどうかと置き場を選べる。
- 設定は今のブランチに書くだけにし、commit も push もしない。`main` の設定を直す手順（`main` から切ったブランチで直し、利用者が取り込む）をガイドに書く。
- どちらも `--dry-run` で、書くファイルと作るブランチ・作業ツリーを示す。終了コードと出力を、コマンドリファレンスに書く。
- 一時のリポジトリで 3 つの project を足し、それぞれの作業ツリーで、`--project` を付けずに起票できる結合テストがある。
- 既存のリポジトリは、設定を変えずに今の形のまま動く。
- ガイドとリファレンスは、日本語版と英語版の両方を直す。
- 保護された設定（`.agents/`・`.claude/`・`.specdojo/`・`package.json` など）は変えない。変更が要るときは、文案を個票の対応結果と報告の `handoff` に書く。
- 足した動きの単体テストと、必要な結合テストがある。全件のテストは親の検証で確かめる。executor が流していないコマンドは、報告の `validations` に載せない。
- 迷った点は executor が決め、内容と理由を個票の対応結果に書く。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業                         | 担当 | 状態 | メモ                                               |
| --- | ---------------------------- | ---- | ---- | -------------------------------------------------- |
| 1   | `project add` を作る         | DEV  | done | 書く前の検査、`--dry-run`、ID の重なりの警告を含む |
| 2   | `project prepare` を作る     | DEV  | done | 済んだものを飛ばし、流し直して続けられる           |
| 3   | 単体テストと結合テストを書く | DEV  | done | executor は流していない。1 回目の親の検証で通った  |
| 4   | ガイドとリファレンスを直す   | DEV  | done | 日本語版と英語版                                   |

## 5. 対応結果

### 5.1. 実施内容

変更はすべて specdojo-cli にある。

- `project add --project <id> --name <name>`（`src/project/add.ts`）: 設定に project を 1 つ足す。`--repo <name=path>` と `--repo-branch <name=branch>` で変更対象のリポジトリを渡せる。検査をすべて終えてから書く。
- `project prepare --project <id>`（`src/project/prepare.ts`）: 統合ブランチ・作業ツリー・ロール定義・人の名簿・登録簿を用意する。止まる条件は作る前に確かめる。`--no-worktree`・`--worktree-path`・`--start-point`・`--nickname` を選べる。
- 既定の置き場・名簿・ロール定義を作る処理を `src/init/init.ts` から `src/init/project-files.ts` へ移し、`config init --project` と共有した。
- 設定の `projects.<id>` に、省略できる `name` を足した（型とスキーマ）。
- `config set-user`: 主の作業ツリーに人の名簿が無いときは、実行した作業ツリーの名簿から引くようにした。`main` を置いた主の作業ツリーには名簿が無く、`project prepare` で作った作業ツリーから名前を保存できなかったため。
- テスト: `tests/src/project/add.test.ts`、`tests/src/project/project-setup.integration.test.ts`（3 つの project を足し、それぞれの作業ツリーで `--project` を付けずに起票するテストを含む）、`tests/src/shared/local-user-config.test.ts`。コマンドの形の記録（`command-shape.snapshot.json`）には手で書き足した。
- 文書（日本語版と英語版）: [[specdojo:command-reference-setup]]（使い方・出力・終了コード）、[[specdojo:branch-workflow-guide]]（`main` の設定を直してから用意する手順）、[[specdojo:git-branching-standard]]、[[specdojo:quick-start-guide]]、[[specdojo:specdojo-config-reference]]。

### 5.2. 決めた内容と理由

- コマンド名は仮の名前のままにした。足す場所（設定）と用意（ブランチとファイル）は `main` への取り込みをはさむため、2 つに分けた。
- `--repo` と `--repo-branch` は、繰り返せる `<name>=<value>` の形にした。`exec run --integration-branch <repo>=<branch>` に合わせるため。
- project の名前は `projects.<id>.name` に残す。`project prepare` が文書の題名に使うため。無ければ ID を使うので、既存の設定はそのまま動く。
- `project add` は、`develop` の上でも `integration_branch: develop` を書かない。同じブランチを共有すると、ブランチの名前から project を 1 つに決められないため。
- `main` があれば、必ずそこから分ける。`main` の設定に project が無いときは何も作らずに止まる。古い設定から分けると、作業ツリーでコマンドが動かないため。設定を別のブランチに置く運用のために `--start-point <ref>` を用意した。
- リモートにだけ統合ブランチがあるときは、作り直さずに引き継ぐ。別の端末で用意済みの場合に、履歴が分かれるのを防ぐため。
- 統合ブランチがどこかの作業ツリーに出ていれば、それを使う。同じブランチを 2 つの作業ツリーで開けないため。
- `--no-worktree` で、統合ブランチがどこにも出ていないときは、ブランチだけを作って終了コード 0 で終わり、切り替えて流し直すように案内する。今の作業ツリーを勝手に切り替えないため。
- `--nickname` が保存済みの `user.nickname` と違うときは、作る前に止まる。名簿に無い名前が手元の設定にあると、設定の読み込みが止まるため。
- `external_projects` の先との重なりは警告だけにし、設定は書く。相手の設定を読めないときは、宣言した `project_id` だけと比べたことを知らせる。同じリポジトリの別の作業ツリーは対象にしない。
- 統合先を渡さないリポジトリは許し、決め方を知らせる。`repos[].integration_branch` が省略できるキーのため。
- [[specdojo:git-branching-standard]] の、統合ブランチの上で `config init --project` を流す手順を置き換えた。設定を `main` の 1 つのファイルにまとめる決定（PJR-T9Q7）と食い違い、2 つ目以降の project ではそのコマンドが止まるため。

### 5.3. 確かめたこと

- `npm run build` が通った（`src` の型の検査を含む）。
- 使い捨ての手順を vitest で 2 回流し、一時のリポジトリで出力を目で確かめた。足す・重複・誤った値・用意・流し直し・`main` が無い・リモートだけにブランチがある・`sync` の案内・ID の重なりの警告と、1 つの project の作業ツリーでの `--project` なしの起票を見た。その後に直した案内の文は、再開した回に、前に見ていなかったほかの案内とあわせて、日本語と英語の表示を一時のリポジトリで確かめた。崩れや値の抜けは無く、`register branch-push` の案内も実装の動きと合うため、実装は変えていない。
- リポジトリのテスト・eslint・テストの型の検査は、executor は流していない。1 回目の親の検証で、3 つの project の起票の結合テストを含めて通った。

### 5.4. CHANGELOG に書く事項

- 区分: Added
  - 文案: 「すでにある設定に project を足す `project add` と、統合ブランチ・作業ツリー・名簿・登録簿を用意する `project prepare` を追加した。どちらも `--dry-run` で予定を確かめられ、commit と push はしない（PJR-H908）。」
  - 文案: 「設定の `projects.<id>` に、省略できる `name`（project の名前）を追加した（PJR-H908）。」
- 区分: Changed
  - 文案: 「`config set-user` は、主の作業ツリーに人の名簿が無いとき、実行した作業ツリーの名簿からニックネームを確かめるようにした（PJR-H908）。」

### 5.5. 残課題

- 保護された設定の変更は要らない。
- オーケストレーターの本文と skill（`specdojo-onboarding` など）は、まだ 2 つのコマンドを案内しない。案内するかは PJR-T9Q7 の続きで決める。

### 5.9. オーケストレーターの確かめ（2026-12-31）

`cli` の `feature/onboarding-coordinator` で、組み立てたパッケージを空の一時のリポジトリに入れて確かめた。

- 統括 1 つと project 2 つを、`init`・`project add`・`config scaffold --coordinator`・`project prepare` だけで用意できた。設定を手で書く所は無かった。
- 無いパスと、足し済みの ID では、何も書かずに止まった。`project prepare` を流し直しても、今あるものは変わらなかった。
- それぞれの作業ツリーで、`--project` を付けずに起票でき、`coordinator collect` が 2 つの project の項目を読めた。
- 置いた Codex の rule を `codex execpolicy check`（0.180.0）で読ませ、`git push`・`guarded-push`・`register close`・`coordinator plan approve` が禁止になり、`collect` は止められないことを確かめた。Claude Code の設定は、許可と拒否の並びが前と同じで、書ける場所だけが統括の project に合うことを差分で確かめた。
- `cli` の `develop` に取り込んだ。0.24.0 に入れる。統括の agent を実際に起動する確かめは、PJR-C3GF（統括の 1 日分を通す）で行う。

## 6. 関連ドキュメント

- [[prj-0001:pjr-t9q7-onboarding-with-and-without-coordinator]]: 決定と設計の案
- [[prj-0001:pjr-4qft-project-from-branch]]: 今のブランチから project を決める処理
- [[specdojo:command-reference-setup]]
- [[specdojo:branch-workflow-guide]]
- [[specdojo:git-branching-standard]]
- [[specdojo:quick-start-guide]]
- [[specdojo:specdojo-config-reference]]
