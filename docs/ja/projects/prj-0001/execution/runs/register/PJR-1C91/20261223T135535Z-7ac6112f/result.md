---
specdojo:
  id: prj-0001:xer-pjr-1c91-20261223t135535z-7ac6112f
  type: exec-result
  task_id: PJR-1C91
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-1C91/20261223T135535Z-7ac6112f/plan.md
  started_at: "2026-12-23T13:57:37.879Z"
  completed_at: "2026-12-23T14:07:09.520Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- YAML の完成例 12 件と本文の schema 3 件の英語版を cli の docs/en に作成した。英語版の schema を通らない `quick-start-guide.md` の導入の見出しを 1 か所直し、個票に対応結果を記録した。YAML の schema 検査、用語集の参照検査、整形の確認は通った。本文の schema は見出しと順序の検索で照合し、検査の道具では流していない。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/quick-start-guide.md`: 変更
- `cli:docs/en/specdojo/samples/bdd-sample.yaml`: 追加
- `cli:docs/en/specdojo/samples/dct-index-sample.yaml`: 追加
- `cli:docs/en/specdojo/samples/dct-sample.yaml`: 追加
- `cli:docs/en/specdojo/samples/gl-sample.yaml`: 追加
- `cli:docs/en/specdojo/samples/ifx-api-sample.yaml`: 追加
- `cli:docs/en/specdojo/samples/ifx-cmd-sample.yaml`: 追加
- `cli:docs/en/specdojo/samples/ifx-file-sample.yaml`: 追加
- `cli:docs/en/specdojo/samples/ifx-index-sample.yaml`: 追加
- `cli:docs/en/specdojo/samples/ifx-msg-sample.yaml`: 追加
- `cli:docs/en/specdojo/samples/job-sequence.yaml`: 追加
- `cli:docs/en/specdojo/samples/pm-members-sample.yaml`: 追加
- `cli:docs/en/specdojo/samples/pm-roles-sample.yaml`: 追加
- `cli:docs/en/specdojo/schemas/v1/guide-content.schema.yaml`: 追加
- `cli:docs/en/specdojo/schemas/v1/philosophy-content.schema.yaml`: 追加
- `cli:docs/en/specdojo/schemas/v1/reference-content.schema.yaml`: 追加

## 3. 申し送り

- `cli:.remarkrc.yaml` は日本語版の本文の schema だけを読み込む。英語版も `npm run lint:fm` で検査するには、`docs/en/specdojo/schemas/v1/` の guide・reference・philosophy の schema と、対応する `docs/en/` の文書の組を 3 つ足す必要がある。足した後に、英語版が通ることを確かめる。
- 英語版のガイド・考え方・リファレンスの記述標準と `docs-editing-guide` は、`docs/ja/` の本文の schema へリンクしている。英語版へ向けるかを別に決める。
- 用語集の完成例は `locale` を `en`、`term` を原文の `englishName` と同じ英語の見出し語とした。`englishName` はキーの数を原文とそろえるため同じ値で残した。日本語の別名は英語の別名に置き換えた。用語 ID は完了条件に従い原文と同じで、英語の用語集ルールブックが訳版の新しい ID に `-en` を付けると定める点とは異なる。
- `gl-sample.yaml` では `tm-sales-credit-sale` の別名 `sale on credit` が `tm-accounts-receivable` の `term` と同じになる。原文の値を保ったが、紛らわしいため原文の別名を見直す候補とする。
- 日本語を残したのは `ifx-index-sample.yaml` の `kind: コマンド`・`format: その他`（schema の列挙値）と、`ifx-file-sample.yaml` の `method: ローカルファイルシステム`（ルールブックが定める値）の 3 か所である。行末に英語のコメントを添えた。
- 用語集に無い語の訳の一覧は、個票の対応結果に書いた。
- 原文とのキーと値の全件の機械比較は、許可されていないコマンドのため流していない。完成例の行数は 12 件とも原文と一致し、用語集（一部）・ファイル連携・業務データ辞書は原文との差分を見て確かめた。
- 一時ファイル `tmp/check-1c91.mjs`（project の worktree）は、削除のコマンドが許可されず残っている。commit の対象外である。
- CHANGELOG に書く事項: YAML の完成例 12 件と、ガイド・考え方・リファレンスの本文の schema 3 件の英語版を追加した。
- 全件のテストと `docs:build` は、親の検証とオーケストレーターに任せる。
- 適用外の検証: `npm run validate:history-links`（package.json に validate:history-links script が存在しない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-1C91` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-1C91` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-1C91` | merged    | not applicable | `1f9bec5e91955b902b1ef22acd2a1cf0bbe3b345` | 2026-12-23T14:07:53.681Z |
| `prj-0001:PJR-1C91` | `vscode`   | `develop`              | `exec/prj-0001-PJR-1C91` | unchanged | not applicable | not applicable (no changes)                | 2026-12-23T14:07:53.681Z |

<!-- markdownlint-enable MD013 -->
