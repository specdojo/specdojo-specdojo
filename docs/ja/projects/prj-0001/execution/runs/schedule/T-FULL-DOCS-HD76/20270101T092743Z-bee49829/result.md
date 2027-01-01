---
specdojo:
  id: prj-0001:xer-t-full-docs-hd76-20270101t092743z-bee49829
  type: exec-result
  task_id: T-FULL-DOCS-HD76
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-HD76/20270101T092743Z-bee49829/plan.md
  started_at: "2027-01-01T09:27:57.358Z"
  completed_at: "2027-01-01T09:33:36.918Z"
  agent: sol-executor
  execution: agent
  approach: fully-guided
  targets:
    - prj-0001:otp-hypercare
---

# Edit Result

## 1. 実施内容

- 対象文書では、当番表を含む集中支援記録が控えの対象であることを明確にしました。
- F001、F003〜F008、F010、F011 は現本文に解消済みの記述があるため追加修正せず、F002、F009、F012 は判断が必要な指摘として申し送りました。F013 は人の確認を要する `_ASSUMPTION_` に関する指摘のため、既存の前提を保持しました。
- 指定された整形、カタログ検証、差分検査は成功しました。

## 2. 変更ファイル

- `docs/ja/projects/prj-0001/060-migration-planning/otp-hypercare.md`: 第3章の控えの対象を「当番表を含む集中支援の記録」と明確化しました。第6章に当番表の置き場と列が定義済みであることを踏まえ、別項目と誤読される表現を修正しました。

## 3. 申し送り

- 進め方と型の適用: 対象成果物、採点正本、指定の otp-rulebook・otp-sample、otp-index・mip-index・cop-index、prj-overview、共通規約、参照指定されたレビュー観点を確認した。rulebook は構造・正本との責務境界、sample は形式の確認に限定して使用した。recipe・併用 rulebook は指定なし。template と未宣言の関連成果物・実装は参照していない。既存の11章構成と frontmatter を維持した。
- 指摘の確認: F001 は終了周知までの体制行、F003 は一次対応の otp-index 参照、F004 は延長時の同一体制、F005 は引継ぎ表への参照、F007・F008 は未転記件数の照合、F010 は再試行時の点検担当、F011 は PO の承認手順が現本文に既に存在するため、追加修正しなかった。otp-index の共通方針と整合することを確認した。
- 変更ファイル・F006: docs/ja/projects/prj-0001/060-migration-planning/otp-hypercare.md 第3章の控えの対象を『当番表を含む集中支援の記録』へ修正した。第6章で当番表は各回の `note` 内に置き、列も定義済みであり、別項目と誤読される表現だけを修正した。`note` を誰がいつ作るかは未解決で、担当と期限の義務を新設するため判断が要る。PM が作成担当・時期を整理し、既存の提案確認に合わせて PO が確認する必要がある。
- 判断が要る指摘・F002: 進行役の候補や交代可能な範囲は宣言された資料から確定できない。mip-index 第6章と対象第8章では、受け持つ人を PO が準備開始前に決める未決事項としている。未宣言の imp-operations は追加参照せず、PM 案の採否や参加者への移譲を断定しなかった。PO が候補と交代範囲を決め、当番の割当手順へ反映する。
- 判断が要る指摘・F009: OPS の支援0件を代わりの人の当番回に限定する根拠は、宣言参照にはない。限定するとクローズの必須条件が変わるため修正しなかった。PM が同一回で満たす必要があるかを整理し、PO が第1章の提案確認に合わせて決める。
- 判断が要る指摘・F012: 点検担当が PM の期間に PM 自身の点検が抜けた場合の代役は、宣言参照では定まっていない。新たな代役の義務や選任権限を付け加えず、現行記述を保持した。PM が代役と選任方法を提案し、PO が確認した後に初動ルールへ反映する。
- F013: 人の確認が必要な `_ASSUMPTION_` だけを理由とする指摘のため、フェーズ方針に従い修正しなかった。当番・閾値・期限・完了条件を PO が T の前日までに確認する前提と、既存の未決事項を保持した。
- 参照と範囲: 宣言された otp-index・mip-index・cop-index は存在し、本文を確認した。他文書内の『未作成』表記は変更許可範囲外のため変更していない。対象第3章の導入先リストア手順書は、宣言参照内に作成済みの根拠がなく、SpecDojo 自身の運用手順を導入先手順と見なして置き換えなかった。
- 型の気づき: なし。result と grade サイドカーは executor stage の指示に従い更新していない。本報告の判断根拠・未解決事項を reporter が result の『進め方と型の適用』と『申し送り』へ転記する。Markdown・frontmatter 等の親検証は runner に委ねた。

## 4. 進め方と型の適用

指定された対象成果物、採点正本、otp-rulebook、otp-sample、otp-index、mip-index、cop-index、prj-overview、共通規約、参照指定されたレビュー観点を確認したとの executor 記録に基づきます。rulebook は構造と正本との責務境界、sample は形式の確認に用い、recipe と併用 rulebook は指定なし、template と未宣言の関連成果物・実装は参照対象外としました。既存の章構成と frontmatter を維持しています。解消済み指摘の確認と判断が必要な指摘の理由・次の対応は executor の申し送りに記録されています。型の気づきはありません。
