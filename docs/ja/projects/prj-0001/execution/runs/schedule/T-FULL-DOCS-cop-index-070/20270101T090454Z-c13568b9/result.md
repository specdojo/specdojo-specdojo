---
specdojo:
  id: prj-0001:xer-t-full-docs-cop-index-070-20270101t090454z-c13568b9
  type: exec-result
  task_id: T-FULL-DOCS-cop-index-070
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-cop-index-070/20270101T090454Z-c13568b9/plan.md
  started_at: "2027-01-01T09:05:08.681Z"
  completed_at: "2027-01-01T09:20:37.441Z"
  agent: opus-executor
  execution: agent
  approach: fully-guided
  targets:
    - prj-0001:cop-index
---

# Edit Result

## 1. 実施内容

- `cop-index.md` を更新し、採点指摘 F001〜F009（major と minor）に対応した。
- 時間の値と連絡手段は、実測値や確定値ではなく計画の案として示した。PO が承認するまで切替を始めない条件は残した。
- F001・F004・F009 には、PM・PO の確定や確認を要する点が残る。内容は申し送りに記載されている。
- 親 runner の検査のうち、適用対象となった Markdown・frontmatter・Mermaid・D2・schema の検査は passed だった。

## 2. 変更ファイル

- `docs/ja/projects/prj-0001/060-migration-planning/cop-index.md`: 採点指摘 F001〜F009 に対応した。時間枠の案（`G` 1,440 分、`B` 240 分、`J` 60 分、`E` 150 分）と窓口の手段の案を示した。手順 5〜8 の備考は分冊の手順番号への参照に置き換えた。T-B 分の完了条件は分冊に合わせ、章番号だけの参照は章タイトルに直した。手順 2・3 はデータ移行設計の移行手順に対応づけた。活動停止 0 分の重複した目印は外し、PO の確認待ちと明記した。

## 3. 申し送り

- 判断が要る指摘（F001・F004 の残り）: 計画値の案（`G` 1,440 分、`B` 240 分、`J` 60 分、`E` 150 分）は executor が置いた時間枠で、実測でも既存文書の値でもない。持ち込み 13:00 は `B` からの逆算で、開催の案内とは照合していない。PM がリハーサルの実測で置き換え、PO が T の前日までに承認する。
- 判断が要る指摘（F004 の残り）: 窓口の手段（Slack のスレッド、会場での口頭、内部連絡網の電話）は案である。PM がチャンネルの名称と内部連絡網の置き場を決めて疎通を確かめ、PO が承認する。
- 判断が要る指摘（F009 の残り）: 活動の停止 0 分は移行計画（mip-index）側で `_ASSUMPTION_` のままである。cop-index では重複した目印を外し、PO の確認待ちと明記した。PO が準備の開始前に確かめ、mip-index を確定する。
- 文書間の不一致: 締めの時期が、mip-index では QE が GO1 の照合を始める時点、dmd-slack-records の「移行手順」では抽出の前（手順 1）となっている。cop-index は正本の mip-index の順を保ち、手順 2 を移行手順の 2〜5、手順 3 を手順 1・6 に対応づけた。BA・QE がどちらに合わせるかを決め、該当文書を直す。
- 後続の見直し: cop-specdojo-operations の `S`・`D`・`W`・`R`・`H`・`K` は分冊では未確定のままである。cop-index の内訳（15・30・30・30・30・60 分）は分冊の不等式を満たす。値を採るなら分冊にも反映する。
- 後続の見直し: mip-index・mtp-index・cop-specdojo-operations・dmd-index・otp-index に、作成済みの文書を「未作成」とする記述が残っている。ほかの文書は変更対象外のため直していない。
- 参照範囲: cop-specdojo-operations・dmd-index・dmd-slack-records・otp-index・otp-hypercare は plan の参照一覧にないが、F002・F003・F006〜F008 が名指しするため、読み取りだけで参照した。dmd-slack-records は「検証方法」の途中まで、otp-hypercare は見出しと窓口に関する行だけを確かめた。
- 加筆・統合の根拠: 分冊がある場合は対象固有の作業を本書に書かないという rulebook の決まりに従い、手順 5〜8 の備考を分冊の手順番号への参照に置き換えた。T-B 分の完了条件は、担当の決定を T-B 分の後に置く分冊に合わせた。章番号だけの参照は章タイトルに直した。template は読んでおらず、sample は形式の確認だけに使った。
- 型の気づき: なし
- 適用外の検証: `npm run validate:history-links`（変更したのは cop-index.md だけで、個票・plan・result を変更していないため）
- 適用外の検証: `npm run validate:schema:file`（YAML ファイルを変更しておらず、package.json にもこの script がないため）

## 4. 進め方と型の適用

rulebook を構造の基準とし、分冊がある場合は対象固有の作業を本書に書かないという決まりに従って、手順 5〜8 の備考を分冊への参照に置き換えた。recipe は plan で `_MISSING_` のため適用していない。sample は形式の確認だけに使い、template は読んでいない。F002・F003・F006〜F008 が名指しする `cop-specdojo-operations`・`dmd-index`・`dmd-slack-records`・`otp-index`・`otp-hypercare` は plan の参照一覧にないが、読み取りだけで参照した。このうち `dmd-slack-records` と `otp-hypercare` は一部だけを確認した。F001・F004 の計画値と連絡手段は案であり、PM による実測値への置き換えや疎通確認と、PO の承認が次の作業となる。F009 は `mip-index` 側の `_ASSUMPTION_` が残っており、PO の確認と `mip-index` の確定が必要である。締めの時期は `mip-index` と `dmd-slack-records` で食い違うため、本書は正本の `mip-index` の順を保った。型の気づき: なし。
