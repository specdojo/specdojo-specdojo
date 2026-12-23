---
specdojo:
  id: prj-0001:xer-pjr-zsh6-20261223t222730z-9b0bf425
  type: exec-result
  task_id: PJR-ZSH6
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-ZSH6/20261223T222730Z-9b0bf425/plan.md
  started_at: "2026-12-23T22:28:57.090Z"
  completed_at: "2026-12-23T22:55:54.473Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- PJR-ZSH6 の No 1・2・3・8・10・11 を cli で直し、No 4 は確かめて残りを個票に書いた。新規テスト 6 本を足し、日英のリファレンスとガイド 8 組を合わせ、英語版 8 件の `translated_from` を日本語正本の現在の sha256 に更新した。個票の作業内容・対応結果・関連ドキュメントも記入した。cli のルートに誤って作った空ファイル tmp-edit-none が残っており、commit の前に削除が要る。cli の package.json の validate:history-links は保護対象で変えられず、案を当てるまで npm run check は終了コード 1 で止まる。

## 2. 変更ファイル

- `cli:./`: 1 件（追加 1 件）
- `cli:docs/en/specdojo/guides/`: 3 件（変更 3 件）
- `cli:docs/en/specdojo/references/`: 5 件（変更 5 件）
- `cli:docs/ja/specdojo/guides/`: 3 件（変更 3 件）
- `cli:docs/ja/specdojo/references/`: 5 件（変更 5 件）
- `cli:packages/docs-lint/`: 1 件（変更 1 件）
- `cli:packages/docs-lint/src/`: 4 件（変更 3 件、追加 1 件）
- `cli:src/build/`: 1 件（変更 1 件）
- `cli:src/catalog/`: 2 件（変更 2 件）
- `cli:src/catalog/messages/`: 2 件（変更 2 件）
- `cli:src/dashboard/`: 3 件（変更 3 件）
- `cli:src/dashboard/messages/`: 2 件（変更 2 件）
- `cli:src/deliverable/`: 1 件（変更 1 件）
- `cli:src/exec/`: 1 件（変更 1 件）
- `cli:src/grade/`: 3 件（変更 3 件）
- `cli:src/grade/messages/`: 2 件（変更 2 件）
- `cli:src/job/`: 1 件（変更 1 件）
- `cli:src/register/`: 1 件（変更 1 件）
- `cli:src/schedule/`: 3 件（変更 3 件）
- `cli:src/schedule/messages/`: 2 件（変更 2 件）
- `cli:src/shared/`: 6 件（変更 6 件）
- `cli:src/trace/`: 4 件（変更 4 件）
- `cli:src/trace/messages/`: 2 件（変更 2 件）
- `cli:src/watch/`: 1 件（変更 1 件）
- `cli:tests/packages/docs-lint/`: 1 件（追加 1 件）
- `cli:tests/src/dashboard/`: 1 件（変更 1 件）
- `cli:tests/src/grade/`: 1 件（追加 1 件）
- `cli:tests/src/schedule/`: 1 件（追加 1 件）
- `cli:tests/src/shared/`: 1 件（追加 1 件）
- `cli:tests/src/trace/`: 4 件（変更 3 件、追加 1 件）
- `cli:tests/tools/`: 2 件（変更 1 件、追加 1 件）
- `cli:tools/`: 1 件（変更 1 件）

## 3. 申し送り

- 要対応（commit の前）: executor が誤って作った空ファイル cli:tmp-edit-none が cli のルートに未追跡で残っている。rm と mv が許可されず消せなかった。統合の前に削除する。
- 要対応（保護された設定）: cli:package.json の validate:history-links を `node packages/docs-lint/bin/specdojo-docs-lint.js history-links --allow-empty` にする。cli には docs/ja/projects が無く対象が 0 件のため、当てるまで `npm run validate:history-links` と `npm run check` は終了コード 1 で止まる。tools/run-checks-parallel.mjs の経路は対応済み。
- No 4 の残り（直していない）: cli:src/grade/previous-findings.ts の dropUngroundedRestatements は、同じ観点の指摘が一部だけ外れた場合に level を残った指摘に合わせて戻し、再確認の対象に入れない。major が外れて minor だけ残ると verdict が良くなりうる。
- 監査にない問題（直していない）: exec の plan の生成、register の approach の解決、catalog plan、カタログの ID の検査は、読めないカタログを今も黙って飛ばす。
- 監査にない問題（直していない）: catalog validate はカタログが 0 件でも成功する。
- No 11 の再現テストは、直す前に流したとき実行ファイルのパスの誤りでも失敗していたため、テストの失敗では再現を示せていない。旧いコードが 0 件を成功にすることはコードを読んで確かめた。直した後のテストは通る。
- 実行の記録: 対象限定のテストのほかに、親が受け持つ test:unit の全件と型検査を executor でも一度流した（どちらも成功、文書の編集と最後の整形の前）。指示に従い validations には載せていない。
- lint・型検査・全件のテスト・integration・文書の検査は親の検証に任せる。prj-0001 の実際の strategy に対する schedule build は流していない。`cross_domain_dependencies` が通ることは、カタログを読んで確かめた。
- 適用外の検証: `npm run validate:history-links`（project の package.json に validate:history-links が定義されていないため。個票に Markdown リンクは使わず、wikilink だけで書いた。）
- 最上位に追加したファイル: `cli:tmp-edit-none`

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-ZSH6` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-ZSH6` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-ZSH6` | merged    | not applicable | `c2db06260b1b54a1057efdf0a1a15cec7fdd3b31` | 2026-12-23T22:57:18.634Z |
| `prj-0001:PJR-ZSH6` | `vscode`   | `develop`              | `exec/prj-0001-PJR-ZSH6` | unchanged | not applicable | not applicable (no changes)                | 2026-12-23T22:57:18.634Z |

<!-- markdownlint-enable MD013 -->
