---
specdojo:
  id: prj-0001:xer-t-full-docs-bjz3-20270101t001926z-ec53d58e
  type: exec-result
  task_id: T-FULL-DOCS-BJZ3
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-BJZ3/20270101T001926Z-ec53d58e/plan.md
  started_at: "2027-01-01T00:19:40.228Z"
  completed_at: "2027-01-01T00:53:39.242Z"
  agent: sonnet-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/050-business-acceptance-criteria/bac-catalog-planning.md
---

# Edit Result

## 1. 実施内容

- `bac-catalog-planning.md` の採点指摘のうち、F001〜F004 と F006〜F010 を修正した。前回の親検証で失敗した MD058（確認分担の表が箇条書きに取り込まれていた）も直した。
- F005（大きさ、minor）は重複する記述を削る部分対応にとどめた。F011（`vp-qe-config-validity`、major）は確認分担の決定が必要なため、未修正である。
- 実行 event の形式違反は C-15 から新しいケース C-17 に分離した。既存の ID・見出し・`status` は変えていない。
- executor の整形確認と markdownlint は通過した。runner が適用した検査も passed で、その他の検査は変更内容により適用外である。

## 2. 変更ファイル

- `cli:docs/ja/product/050-business-acceptance-criteria/bac-catalog-planning.md`: 採点指摘 F001〜F004 と F006〜F010 に対応した。対象は、event 形式違反の復旧手順が未決である点の扱い、`BV-03` とシナリオの対応、重複する記述、BAC-06 と BAC-04 の根拠、共通前提の読みやすさ、委譲先の参照である。event 形式違反は C-15 から新ケース C-17 に分けた。F005 には重複の削減で部分的に対応し、確認分担表の MD058 も解消した。

## 3. 申し送り

- 判断が要る指摘 F011 (major, `vp-qe-config-validity`): 確認分担の `_ASSUMPTION_` を外すと、誰が確認・合意するかを確定することになるため残した。`PO` が分担表を承認または修正した後に注記を外す。メモ章の `_TODO_` / `_UNDECIDED_` も根拠がそろうまで残している。
- F005 (minor, 大きさ) は部分対応: 重複する記述だけを削り、C-17 と未決事項を追加したため、sample の 1.5 倍以内にはなっていない見込み（再計測はしていない）。6 シナリオと判定表を削ると受入の判断情報が失われる。
- 実行 event ファイルの形式違反の復旧手順は、判断者が未定で登録簿の項目も未起票。復旧手順を決める項目の起票と判断者の指定が必要。
- 型の気づき: `specdojo:bac-sample`（`bac-rulebook` の大きさの指標）。3 シナリオの sample を基準にした文字数比は、6 シナリオを持つ文書では超過しやすい。直し方の案: シナリオ数あたりの文字数で比べるか、大きい題材の sample を追加する。
- 適用外の検証: `npm run validate:history-links`（自分で変更したのは cli の BAC 文書 1 件だけで、履歴蓄積ファイルを変更していない）

## 4. 進め方と型の適用

型は `bac-rulebook`、`bac-recipe`、`bac-sample` を参照した。指摘の確認には `cdsd-execution` と `cdfd-schedule` も参照した。この 2 文書は、plan の `depends_on` と `based_on` には含まれていない。 修正では重複する記述を削り、実行 event の形式違反は別ケース C-17 に分けた。F011 は、`_ASSUMPTION_` を外すと誰が確認・合意するかを確定することになるため残した。メモ章の `_TODO_` と `_UNDECIDED_` も、根拠がそろうまで残している。
