---
specdojo:
  id: prj-0001:xer-pjr-3fvp-20261223t130613z-bb5791eb
  type: exec-result
  task_id: PJR-3FVP
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-3FVP/20261223T130613Z-bb5791eb/plan.md
  started_at: "2026-12-23T13:06:56.886Z"
  completed_at: "2026-12-23T14:12:46.333Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 模擬の agent が日本語と英語の共通規約のどちらも受けるようにし、英語の設定のテストでは英語の規約だけを受けるように絞った。英語版の設定リファレンスの原文のハッシュ値を同期後の日本語版から計算し直し、個票の対応結果に追記した。結合テストは executor では流しておらず、親の検証で確かめる。

## 2. 変更ファイル

- `cli:./`: 1 件（変更 1 件）
- `cli:docs/en/specdojo/defaults/`: 1 件（追加 1 件）
- `cli:docs/en/specdojo/exec-templates/`: 7 件（追加 7 件）
- `cli:docs/en/specdojo/references/`: 3 件（変更 3 件）
- `cli:docs/ja/specdojo/references/`: 3 件（変更 3 件）
- `cli:src/exec/`: 12 件（変更 12 件）
- `cli:src/exec/messages/`: 3 件（変更 3 件）
- `cli:src/exec/run/`: 7 件（変更 6 件、追加 1 件）
- `cli:src/job/`: 1 件（変更 1 件）
- `cli:src/register/`: 2 件（変更 2 件）
- `cli:src/review/`: 2 件（変更 1 件、追加 1 件）
- `cli:src/shared/`: 4 件（変更 3 件、追加 1 件）
- `cli:src/shared/messages/`: 2 件（変更 2 件）
- `cli:tests/repo/`: 1 件（変更 1 件）
- `cli:tests/src/exec/`: 5 件（変更 4 件、追加 1 件）
- `cli:tests/src/exec/run/`: 2 件（変更 2 件）
- `cli:tests/src/review/`: 1 件（追加 1 件）
- `cli:tests/src/shared/`: 1 件（追加 1 件）
- `cli:tools/`: 1 件（変更 1 件）

## 3. 申し送り

- 結合テスト `exec-run-locale.integration.test.ts` の 2 件は executor では流していない。以前は模擬の agent の段で止まっていたため、その後の期待値も含めて親の検証で確かめる。
- 文書の検査（翻訳の構造）の失敗は、オーケストレーターが統合先で直したとの指示に従い、変更していない。親の検証で確かめる。
- CHANGELOG に書く事項は、個票の対応結果の「CHANGELOG に書く事項」に記載した。
- 残りの exec-templates の英訳は次の項目で行う。見出しは `cli:src/shared/document-headings.ts` の対応の表に従う。
- 保護された設定の変更の提案: `cli:lefthook.yml` の `test` の glob に `docs/en/specdojo/exec-templates/**` を足す。いまは日本語版を変えたときだけ動く。
- `output_locale: en` でも日本語のまま残るもの（採点の指示、`cli:templates/` の下の agent の定義など）は、個票の対応結果の「残課題」に記載した。
- 適用外の検証: `npm run validate:history-links`（project の package.json に validate:history-links のスクリプトが無い。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-3FVP` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-3FVP` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-3FVP` | merged    | not applicable | `85d88881889466f00cba7cab02ff4c681184bf11` | 2026-12-23T14:13:48.606Z |
| `prj-0001:PJR-3FVP` | `vscode`   | `develop`              | `exec/prj-0001-PJR-3FVP` | unchanged | not applicable | not applicable (no changes)                | 2026-12-23T14:13:48.606Z |

<!-- markdownlint-enable MD013 -->
