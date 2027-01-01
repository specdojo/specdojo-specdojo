---
specdojo:
  id: prj-0001:xer-t-full-docs-spr4-20270101t084156z-219aad6b
  type: exec-result
  task_id: T-FULL-DOCS-SPR4
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-SPR4/20270101T084156Z-219aad6b/plan.md
  started_at: "2027-01-01T08:42:09.330Z"
  completed_at: "2027-01-01T08:46:45.880Z"
  agent: opus-executor
  execution: agent
  approach: draft
  targets:
    - prj-0001:otp-hypercare
---

# Edit Result

## 1. 実施内容

- 運用切替計画（ハイパーケア）の下書きを新規に作成した。`otp-rulebook` の必須 11 章を埋め、共通方針は `otp-index` を参照する構成とし、`status` は `draft` のままとした。
- ハイパーケアの体制と引継ぎ、安定化の完了条件、監視・問い合わせ対応・終了の手順を本書に書いた。本書で足した当番の組み方、閾値、期限、完了条件は `PM` の提案であり、根拠となる決定はない。概要に `_ASSUMPTION_` として示している。
- executor の確認では、対象ファイルの整形と markdownlint、`catalog validate` が成功した。`catalog validate` には廃止した文書を指す既存の WARN があるが、今回の変更とは無関係と報告されている。runner が実行した適用対象の検査もすべて成功した。

## 2. 変更ファイル

- `docs/ja/projects/prj-0001/060-migration-planning/otp-hypercare.md`: ハイパーケア（集中支援）の下書きを新規作成した。開催ごとの当番と引継ぎ、点検の順と追加の監視対象、問合せの記録方法、追加の完了条件、終了の手順を記述し、共通方針は `otp-index` を参照している。

## 3. 申し送り

- 進め方と型の適用: 対象成果物に人が書いた文脈（`_CONTEXT_`）と個票の入力は無く、調査・選定の委任も無いため、外部の調査は行っていない。otp-rulebook の 11 章の順と必須の表に従い、otp-template を骨組みに、otp-sample を粒度の参考にした。事実は otp-index、mip-index、cop-index、mtp-index、imp-operations、cdfd-jibungoto-planet（原則第 4 土曜日の開催）、PJR-2BA6、登録簿運用ガイド、exec運用ガイドから取った。
- 提案の扱い: 本書で足した当番の組み方、閾値、期限、完了条件は根拠となる決定が無い `PM` の提案で、概要に `_ASSUMPTION_` として示した。次の行動: `PO` が otp-index の閾値と合わせて T の前日までに確かめる。
- 未決事項: 管理用リポジトリの持ち方（`PO`、初期設定の前、PJR-2BA6）。個人ごとに持つ場合は、権限の章と当番の組み方を `OPS` が書き直す。
- 未決事項: 各役割を受け持つ人と代わりの人（`PO`、準備の開始前）。
- 未決事項: 導入先の運用手順書の置き場（`OPS`、T の前日まで）。登録簿と同じ管理用リポジトリに置き、点検・止まった実行の扱い・復元の 3 件から始める案を本書に提案として書いた。
- 未決事項: 窓口の具体的なチャンネルと不通時の連絡方法、開催記録と元記録の参照・保存の期間は、otp-index の未決事項に従う。
- カタログの概要と先行成果物の差: カタログの `overview` は「Schedule・登録簿・routine の運用が安定するまで」とするが、otp-index と imp-operations は Schedule と routine を始めから使わない方針である。先行成果物に合わせ、本書では T+2 回の再評価の手順として扱った。次の行動: カタログの `overview` を直すかを `PM` が決める。
- 後続の見直し: otp-index・mip-index・mtp-index・cop-index には otp-hypercare を未作成とする記述が残る。今回の対象外のため変えていない。統合の後に wikilink へ直す。
- 型の気づき 1: specdojo:otp-rulebook の本文要件の表（監視/アラート、問合せ窓口/一次対応）。決まった周期で人が行う点検の手順と、問合せ記録の書き方を置く章が決まっていない。自動の通知が無い運用ではここが監視の中心になるが、今回は監視/アラートと問合せ窓口/一次対応の章に表を足した。直し方の案: 2 つの章の受入条件に「人が行う点検の順と記録の書き方（自動の通知が無い場合）」を任意で足す。
- 型の気づき 2: specdojo:otp-rulebook と specdojo:otp-template の初期増員体制の章。集中支援の開始・交代・終了の引継ぎ（渡す人、受ける人、渡すもの、受けた確認）を書く場所が無く、体制と引継ぎを求める `done_criteria` に型だけでは届かない。直し方の案: この章に引継ぎの表を任意の要素として足す。
- 型の気づき 3: specdojo:otp-rulebook と specdojo:otp-template の移行完了後のクローズ条件の章。完了条件・判断者・最終報告物だけを求め、終了までの手順（集計、照合、引渡し、判定、周知）が無い。直し方の案: 順・担う役割・時期・残す記録の表を任意で足す。
- 型の気づき 4: specdojo:otp-rulebook の位置づけ。otp の分冊が 1 つだけでハイパーケア全体を扱う場合、otp-index と対象が重なり、差分だけでは章が薄くなる。直し方の案: 分冊が 1 つの場合は otp-index に方針、分冊に当番・記録・手順を置くという分担の例を足す。
- 適用外の検証: `npm run validate:history-links`（履歴蓄積ファイル（個票、plan、result）を変更していない）

## 4. 進め方と型の適用

`otp-rulebook` の 11 章の順と必須の表に従い、`otp-template` を骨組みに、`otp-sample` を粒度の参考にした。事実は `otp-index`、`mip-index`、`cop-index`、`mtp-index`、`imp-operations`、`cdfd-jibungoto-planet`、PJR-2BA6、登録簿運用ガイド、exec運用ガイドから取った。対象成果物に人が書いた文脈（`_CONTEXT_`）と個票の入力はなく、調査・選定の委任もないため、外部の調査は行っていない。根拠となる決定がない値は `PM` の提案として区別した。未決事項と型の気づきは申し送りに記載した。
