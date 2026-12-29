---
specdojo:
  id: prj-0003:xer-pjr-capy-20261229t175142z-e2f54300
  type: exec-result
  task_id: PJR-CAPY
  mode: edit
  status: complete
  project_id: prj-0003
  origin: register
  plan_ref: runs/register/PJR-CAPY/20261229T175142Z-e2f54300/plan.md
  started_at: "2026-12-29T17:51:43.043Z"
  completed_at: "2026-12-29T17:55:24.464Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- gd-biz-1230 の指摘 16 件に対応した（直した 14 件、一部採用 1 件、採らない 1 件）。シナリオとスライドの rulebook・template、シナリオの recipe と sample を直し、個票の対応結果に 1 件ずつ記録した。

## 2. 変更ファイル

- `docs/ja/specdojo/recipes/biz/psc-recipe.md`: 変更、+14 / -14 行
- `docs/ja/specdojo/rulebooks/biz/psc-rulebook.md`: 変更、+26 / -27 行
- `docs/ja/specdojo/rulebooks/biz/psd-slidev-rulebook.md`: 変更、+19 / -20 行
- `docs/ja/specdojo/samples/biz/psc-sample.md`: 変更、+1 / -1 行
- `docs/ja/specdojo/templates/biz/psc-template.md`: 変更、+3 / -3 行
- `docs/ja/specdojo/templates/biz/psd-slidev-template.md`: 変更、+1 / -1 行

## 3. 申し送り

- シナリオの sample の S-01 の断りは、オーケストレーターの判断の「小さく添える」ではなく「文で添える」と書いた。文字の大きさをシナリオに書かない rulebook の決まりに合わせるためである。
- スライドの rulebook の F003 に合わせ、同じ食い違いのあった「1 ページに置く量」と「シナリオから作る手順」の `資料だけ` の扱いもそろえた。
- 次のアクション: PM が実物を読んで確かめ、直した型を採点し直す。個票の作業 2 は PM の担当のため open のまま残した。
- 作業用の `tmp/capy-edit.mjs` は、sandbox で削除が許可されず残っている。実行はしておらず、commit の対象外である。不要なので削除してよい。
- 適用外の検証: `npm run validate:history-links`（package.json に `validate:history-links` script が無い）
- 適用外の検証: `specdojo catalog validate`（prj-0003 には `catalog_path` が設定されていない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0003:PJR-CAPY` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository               | integration branch | exec branch                             | state     | PR             | commit snapshot             | recorded at              |
| ------------------- | ------------------------ | ------------------ | --------------------------------------- | --------- | -------------- | --------------------------- | ------------------------ |
| `prj-0003:PJR-CAPY` | `specdojo-presentations` | `develop`          | `feature/fix-first-kata-grade-findings` | unchanged | not applicable | not applicable (no changes) | 2026-12-29T17:55:34.384Z |

<!-- markdownlint-enable MD013 -->
