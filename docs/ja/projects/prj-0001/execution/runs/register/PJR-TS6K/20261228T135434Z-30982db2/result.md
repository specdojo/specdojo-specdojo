---
specdojo:
  id: prj-0001:xer-pjr-ts6k-20261228t135434z-30982db2
  type: exec-result
  task_id: PJR-TS6K
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-TS6K/20261228T135434Z-30982db2/plan.md
  started_at: "2026-12-28T13:56:26.131Z"
  completed_at: "2026-12-28T17:09:01.055Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 個別のシステム設計（sysd）の sample を、子設計の例（本部連携 商品照会設計）と hub の例（本部連携 共通設計）の 2 本、日本語版と英語版で作成した。
- sysd-rulebook の日本語版と英語版に 2 本を宣言し、成果物リファレンスの型の列と英語版の翻訳元のハッシュを更新した。
- 個票に作業内容、8 つの観点との対応、製品文書の実例で参考にした点、CHANGELOG に書く事項を記入した。
- 確かめた成果物は、sample 4 ファイル、rulebook 2 ファイル、成果物リファレンス 2 ファイル、個票 1 ファイル。整形、型の列の鮮度、翻訳の鮮度、カタログを確かめた。
- 全件のテスト、lint、翻訳の構造の検査は未確認で、親の検証で確かめる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/deliverables-reference.md`: 変更
- `cli:docs/en/specdojo/rulebooks/sysd-rulebook.md`: 変更
- `cli:docs/ja/specdojo/references/deliverables-reference.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/sysd-rulebook.md`: 変更
- `cli:docs/en/specdojo/samples/sysd-head-office-product-lookup-sample.md`: 追加
- `cli:docs/en/specdojo/samples/sysd-head-office-sample.md`: 追加
- `cli:docs/ja/specdojo/samples/sysd-head-office-product-lookup-sample.md`: 追加
- `cli:docs/ja/specdojo/samples/sysd-head-office-sample.md`: 追加

## 3. 申し送り

- 製品文書の個別のシステム設計 8 件のうち、全文を読んだのは 5 件（`sysd-agent-settings`、`sysd-codex-agent-settings`、`sysd-antigravity-agent-settings`、`sysd-orchestrator-agent-settings`、`sysd-job-execution`）。残りの 3 件（`sysd-claude-agent-settings`、`sysd-opencode-agent-settings`、`sysd-github-copilot-agent-settings`）は章の構成と `part_of` だけを見た。参考にした点は個票の対応結果に書いた。
- CHANGELOG に書く事項。区分「追加」: 個別のシステム設計の型（`sysd`）に、完成例を 2 本足しました。駄菓子屋の販売管理を題材に、共通設計（hub）の `sysd-head-office-sample` と、子設計の `sysd-head-office-product-lookup-sample` で、章の分け方と書く深さを確かめられます。rulebook の決まりは変わらないため、すでに書いた文書は直さなくてかまいません（PJR-TS6K）。
- sample 2 本の `status` は `draft` である。`ready` の `sysd-rulebook` が `draft` の sample を引くため、`index kata-column --check` が警告を 2 件出す（終了コードは変わらない）。人が確定すると消える。
- `sysd-index-sample` の関連ドキュメントの行には、新しい 2 本へのリンクを足していない。確定済みの sample で、完了条件にも無いためである。足すかは次に直すときに決める。
- `npx specdojo-docs-lint translation-structure` は executor の許可の設定で拒まれ、単独では流せなかった。同じ検査は cli の `test:docs`（`tests/docs/specdojo/translations.test.ts`）に入っており、親の検証で確かめる。
- 作業用の `tmp/sync-hash.mjs` を、削除のコマンドが拒まれたため消せなかった。`tmp/` 配下で commit の対象外である。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に `validate:history-links` の script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-TS6K` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch           | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | --------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-TS6K` | `cli`      | `feature/next-0230` | `feature/sysd-sample` | merged    | not applicable | `80fd8fda82c9a5d53518dcca437eca445f74b024` | 2026-12-28T17:10:24.390Z |
| `prj-0001:PJR-TS6K` | `vscode`   | `develop`           | `feature/sysd-sample` | unchanged | not applicable | not applicable (no changes)                | 2026-12-28T17:10:24.390Z |

<!-- markdownlint-enable MD013 -->
