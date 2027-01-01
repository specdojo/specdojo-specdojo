---
specdojo:
  id: prj-0001:xer-t-full-docs-efh2-20270101t050656z-b675e146
  type: exec-result
  task_id: T-FULL-DOCS-EFH2
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-EFH2/20270101T050656Z-b675e146/plan.md
  started_at: "2027-01-01T05:07:13.441Z"
  completed_at: "2027-01-01T07:44:16.729Z"
  agent: sonnet-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/050-business-acceptance-criteria/bac-reporting.md
---

# Edit Result

## 1. 実施内容

- 業務受入条件（報告）`bac-reporting` の指摘 F001〜F004、F007、F008 を解消した。
- F005 は一部対応とした。必須のシナリオや判定方法は削っていない。
- F006 は判断が要る指摘として残した。誤った指摘はなかった。
- `_UNDECIDED_` の印は残した。
- 再開後に `bps-reporting` の 3 文書、`cdsd-sharing`、成功基準と受入条件に照らし直し、食い違いがないことを確かめた。この再開では追加の編集をしていない。

## 2. 変更ファイル

- `cli:docs/ja/product/050-business-acceptance-criteria/bac-reporting.md`: 古い評価しかない場合のケース C-22 と、確定保留のケース C-23 およびその判定方法を追加した。判断時点の意味と、週次報告の判断時点を明記した。「判断時点」は目標の時点とし、会議の論点以外は未決でも試行と判定を進める書き方に揃えた。受入対象の行は利用場面の行へ統合し、BAC-06 と 2.7 の前書きの言い直しを削った。進捗報告・議事録の公開範囲の追跡先は `cdsd-sharing` の「確認事項と変更影響」に直し、次の行の「同上」は明示のリンクにした。

## 3. 申し送り

- 判断が要る指摘 F006: BAC-06 の手順は仮の条件のまま。`BA` と `PM` が会議の確認者、記録の置き場、業務プロセス仕様への反映の要否を決めてから条件を確定する。
- F001 で足した判断時点「受入の試行前」は grade の例示に合わせた案。`PM` が確認する。
- F008 は、表の「判断時点」を目標の時点とし、会議の論点以外は未決でも試行と判定を進める書き方に揃えた。従来の「ほかの論点は当面の扱いで判定を進める」に合わせたもので、期限を過ぎたら止める運用にする場合は `PM` が判断する。
- F005 は一部対応。ケースと判定方法を追加したため、大きさの指標（sample の 1.5 倍超）は残る見込み。必須のシナリオや判定方法は削っていない。
- PJR-3TMC の個票と `bps-reporting-monitoring-detection`・`bps-reporting-consistency-delegation` は、`rtn-weekly-report` を無効とする記述のまま。定義は削除済みなので、別のタスクで更新する。
- 型の気づき: 文書 ID `specdojo:bac-sample`、大きさの指標の基準。sample は 3 シナリオのため、6 シナリオと例外ケースを持つ BAC は必須の内容だけでも上限を超えやすい。直し方の案: 大きさの指標をシナリオ当たりで比べるか、複数シナリオの sample を追加する。
- 適用外の検証: `npm run validate:history-links`（executor の変更は cli の product 文書 1 件だけで、対象の履歴ファイルを含まない）
- 適用外の検証: `npm run validate:catalog`（成果物の変更は cli の product 文書だけで、docs/ja/projects/ 配下に及ばない）

## 4. 進め方と型の適用

fully-guided として、`bac` の rulebook と recipe を基準に既存の対象成果物を磨き込み、sample は形式の参照だけに使った。指摘は `bps-reporting` の 3 文書、`cdsd-sharing`、成功基準と受入条件、`job-weekly-report`、PJR-3TMC と照合し、`rtn-weekly-report` の定義がないことも確かめた。C-22 の根拠は `bps-reporting-monitoring-detection` の鮮度不一致、C-23 の根拠は `bps-reporting-consistency-delegation` の確定保留の記録と `E-02` である。削除・縮約は、受入対象の行の利用場面の行への統合と、BAC-06 および 2.7 の前書きの言い直しに限った。F005 は、必須のシナリオや判定方法を削らないため一部対応とした。ケースと判定方法を追加したので、大きさの指標（sample の 1.5 倍超）は残る見込みである。F006 は、会議の確認者、記録の置き場、業務プロセス仕様への反映の要否が未決のため、条件を確定していない。次のアクションは `BA` と `PM` がこれらを決めることである。
