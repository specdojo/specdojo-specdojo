---
specdojo:
  id: prj-0001:xer-pjr-67t3-20261221t221131z-aac4f724
  type: exec-result
  task_id: PJR-67T3
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-67T3/20261221T221131Z-aac4f724/plan.md
  started_at: "2026-12-21T22:11:55.030Z"
  completed_at: "2026-12-21T22:46:00.475Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- `output_locale` を `en` にすると、catalog と register が作る文書・画面の表示・エラーが英語になる。既定は日本語のままで、日本語の出力は変更前の期待値と一致する（前回の実行の単体テストで確認）。再開した今回は実装も個票も変えず、個票の作業内容 8 行がすべて `done` で対応結果がそろっていることと、残る日本語が個票に書いた対象外のものとコメントだけであることを確かめた。cli の変更ファイルの一覧は前回の evidence による。

## 2. 変更ファイル

- `cli:docs/en/specdojo/templates/`: 7 件（変更 1 件、追加 6 件）
- `cli:docs/ja/specdojo/references/`: 4 件（変更 4 件）
- `cli:src/catalog/`: 8 件（変更 8 件）
- `cli:src/catalog/messages/`: 3 件（追加 3 件）
- `cli:src/deliverable/`: 1 件（変更 1 件）
- `cli:src/exec/run/`: 1 件（変更 1 件）
- `cli:src/init/`: 1 件（変更 1 件）
- `cli:src/register/`: 16 件（変更 16 件）
- `cli:src/register/messages/`: 3 件（追加 3 件）
- `cli:tests/fixtures/catalog-locale/`: 10 件（追加 10 件）
- `cli:tests/fixtures/register-locale/`: 6 件（追加 6 件）
- `cli:tests/src/catalog/`: 1 件（追加 1 件）
- `cli:tests/src/register/`: 3 件（変更 2 件、追加 1 件）
- `cli:tools/`: 1 件（変更 1 件）

## 3. 申し送り

- 判断の確認: 完了条件は雛形の言語を変えないことと、一覧の見出しを英語にすることの両方を求めている。個票の雛形は変えず、一覧・派生ビュー・カタログの索引の枠だけを `output_locale` に従わせた。
- 英語の枠 6 件（dct-index・pjr-inbox・pm-risk-register・pm-issue-log・pm-change-request-log・pm-decision-log の template）を status: draft で足した。PJR-CYHR で訳語を見直すときの対象になる。
- agent への指示（`cli:src/catalog/plan-prompt.ts` など）と個票の雛形は日本語のまま残した。一覧は個票の対応結果にある。
- 文書サイトのサイドバーの固定の名前（プロジェクト登録簿・台帳ビューなど）は範囲の外のため日本語のまま。
- CHANGELOG.md は変えていない。文案は個票の「CHANGELOG に書く事項」にある。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に `validate:history-links` script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-67T3` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-67T3` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-67T3` | merged    | not applicable | `0e36dc261e045978623875402fcb834ac3861e3a` | 2026-12-21T22:47:17.515Z |
| `prj-0001:PJR-67T3` | `vscode`   | `develop`              | `exec/prj-0001-PJR-67T3` | unchanged | not applicable | not applicable (no changes)                | 2026-12-21T22:47:17.515Z |

<!-- markdownlint-enable MD013 -->
