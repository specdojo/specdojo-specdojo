---
specdojo:
  id: prj-0001:xer-t-full-docs-bac-routine-075-20270101t060712z-e2528343
  type: exec-result
  task_id: T-FULL-DOCS-bac-routine-075
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-bac-routine-075/20270101T060712Z-e2528343/plan.md
  started_at: "2027-01-01T06:07:28.948Z"
  completed_at: "2027-01-01T06:18:16.734Z"
  agent: sonnet-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/050-business-acceptance-criteria/bac-routine.md
---

# Edit Result

## 1. 実施内容

- 対象文書 `bac-routine.md` の採点指摘のうち、F001〜F006、F008、F009 を直した。
- F007（本文の大きさが上限を超える）は未解消である。F010 の `_ASSUMPTION_` と、`_TODO_` の印は plan に従い残した。
- C-27 は現行の実装では合格しない。C-28 は人の確認の手順だけを受け入れる条件とし、定時の起動は欠落・不正な実行状態でも要求し得ることを記載した。
- 親 runner の検査は、適用されたものがすべて passed だった。

## 2. 変更ファイル

- `cli:docs/ja/product/050-business-acceptance-criteria/bac-routine.md`: C-22 に remote の同期ブランチへ届かない場合を追加し、探索上限超過のケース C-32 を BAC-01 に追加した。C-27 の期待結果と観測先に朝報告を追加し、現行の見張りが定期実行の試行中を対象にしないことを記載した。C-28 は人の確認の手順と明示し、実装との差を「実装と設計の対応」とメモの表に記した。「実装と設計の対応」は自動処理で満たせない条件の一覧にまとめ、受入への影響はメモの表へ寄せた。承認の進み具合の記述を削り、C-18 の前提に `on_failure: continue` か `action` 配列を指定した。実装の充足が全件未確認であることを、担当と時点を付けてメモの表へ移した。

## 3. 申し送り

- F007（本文の大きさが sample の 1.5 倍超）は未解消。F001〜F004 への対応で本文は少し増えた。シナリオが 8 つあり、受入条件を削らずに 1.5 倍以下へ縮めることはできないと判断した。
- 判断が要る指摘: F010 の ASSUMPTION（PM・OPS・QE の確認分担）は PO が本書を承認するときに決める。TODO（未試行・実装の充足が未確認）は受入テスト設計後の試行まで残る。
- C-27 は現行の実装では合格しない。定期実行の試行中を見張り（watch-scan）の対象へ加えるかを PM と ARC が決める（登録簿は未起票）。
- C-28 は定時の起動が欠落・不正な実行状態でも要求し得る。自動停止が必要かは PM が判断する（PJR-5G05 の方針では自動化は別の登録項目で扱う。未起票）。
- 型の気づき: specdojo:bac-sample（大きさの指標）。シナリオ 3 件の sample との文字数比で上限を判定するため、シナリオが多い BAC は重複がなくても超える。直し方の案: BAC はシナリオ 1 件あたりの文字数で比べるか、シナリオ数に応じて上限を補正する。
- 適用外の検証: `npm run validate:history-links`（履歴蓄積ファイルを変更していない）
- 適用外の検証: `npx specdojo catalog validate`（docs/ja/projects/ 配下の成果物を変更していない）

## 4. 進め方と型の適用

指摘は plan の方針に従い、必要な箇所を直した。executor evidence では、F003 は `src/exec/watch-scan.ts` と `exec-watch-guide`、F004 は `src/routine/routine.ts`、`definition.ts`、STSD の決定 M-03 で確認している。F003 と F004 で分かった実装との差は、受入条件の記述と「実装と設計の対応」・メモの表に反映した。F005 は重複をまとめ、F006 は承認の進み具合の記述を削除した。F007 は、F001〜F004 への対応で本文が少し増えたうえ、8 つのシナリオの受入条件を削らずに sample の 1.5 倍以下へ縮めることはできないと executor が判断したため、未解消とした。次のアクションは、型の気づきとして挙げた大きさの指標の見直し案（シナリオ 1 件あたりの文字数で比べるか、シナリオ数で上限を補正する）の検討である。F010 の `_ASSUMPTION_` は PO が本書を承認するときに決める。`_TODO_` は受入テスト設計後の試行まで残る。rulebook・recipe・sample の読み込みと使い分けは、executor evidence に記録がない。
