---
specdojo:
  id: prj-0001:xer-t-full-docs-clis-index-020-20261231t213958z-eb952cba
  type: exec-result
  task_id: T-FULL-DOCS-clis-index-020
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-clis-index-020/20261231T213958Z-eb952cba/plan.md
  started_at: "2026-12-31T21:40:15.031Z"
  completed_at: "2026-12-31T22:07:36.253Z"
  agent: sonnet-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/010-business-specs/040-user-interface-model/clis-index.md
---

# Edit Result

## 1. 実施内容

- CLI仕様（全体構成）の下書きを `status: draft` で作成した。利用目的と対象外、操作の流れ、目的別のコマンドと正本の対応、入力と出力、終了コードと利用者の次の手で構成している。
- 再開した試行では、前回の `lint:fm:changed` の失敗原因だった frontmatter の必須項目 `rulebook` の欠落を、`rulebook: none` の追記で直した。
- executor は、`cli:src/commands/cli-program.ts` に登録されたコマンドがすべて対応表にあることを確かめた。
- runner の検証では、適用対象となった検査はすべて passed で、ほかは変更内容により `not_applicable` だった。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/040-user-interface-model/clis-index.md`: CLI コマンド群の索引となる下書きを作成した。利用目的と対象ユーザー、対象外、操作の流れ、目的別のコマンドと正本への導線、入力と出力の要点、終了コードと利用者の次の手を記述した。frontmatter は `status: draft`、`rulebook: none` とした。

## 3. 申し送り

- 進め方と型の適用: draft。索引用の rulebook・recipe・sample・template は未宣言で、カタログの note は個別仕様の rulebook を流用しないとしている。このため frontmatter は `rulebook: none` とし、章立ては `specdojo:clis-rulebook` と `cli:docs/ja/product/010-business-specs/040-user-interface-model/clis-exec-commands.md` を形式の参考にした。
- 進め方と型の適用: 事実の出どころは `cli:src/commands/cli-program.ts`、`cli:src/shared/agent-role.ts`、各コマンドの終了コード定数、`cli:docs/ja/specdojo/references/` のコマンドリファレンス。外部の調査と提案値の選定はしていない。本文に `_CONTEXT_:` の指示は無かった。
- 進め方と型の適用: 終了コードの表は索引向けの要点で、全コマンドの全分岐は実行して確かめていない。値の正本は各コマンドリファレンスと実装。PO の承認と多観点のレビューは未実施。
- 型の気づき: `specdojo:clis-rulebook` は `clis-index` を索引用に予約しているが、索引の本文要件が無い（対象はファイル命名・ID 規則と個別仕様の本文構成）。コマンド群の一覧と正本への導線を必須にした索引の章立てを、同じ rulebook に節として足すか、`clis-index-rulebook` を新設する案がある。
- 次の行動（対象外の文書）: `cli:docs/ja/product/010-business-specs/050-system-functions/sf-index.md` の未決事項 `Q-01` は、本書との照合で見直せる。同書には `wait-checks` の記載が無いため、足す行を確かめる。
- 次の行動（対象外の文書）: `cli:docs/ja/product/010-business-specs/040-user-interface-model/clis-exec-commands.md` の「メモ / 将来課題」にある `clis-index` 未作成の記述を直し、`part_of` に `clis-index` を足すか確かめる。
- 次の行動（対象外の文書）: `cli:docs/ja/specdojo/references/command-reference.md` のコマンドの対応表は `timeline` をコマンドと並べているが、同書の説明では `where` の種類の1つなので、表記を確かめる。
- 適用外の検証: `npm run validate:catalog`（変更はプロダクトリポジトリの文書だけで、`docs/ja/projects/` 配下の成果物を変えていない）

## 4. 進め方と型の適用

進め方は draft。索引用の rulebook・recipe・sample・template は未宣言のため、frontmatter は `rulebook: none` とし、章立ては `specdojo:clis-rulebook` と `clis-exec-commands.md` を形式の参考にした。事実の出どころは `cli:src/commands/cli-program.ts`、`cli:src/shared/agent-role.ts`、各コマンドの終了コード定数、`cli:docs/ja/specdojo/references/` のコマンドリファレンスである。外部の調査と提案値の選定はしておらず、本文に反映する `_CONTEXT_:` の指示は無かった。終了コードの表は索引向けの要点で、全コマンドの全分岐は実行して確かめていない。値の正本は各コマンドリファレンスと実装である。PO の承認と多観点のレビューは未実施である。
