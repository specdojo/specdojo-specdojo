---
specdojo:
  id: prj-0001:xer-pjr-tr0z-20261229t033356z-0d17a68d
  type: exec-result
  task_id: PJR-TR0Z
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-TR0Z/20261229T033356Z-0d17a68d/plan.md
  started_at: "2026-12-29T03:36:54.895Z"
  completed_at: "2026-12-29T05:47:50.198Z"
  agent: terra-executor
---

# Edit Result

## 1. 実施内容

- 英語版 nfr-recipe の追加列の表で、保守性と操作性を 1 行にまとめ、日本語版と同じ行の分け方にした。列名は型に合わせて保守性を Judged by、操作性を Assessor のまま書き分けた。前回までの日英 recipe の修正は保ち、翻訳元ハッシュが日本語版と一致することを確かめた。個票の対応結果にも追記した。検査は親の検証に委ねる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/recipes/nfr-recipe.md`: 変更
- `cli:docs/ja/specdojo/recipes/nfr-recipe.md`: 変更

## 3. 申し送り

- CHANGELOG に書く事項: 非機能要件の分冊共通 recipe で、測定表の分冊ごとの列と性能の計測条件の記入先を、rulebook・sample・template に合わせた。
- `nfr-recipe` の `status` は変えていない。確定するかは、個票の対応結果の判断を見て indie が決める。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-TR0Z` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                      | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | -------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-TR0Z` | `cli`      | `feature/next-0230` | `feature/nfr-recipe-pre-confirm` | merged    | not applicable | `133b97a88f7ac10a10071232724a6b376843020d` | 2026-12-29T05:48:25.088Z |
| `prj-0001:PJR-TR0Z` | `vscode`   | `develop`           | `feature/nfr-recipe-pre-confirm` | unchanged | not applicable | not applicable (no changes)                | 2026-12-29T05:48:25.088Z |

<!-- markdownlint-enable MD013 -->
