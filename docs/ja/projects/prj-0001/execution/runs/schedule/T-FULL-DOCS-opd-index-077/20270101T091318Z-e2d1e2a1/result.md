---
specdojo:
  id: prj-0001:xer-t-full-docs-opd-index-077-20270101t091318z-e2d1e2a1
  type: exec-result
  task_id: T-FULL-DOCS-opd-index-077
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-opd-index-077/20270101T091318Z-e2d1e2a1/plan.md
  started_at: "2027-01-01T09:13:32.748Z"
  completed_at: "2027-01-01T09:16:47.081Z"
  agent: opus-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/090-operations/opd-index.md
---

# Edit Result

## 1. 実施内容

- `cli:docs/ja/product/090-operations/opd-index.md` について、major の指摘（F001・F009・F010）と、関連する minor の指摘（F005・F006・F007・F012）に対応した。変更はこの 1 ファイルである。
- 利用可能性の目標値は、根拠となる候補がないため作らず、`PO` の判断に残した（F001）。復旧達成率の目標値 100%・測定期間の暦月・判定者 `OPS`・分母の数え方は案（`_ASSUMPTION_`）であり、`PO` の承認が必要である（F009・F010）。
- F014 は、残る `_UNDECIDED_` と `_ASSUMPTION_` が `PO` の判断まで外せない印であるため直していない。F002・F003・F004・F008・F011 の minor と F013 の note も変えていない。

## 2. 変更ファイル

- `cli:docs/ja/product/090-operations/opd-index.md`: 利用可能性と復旧達成率の品質目標に関する指摘（F001・F009・F010）に対応した。利用可能性の目標値は作らず、復旧達成率には案を置いた。復旧達成率の証跡からは「演習の項目」を外した。あわせて、公開の実行者の食い違い（F005）、棚卸し頻度の食い違い（F006）、公開可否の判断者の重複記述（F007）、SLO・SLA などの用語説明の不足（F012）に対応した。

## 3. 申し送り

- 判断が要る指摘（F001）: 利用可能性の目標値は、`nfr-avl-001` にも候補がないため作っていない。重要作業の期限・利用予定と停止の記録がそろった後に `BA`・`ARC`・`OPS` が材料を示し、`PO` が目標値か、月間稼働率を使わないことを決める。
- 判断が要る指摘（F009・F010）: 復旧達成率の 100%・暦月・判定者 `OPS` と分母の数え方は案（`_ASSUMPTION_`）である。100% は `nfr-avl-002` が RTO を障害ごとに判定することから導いた。閾値の RTO（24 時間以内か 48 時間以内）とあわせて `PO` の承認が要る。
- F014: 残る `_UNDECIDED_` と `_ASSUMPTION_` は `PO` の判断まで外せない印のため直していない。
- 証跡の変更: 復旧達成率の証跡から「演習の項目」を外した。`nfr-avl-002` が復旧試験を試験ごとに判定するため、月次の障害の分母に混ぜないようにした。
- 変えなかった minor・note: F002（未決のまま開始する場合の記録先）、F003（担当の不在時の扱い）、F004（確認の頻度）、F008（公開・配布の利用可能性の判定条件）、F011（P2 の期限）、F013（`AI Agent` の表記）。plan の「minor と言い回しは変えない」に従い、major と同じ箇所でも明らかな誤りでもないため残した。次に直すときの根拠: F002 は `nfr-operations` の `decision` への記録、F003 は同書の「体制」、F004 は同書の「監視時間帯」、F011 は `nfr-ops-008`（止まった実行に限る）。
- 参照した文書: 宣言された rulebook・sample・`prj-overview` に加え、食い違いの確認のため `nfr-availability`・`nfr-operations`・`opr-index` を読み、`opd-access-management`・`opd-incident-response`・`opd-monitoring` は該当行を検索して確かめた。役割名は `pm-roles.yaml` などで確かめた。specdojo-cli の src は、直した指摘が運用方針どうしの食い違いで実装の挙動に関わらないため読んでいない。
- 相手の文書の直し: `opr-index` の「関連ドキュメント導線」は `opd-access-management` を未作成としているが、作成済みである。wikilink にして状態を draft に直す。
- 相手の文書の直し: `nfr-operations` の「関連ドキュメント導線」は `nfr-availability` を未作成としているが、作成済みである。wikilink に直す。
- 相手の文書の直し: `nfr-availability` の「関連ドキュメント導線」は `sac-availability` を未作成としているが、作成済みである。wikilink に直す。
- 型の気づき: なし
- 適用外の検証: `specdojo catalog validate`（変更は cli リポジトリの docs/ja/product/ だけで、docs/ja/projects/ 配下の成果物を変更していないため）

## 4. 進め方と型の適用

宣言された rulebook・sample・`prj-overview` を参照した。recipe は plan の指定が `_MISSING_` である。食い違いを確かめるため `nfr-availability`・`nfr-operations`・`opr-index` を読み、`opd-access-management`・`opd-incident-response`・`opd-monitoring` は該当行を検索して確かめた。役割名は `pm-roles.yaml` などで確かめた。直した指摘は運用方針どうしの食い違いで実装の挙動に関わらないため、specdojo-cli の src は読んでいない。 根拠のない値は作らなかった。利用可能性の目標値（F001）は `nfr-avl-001` にも候補がない。次のアクションは、重要作業の期限・利用予定と停止の記録がそろった後に `BA`・`ARC`・`OPS` が材料を示し、`PO` が目標値を決めるか、月間稼働率を使わないことを決めることである。復旧達成率（F009・F010）の 100% は、`nfr-avl-002` が RTO を障害ごとに判定することから導いた案である。閾値の RTO（24 時間以内か 48 時間以内）とあわせて `PO` の承認が必要である。同書が復旧試験を試験ごとに判定するため、月次の障害の分母に混ぜないよう、証跡から「演習の項目」を外した。 F014 は `PO` の判断まで外せない未決の印だけが残るため直していない。minor と note（F002・F003・F004・F008・F011・F013）は、major と同じ箇所でも明らかな誤りでもないため、plan の「minor と言い回しは変えない」に従って残した。相手の文書で見つかった直しと、次に直すときの根拠は、申し送りに記載のとおりである。
