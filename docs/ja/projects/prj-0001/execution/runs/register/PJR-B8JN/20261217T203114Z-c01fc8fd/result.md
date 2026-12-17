---
specdojo:
  id: prj-0001:xer-pjr-b8jn-20261217t203114z-c01fc8fd
  type: exec-result
  task_id: PJR-B8JN
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-B8JN/20261217T203114Z-c01fc8fd/plan.md
  started_at: "2026-12-17T20:31:24.114Z"
  completed_at: "2026-12-17T20:35:11.483Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- `cli:docs/ja/specdojo/rulebooks/imp-interface-rulebook.md` の「影響分析サマリ」で、契約互換性・障害波及・連携先調整の 3 観点ごとに高・中・低の条件を表で定め、判定の順序と、判定が分かれやすい 2 つの場合の当てはめを示した。minor の F003・F004・F007 も修正した。sample の 4 I/F の判定と一致することを確かめ、個票の作業内容・対応結果・関連ドキュメントを更新した。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/rulebooks/imp-interface-rulebook.md`: 変更

## 3. 申し送り

- 型の grade は executor では起動できないため、run の後にオーケストレーターが行う(個票の作業内容 No 4 は open のまま)。
- sample との食い違い: 4 I/F の判定はすべて一致するが、`imp-interface-sample` の尺度の表の文言に差が 3 点ある。sample の側を rulebook に合わせて直す案とする。(1) 契約互換性の低を「契約が変わらない(渡すデータの値や行数だけが変わる場合を含む)」に直す。(2) 障害波及の中に、値に欠落・誤りがあっても代替手順により正しい値で続けられる場合を足す。(3) 連携先調整の中に、改修を切替日の後に回せる場合を足す。直すかどうかはオーケストレーターが決める。
- CHANGELOG に書く事項(「変更」): 影響調査(I/F)の rulebook(`imp-interface-rulebook`)で、契約互換性・障害波及・連携先調整の 3 観点それぞれに、高・中・低の条件を定めました。既存の互換性を保つが連携先の改修が要る場合と、連携は続くが誤った値が波及する場合の判定も示しています。3 観点の最大値を影響度とする規則は変わりません(PJR-B8JN)。
- minor の F001・F005・F006・F008 は、判定の条件と別の箇所で、明らかな誤りでもないため直していない。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの `package.json` に `validate:history-links` script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-B8JN` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                      | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-B8JN` | `cli`      | `feature/prj-0001/imp-interface-levels` | `exec/prj-0001-PJR-B8JN` | merged    | not applicable | `7b053b4d25329a4f04f87b8c32c55dea36c49465` | 2026-12-17T20:35:42.605Z |
| `prj-0001:PJR-B8JN` | `vscode`   | `develop`                               | `exec/prj-0001-PJR-B8JN` | unchanged | not applicable | not applicable (no changes)                | 2026-12-17T20:35:42.605Z |

<!-- markdownlint-enable MD013 -->
