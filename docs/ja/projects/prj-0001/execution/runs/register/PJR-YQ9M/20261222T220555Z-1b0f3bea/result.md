---
specdojo:
  id: prj-0001:xer-pjr-yq9m-20261222t220555z-1b0f3bea
  type: exec-result
  task_id: PJR-YQ9M
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-YQ9M/20261222T220555Z-1b0f3bea/plan.md
  started_at: "2026-12-22T22:06:10.341Z"
  completed_at: "2026-12-22T22:17:14.387Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- 第 11 組の英語版 16 件を原文と 1 文ずつ照合し、英語だけで通読して 15 件を直した（`templates/sysd-critical-flows-template.md` は変更なし）。意味・強さ・範囲の修正、残した判断、未翻訳の参照先、原文側の論点 6 件、決まりの案を個票の対応結果に記録した。構造の検査は executor の環境で流せず、親 runner の `cli:test-docs` に任せる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/recipes/sysd-critical-flows-recipe.md`: 変更
- `cli:docs/en/specdojo/recipes/sysd-cross-cutting-policy-recipe.md`: 変更
- `cli:docs/en/specdojo/recipes/sysd-index-recipe.md`: 変更
- `cli:docs/en/specdojo/rulebooks/sf-index-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/sf-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/sysd-critical-flows-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/sysd-cross-cutting-policy-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/sysd-index-rulebook.md`: 変更
- `cli:docs/en/specdojo/samples/sf-index-sample.md`: 変更
- `cli:docs/en/specdojo/samples/sf-sample.md`: 変更
- `cli:docs/en/specdojo/samples/sld-sample.md`: 変更
- `cli:docs/en/specdojo/samples/sysd-critical-flows-sample.md`: 変更
- `cli:docs/en/specdojo/samples/sysd-cross-cutting-policy-sample.md`: 変更
- `cli:docs/en/specdojo/samples/sysd-index-sample.md`: 変更
- `cli:docs/en/specdojo/templates/sysd-cross-cutting-policy-template.md`: 変更

## 3. 申し送り

- 構造の検査（`specdojo-docs-lint translation-structure` と `cli:tests/docs/specdojo/translations.test.ts`）は executor の実行環境でコマンドが許可されず流せなかった。親 runner の `cli:test-docs` の結果を正とする。見出しの数・順序・階層、リンク、コードブロック、表の行数と列数は変えていない。cli の `git diff` も流せなかったため、変更の確認は編集ごとの結果による。
- 見出しを 2 か所直した（横断ルールの完成例と雛形の 4.1 を “Entry point for exceptions”、5.1 を “Entry points to authoritative sources and operations”）。見出しの数と順序は同じで、対象の 16 件と `docs/en/specdojo/` の recipes・samples・templates に旧い見出しの文字列への参照は残っていない。
- 原文側の論点（直していない）: (1) `sf-index-sample.md` の `Q-01` は、商品販売機能仕様が上位一覧を未作成の `sf-index` とし `SF-POS-01` との対応を未確定としていると書くが、`sf-sample.md` は一覧へリンクし対応エントリを `SF-POS-01` と書いている。(2) `sysd-index-sample.md` は `kinuya-sysd-critical-flows`・`kinuya-sysd-cross-cutting-policy` を未作成と書くが、横断ルールの完成例は設計索引と重要フローの完成例を実在する完成例としてリンクしている。(3) `sysd-critical-flows-sample.md` は設計索引を未同梱の架空参照名 `kinuya-sysd-index` と書くが、設計索引の完成例がある。(4) 監査記録の schema の参照名が `kinuya-audit-event-schema`（横断ルールの完成例）と `kinuya-audit-record-schema`（設計索引の完成例）で食い違う。(5) 横断ルールの完成例に雛形にない担当・判断者の列があり、雛形の「対象外の領域」の表は完成例にない。(6) 重要フローの recipe・作成ルールは「対象者」を事故の影響を受ける人の意味で使い、用語集の「対象者」（情報を伝える相手）と語義が違う。
- 翻訳標準・用語集に足す決まりの案（変更していない）: (a) 「共通の項目の型・許可値・必須は…を正本とする」の定型の訳を翻訳標準の言い回しの表に足す。範囲の外の `sld-rulebook.md`・`sch-rulebook.md`・`tsd-rulebook.md`・`tsd-index-rulebook.md` に `required status` が残っている。(b) 用語集の「対象者」に、影響を受ける人を指す文脈では affected people と訳す説明を足す。(c) 用語集に「入口」（entry point）を足す。(d) `samples/gl-sample.yaml` に「店舗」（shop）と「来店客」を足し、`store` は `store-config.yaml` などの識別子だけに残す。
- 英語版がまだ無い参照先: `specdojo:document-metadata-standard`、`specdojo:id-and-file-naming-standard`、`specdojo:clis-sample`（横断ルールの完成例が章名 “Representative displays and the user's next step”・“Flow of operation” を挙げる）、`specdojo:ifx-cmd-sample`、`specdojo:uis-sample`、`specdojo:bdd-sample`、`specdojo:stsd-sample`、`specdojo:cdsd-sample`、`specdojo:bps-sample`、`specdojo:pm-members-sample`、`specdojo:sample-authoring-standard`。英語版の追加時に章名と表示名を再確認する。
- 直さなかった判断: `sld-sample.md` の見出しの「退避」（evacuation）は範囲の外の `sld-rulebook.md` の章名と同じにしてあり、作成ルールの組で合わせて見直す。「未照合」（have not been compared）と「留保事項」（Reservations）は用語集のとおりで残した。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの `package.json` に `validate:history-links` の script がない。個票には Markdown リンクを書かず wikilink とインラインコードだけを使った）
- 人の確認が必要: `npx specdojo-docs-lint translation-structure &lt;対象の英語版 16 件&gt;（cli）`（executor の実行環境でコマンドが許可されず流せなかった。同じ構造を確かめる親 runner の `cli:test-docs`（`cli:tests/docs/specdojo/translations.test.ts`）の結果で確認する）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-YQ9M` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-YQ9M` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-YQ9M` | merged    | not applicable | `ecb5d71e57a415d28e05ce4c4e4dfb9d5a8ebac8` | 2026-12-22T22:17:56.191Z |
| `prj-0001:PJR-YQ9M` | `vscode`   | `develop`              | `exec/prj-0001-PJR-YQ9M` | unchanged | not applicable | not applicable (no changes)                | 2026-12-22T22:17:56.191Z |

<!-- markdownlint-enable MD013 -->
