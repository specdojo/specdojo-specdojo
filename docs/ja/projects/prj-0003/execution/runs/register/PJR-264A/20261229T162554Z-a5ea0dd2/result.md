---
specdojo:
  id: prj-0003:xer-pjr-264a-20261229t162554z-a5ea0dd2
  type: exec-result
  task_id: PJR-264A
  mode: edit
  status: complete
  project_id: prj-0003
  origin: register
  plan_ref: runs/register/PJR-264A/20261229T162554Z-a5ea0dd2/plan.md
  started_at: "2026-12-29T16:26:47.706Z"
  completed_at: "2026-12-29T16:31:32.282Z"
  agent: sol-executor
  approach: sample-authoring
  targets:
    - biz:psc-sample
---

# Edit Result

## 1. 実施内容

- `biz:psc-sample` を `draft` で作成し、rulebook の `sample` 参照を追加しました。架空の駄菓子屋を題材に必須項目を満たし、発話 8 分と質疑等 4 分を持ち時間 12 分に合わせました。個票に判断事項を記録し、変更した 3 ファイルの検査は通過しました。

## 2. 変更ファイル

- `docs/ja/specdojo/rulebooks/biz/psc-rulebook.md`: 変更、+1 / -0 行
- `docs/ja/specdojo/samples/biz/psc-sample.md`: 追加、+136 / -0 行

## 3. 申し送り

- sample の `type` は、執筆標準・メタ情報標準と rulebook の宣言に従い `flow` とした。sample であることは ID・配置・rulebook の `sample` 宣言で示した。
- 題材と役割名は共通サンプル文脈に合わせた。根拠には文書内で再計算できる架空の販売記録を使い、確認日は計算を照合した日と明示した。実在店舗の実績や製品の効果は示していない。
- PJR-EMTT の指摘を受け、時間の見積もりを未確認事項へ置き、「両方」で資料にも残す前提・条件・依頼、意見と事実の区別、理由を添えた呼びかけ、最後の結び、質問ごとの案内、同一確認日の記入を完成例で示した。通し計測と端末停止時の手順は、完成例内の未確認事項として扱った。
- 質疑別枠の読み替えと問い合わせ先を章頭だけに置く緩和は、現行 rulebook と異なるため採用しなかった。必要なら後続で rulebook の見直しを検討する。本文は変更していない。
- 指定された手本ファイルと成果物カタログの設定が無いため、手本・カタログの参照付け替えは無い。rulebook の正本の `sample` 参照のみ追加した。判断と理由は個票の対応結果にも記録済み。result は reporter が記入する。
- 適用外の検証: `npm run validate:history-links`（package.json に `validate:history-links` script が無い。）
- 適用外の検証: `npx specdojo catalog validate --project prj-0003`（prj-0003 の設定に `catalog_path` が無い。）

## 4. 進め方と型の適用

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0003:PJR-264A` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository               | integration branch | exec branch          | state     | PR             | commit snapshot             | recorded at              |
| ------------------- | ------------------------ | ------------------ | -------------------- | --------- | -------------- | --------------------------- | ------------------------ |
| `prj-0003:PJR-264A` | `specdojo-presentations` | `develop`          | `feature/psc-sample` | unchanged | not applicable | not applicable (no changes) | 2026-12-29T16:31:41.277Z |

<!-- markdownlint-enable MD013 -->
