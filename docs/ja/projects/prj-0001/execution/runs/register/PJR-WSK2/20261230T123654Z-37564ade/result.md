---
specdojo:
  id: prj-0001:xer-pjr-wsk2-20261230t123654z-37564ade
  type: exec-result
  task_id: PJR-WSK2
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-WSK2/20261230T123654Z-37564ade/plan.md
  started_at: "2026-12-30T12:37:00.507Z"
  completed_at: "2026-12-30T12:47:51.510Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- specdojo-docs-site dev が、脆弱な版または版不明の Vite のまま外部からの接続を受け付ける指定を起動前に止めるようにし、テスト、日英ガイド、README、個票を更新した。テストの実行は親の検証で確かめる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/remote-host-development-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/remote-host-development-guide.md`: 変更
- `cli:packages/docs-site/README.md`: 変更
- `cli:packages/docs-site/bin/specdojo-docs-site.js`: 変更
- `cli:packages/docs-site/src/dev-guard.d.mts`: 追加
- `cli:packages/docs-site/src/dev-guard.mjs`: 追加
- `cli:tests/packages/docs-site/dev-guard.test.ts`: 追加

## 3. 申し送り

- cli:packages/docs-site/package.json の overrides は vite ^6.4.4 で脆弱な版を許す。保護されたファイルのため未変更。^6.4.6 への引き上げと lock の更新を提案する（利用者には効かない）
- 環境の準備ガイドの npm run dev -- --host は利用者のプロダクトの開発サーバーの案内のため未変更。Vite の版の注意を足すかは未判断
- 版が分からないときは止める。危険を承知で起動する指定は足さない（理由は個票の対応結果）
- CHANGELOG に書く事項（区分: 不具合修正（セキュリティ）、移行の注意にも書く）: specdojo-docs-site dev は、脆弱な版の Vite のまま、または版が分からないまま、外からの接続を受け付ける指定をすると起動しない。外へ公開するときは利用リポジトリの package.json の overrides で vitepress の下の vite を ^6.4.6 にする。自分の端末だけの起動は変わらない
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に validate:history-links script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-WSK2` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch         | exec branch                      | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | -------------------------- | -------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-WSK2` | `cli`      | `feature/0.23.2-docs-site` | `feature/docs-site-dev-exposure` | merged    | not applicable | `9dc5d7ac7d30bf269312890b41e98fa9781f8e2e` | 2026-12-30T12:48:17.432Z |
| `prj-0001:PJR-WSK2` | `vscode`   | `develop`                  | `feature/docs-site-dev-exposure` | unchanged | not applicable | not applicable (no changes)                | 2026-12-30T12:48:17.432Z |

<!-- markdownlint-enable MD013 -->
