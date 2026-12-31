---
specdojo:
  id: prj-0001:xer-t-full-docs-tg6k-20261231t221134z-ec748562
  type: exec-result
  task_id: T-FULL-DOCS-TG6K
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-TG6K/20261231T221134Z-ec748562/plan.md
  started_at: "2026-12-31T22:11:48.622Z"
  completed_at: "2026-12-31T22:31:22.350Z"
  agent: sol-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/060-non-functional-requirements/nfr-maintainability.md
---

# Edit Result

## 1. 実施内容

- 保守性要件の F005・F006 の重複を統合し、判断情報を備考または未決事項表にまとめました。F001〜F004、F008〜F011 は根拠不足または判断が必要なため未変更とし、次の対応を申し送りに記載しました。

## 2. 変更ファイル

- `cli:docs/ja/product/060-non-functional-requirements/nfr-maintainability.md`: 第3章冒頭にあった提案値の承認前の扱いを未決事項表へ一本化しました。MTTR の未決事項行を削除し、判断者、判断時機、RTO 以下の制約、確定前は集計報告のみという情報を `nfr-mnt-004` の備考へ統合しました。

## 3. 申し送り

- 参照資料と型の使い分け、F001〜F011 の未解消理由および次の対応は、executor evidence の申し送りに記録されています。
- サイズ比の上限以内になったかは確認していません。残る判断情報は長さだけを理由に削らず、サイズ指標の再評価は後続 grade に委ねます。
- 型の気づき: `specdojo:nfr-recipe` 第4.7節と `specdojo:nfr-maintainability-sample` 第3章で未決事項の配置方針が異なります。recipe に同章内の別表も許容すると明記するか、sample の未決事項を備考へそろえる案です。
- 変更ファイルは cli:docs/ja/product/060-non-functional-requirements/nfr-maintainability.md のみ。result と grade result は未編集。reporter は以下を result の「進め方と型の適用」「申し送り」へ転記すること。
- 参照資料: 対象成果物、specdojo:nfr-maintainability-rulebook、specdojo:nfr-recipe、specdojo:nfr-maintainability-sample、nfr-index、prj-0001:prj-comparison-of-alternatives、prj-0001:prj-overview、対象の grade result、共通規約、検査設定を読んだ。rulebook は必須構成、recipe は測定の問い、sample は形式だけに用いた。template は磨き込みのため参照せず、未宣言の関連文書・実装・外部情報も参照していない。
- F005: 第3章冒頭の承認前の扱いを削除し、既存の未決事項表へ一本化した。F006: MTTR の未決事項行を削除し、判断者 PO・判断時機・RTO 以下の制約・確定前は集計報告のみという情報を nfr-mnt-004 の備考へ統合した。判断情報と決まりの意味は保持した。F007: この2箇所の重複を削減した。サイズ比の上限以内になったとは確認していない。残る判断情報を長さだけで削らず、サイズ指標の再評価は後続 grade に委ねる。
- 判断が要る指摘 F001: 測定前提の運用手順・個票の決まりを整備する担当と判断時機の根拠が宣言資料にない。既存の OPS による手動記録の提案は保持した。次の対応は、担当・判断時機を人間が確定し、対応する運用手順と本書へ反映すること。
- 判断が要る指摘 F002: job の停止を nfr-mnt-005 に含めるかは適用範囲を変える判断となるため未変更。次の対応は、job の対象範囲と Git 管理外の記録の扱いを確定し、受入条件と整合させること。
- 根拠不足の指摘 F003: plan と grade result は sac-maintainability の実在と nfr-mnt-004 の対象外扱いを示しているが、同文書は許可された参照範囲に含まれず、frontmatter と本文を直接照合できない。未作成表記と判定範囲は未修正。次の対応は、同文書を参照可能な資料として宣言したうえで、実際の ID・判定範囲に照らして対象成果物の導線を修正すること。
- 範囲外の指摘 F004: nfr-index 第3章の未作成表記と第5章の導線なしを確認した。同文書の本文は変更禁止のため未変更。次の対応は、別タスクで本書の存在・作成状態・導線を追従させること。
- 判断が要る指摘 F008: 期限月・公開月・登録月への帰属を選ぶと月次の合否が変わる。既存記述だけでは一意に定まらず未変更。次の対応は、月またぎ・期限後公開・未公開の各場合の帰属と重複計上の扱いを確定すること。
- 判断が要る指摘 F009: MTTR で必要時刻が欠けた障害を除外するか、集計不能とするか等の根拠がないため未変更。次の対応は、欠損時の集計・報告方法を確定すること。
- 判断が要る指摘 F010: CHANGELOG.md は宣言された参照資料に含まれず、節構成を直接確認できない。また対象の節を増やすと必須の検証範囲が変わるため未変更。次の対応は、参照範囲を追加し、対象の節を広げるか、除外理由を確定すること。
- 判断が要る指摘 F011: 手動記録の前提と時間の提案値は未承認であり、確定扱いにする根拠がない。rulebook・recipe も未決値や仮の前提の明示を求めているため、`_ASSUMPTION_` 等を機械的に削除していない。次の対応は、記録方法と提案値を承認・確定し、その根拠に従って更新すること。
- 型の気づき: specdojo:nfr-recipe 第4.7節は保守性の未決事項を要件一覧の備考に置くとしているが、specdojo:nfr-maintainability-sample 第3章は別表にまとめており、配置方針が食い違う。今回は主 rulebook の許容範囲で既存形式を優先した。改善案は recipe に同章内の別表も許容すると明記するか、sample の未決事項を備考へそろえること。型そのものは未変更。

## 4. 進め方と型の適用

既存の未決事項表と `nfr-mnt-004` の備考を正本として、重複した記述を統合しました。保留した指摘は判断の根拠や許可された参照資料が不足しているため変更せず、次の対応を申し送りに残しました。
