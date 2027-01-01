---
specdojo:
  id: prj-0001:xer-t-full-docs-mtp-index-070-20270101t085611z-69b4a71b
  type: exec-result
  task_id: T-FULL-DOCS-mtp-index-070
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-mtp-index-070/20270101T085611Z-69b4a71b/plan.md
  started_at: "2027-01-01T08:56:29.218Z"
  completed_at: "2027-01-01T08:59:26.565Z"
  agent: opus-executor
  execution: agent
  approach: fully-guided
  targets:
    - prj-0001:mtp-index
---

# Edit Result

## 1. 実施内容

- 移行テスト計画（`mtp-index.md`）で、採点の指摘 F001〜F007 に対応した。F006 は区分の内訳を決めず、`_UNDECIDED_` として決める人と時点を記載した。
- executor が実行した `prettier` の整形、`markdownlint`、`catalog validate` は成功した。`catalog validate` の警告は、廃止した文書を指す既存の項目だけで、今回の変更とは無関係と報告されている。
- runner の検査で適用されたものはすべて成功した。適用条件に当たらない検査は `not_applicable` とされた。

## 2. 変更ファイル

- `docs/ja/projects/prj-0001/060-migration-planning/mtp-index.md`: F001: 移し替えと照合の経過時間の計測、GO1 までに終わる見込みの報告、GO/NO-GO の条件を追加した。F002: `dmd-slack-records` が要る時点と、間に合わない場合の扱いを追加した。F003: 文書化を対象外とする理由と確かめる先を追加し、GO3 の項目名の列挙は移行計画への参照にまとめた。F004: 止まった実行の検出を業務シナリオ 5 に追加し、業務シナリオ 1 に除く理由を記載した。F005: 答えを待つ question 1 件と登録の時点を追加した。F006: 参加者区分の分け方を `_UNDECIDED_` とし、決める人と時点を記載した。F007: 予定日の `_ASSUMPTION_` の目印を外し、`PO` が準備の開始前に承認する条件を残した。

## 3. 申し送り

- 判断が要る点（F006）: 作業時間を集計する参加者区分の分け方は、参照できる文書に内訳がないため `_UNDECIDED_` とした。`PO` が第 1 回のリハーサルの前に決める案である。
- 確認が要る点（F001）: GO と条件付き GO の前提に「実際の移し替えと照合が GO1 までに終わる見込み」を加え、見込めなければ NO-GO とした。移行計画の GO1 の期限と、間に合わなければ開催記録で続ける前提から導いた条件なので、`PO` が承認のときに確かめる。
- 確認が要る点（F002）: `dmd-slack-records` が第 1 回に間に合わない場合は T の延期を `PO` に諮ると書いた。既存の「原因が未解決のまま回を終えた差異」の扱いにそろえたもので、`PO` が承認のときに確かめる。
- 確認が要る点（F007）: 7 日前・4 日前の予定日は `PO` の承認前の提案のままである。準備の開始前に承認を得る。
- `prj-0001:imp-operations` と `prj-0001:imp-data` は plan の参照範囲に宣言されていないため読まず、指摘文の引用と `prj-0001:mip-index` を根拠に直した。
- 型の気づき: なし

## 4. 進め方と型の適用

rulebook・recipe・sample は構成と基準の確認に使い、章構成は変えていない。 F006 は一部が未決である。参照できる文書に参加者区分の内訳がないため、具体化せず `_UNDECIDED_` とした。次のアクションは、`PO` が第 1 回のリハーサルの前に区分の分け方を決めることである（案）。 F007 は、予定日が本書の提案する計画の値であり、未確認の事実ではないと判断して `_ASSUMPTION_` の目印を外した。`PO` の承認はまだ得ていないため、準備の開始前に承認する条件を残した。 `prj-0001:imp-operations` と `prj-0001:imp-data` は plan の参照範囲に宣言されていないため読まず、指摘文の引用と `prj-0001:mip-index` を根拠に直した。 型の気づき: なし
