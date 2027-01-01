---
specdojo:
  id: prj-0001:xer-t-full-docs-mtp-index-020-20270101t074746z-ae327b68
  type: exec-result
  task_id: T-FULL-DOCS-mtp-index-020
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-mtp-index-020/20270101T074746Z-ae327b68/plan.md
  started_at: "2027-01-01T07:48:05.287Z"
  completed_at: "2027-01-01T08:20:52.173Z"
  agent: opus-executor
  execution: agent
  approach: draft
  targets:
    - prj-0001:mtp-index
---

# Edit Result

## 1. 実施内容

- 移行テスト計画（`prj-0001:mtp-index`）の下書きを、9章構成で作成した。
- executor は再開後に rulebook・sample・`mip-index`・影響調査・成功基準と照らし直し、追加の編集は不要と判断した。
- 再開後の `catalog validate`（project は `prj-0001`）は、エラー0件で合格した。WARN は未作成の後続文書と廃止済み文書への参照だけで、`mtp-index` への指摘はない。前回の失敗は、修正の commit `39802cc22` がブランチに入って解消した。
- 対象ファイルの prettier 検査と、runner が実行した検査のうち適用対象のものは、すべて合格した。
- 下書き中の提案値と未決事項は、`PO` などによる確認・決定が必要である。

## 2. 変更ファイル

- `docs/ja/projects/prj-0001/060-migration-planning/mtp-index.md`: 移行テスト計画（リハーサル計画）の下書き（9章）を新規に作成した。リハーサルの回と日程、GO/NO-GO の判断期限、条件付き GO を認める項目と NO-GO とする項目を、提案として含む。成果物カタログと Schedule は合否に使わない参考の試しとし、登録簿の検証を合否の対象とした。

## 3. 申し送り

- 進め方と型の適用: 構造は `specdojo:mtp-rulebook` の9章、組み立ては recipe、雛形は template に従い、sample は粒度の参考だけに使った。調査・選定を任せる `_CONTEXT_` はなく、外部調査はしていない。本文へ反映して消した指示もない。根拠は `mip-index`、`imp-business`、`imp-data`、`imp-operations`、`cdfd-jibungoto-planet`、成功基準と受入条件、PJR-1F46、PJR-2BA6、`pm-roles`。`based_on` は推移閉包の範囲で `mip-index` と `imp-business` とし、ほかは本文で参照した。
- 提案（`PO` の確認が必要）: 第1回は T の前の開催日（`mip-index` の予告とリハーサルの日）、第2回は T の7日前（`imp-operations` の開催前の点検の時期に合わせた）、追加は1回まで・T の4日前まで、GO/NO-GO の判断は T の3日前まで。実際の移し替えと GO1 の判断に残る日数から逆算した値で、外部の根拠はない。
- 提案（`PO` の確認が必要）: 条件付き GO を認める項目は「構造と復元」「決定の進め方」「止まった実行」だけとした。移し替え・個人情報・当日の運用・停止許容時間・作業時間・重大障害の不合格は NO-GO とする。
- 未決（`PO` が決める）: 作業時間の上限（第2回の前までに承認する案）、管理用リポジトリの持ち方（PJR-2BA6、初期設定の前）、`OPS` を受け持つ人と代わりの人（第1回の前）。
- 整合の確認（次の行動）: 作業時間の上限の期限は、`mip-index` と成功基準では試行の開始前である。本書は第1回の実測を見て第2回の前に承認する案なので、リハーサルが代表試行に含まれないことを `PO`・`PM` が確かめる。含まれる場合は第1回の前に決める。
- 整合の確認（次の行動）: カタログの overview は成果物カタログ・Schedule・登録簿が実運用に耐えるかの検証を求めるが、`mip-index` はカタログからの計画の展開を必須とせず、`imp-data` は成果物カタログと Schedule の初期導入を見送る。本書は登録簿の検証を合否の対象とし、カタログと Schedule は合否に使わない参考の試しとした。`BA`・`PO` がこの扱いでよいかを確かめ、よければ overview の文言を合わせる。
- 後続: `dmd-index`・`dmd-slack-records` の作成後に許容差と対応づけの手順、`cop-index`・`cop-specdojo-operations` の作成後に業務シナリオ2・4、`otp-index`・`otp-hypercare` の作成後に業務シナリオ1・5 を、本書と突き合わせる。
- 型の気づき1: `specdojo:mtp-rulebook` の「位置づけ」と「本文要件」は、許容差を `dmd-*` の値と一致させるよう求める。しかしカタログの `mtp-index` の `depends_on` は `mip-index` だけで、`dmd-index` が未作成のまま着手できるため、許容差の正本がない状態で書くことになった。直し方の案: `dct-migration-planning-template` の `mtp-index` の `depends_on` に `dmd-index` を足すか、rulebook に dmd が未作成のときの仮の基準（`mip-index` の成功条件）を書く。
- 型の気づき2: `specdojo:mtp-rulebook` の「本文要件」にある「検証観点」と「合否基準」の行は、件数照合と停止許容時間を求める。進め方（業務の運営）の移行では、記録の分割・統合で単純な件数が一致せず、停止許容時間も活動の継続として読み替えた。直し方の案: 対応表による欠落・重複の照合と、代替手順での活動の継続を、読み替えの例として1行足す。
- 適用外の検証: `npm run validate:history-links`（履歴蓄積ファイル（pjr 個票・plan・result）を executor は変更していない。）

## 4. 進め方と型の適用

構造は `specdojo:mtp-rulebook` の9章、組み立ては recipe、雛形は template に従い、sample は粒度の参考だけに使った。調査・選定を任せる `_CONTEXT_` はなく、外部調査はしていない。本文へ反映して消した指示もない。 根拠は `mip-index`、`imp-business`、`imp-data`、`imp-operations`、`cdfd-jibungoto-planet`、成功基準と受入条件、PJR-1F46、PJR-2BA6、`pm-roles` である。`based_on` は推移閉包の範囲で `mip-index` と `imp-business` とし、ほかは本文で参照した。 提案値（`PO` の確認が必要。外部の根拠はない）: 第1回は T の前の開催日（`mip-index` の予告とリハーサルの日）、第2回は T の7日前（`imp-operations` の開催前の点検の時期に合わせた）、追加は1回までで T の4日前まで、GO/NO-GO の判断は T の3日前までとした。実際の移し替えと GO1 の判断に残る日数から逆算した値である。条件付き GO を認めるのは「構造と復元」「決定の進め方」「止まった実行」だけとし、移し替え・個人情報・当日の運用・停止許容時間・作業時間・重大障害の不合格は NO-GO とした。 未決事項（`PO` が決める）: 作業時間の上限（第2回の前までに承認する案）、管理用リポジトリの持ち方（PJR-2BA6、初期設定の前）、`OPS` を受け持つ人と代わりの人（第1回の前）。作業時間の上限の期限と、カタログの overview の扱いには整合の確認が残っており、内容は申し送りに記載する。
