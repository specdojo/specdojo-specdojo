---
specdojo:
  id: prj-0001:xer-t-full-docs-67tc-20270101t040745z-ce90d903
  type: exec-result
  task_id: T-FULL-DOCS-67TC
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-67TC/20270101T040745Z-ce90d903/plan.md
  started_at: "2027-01-01T04:07:58.726Z"
  completed_at: "2027-01-01T04:13:01.833Z"
  agent: opus-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/060-non-functional-requirements/nfr-integrity.md
---

# Edit Result

## 1. 実施内容

- `cli:docs/ja/product/060-non-functional-requirements/nfr-integrity.md` の採点指摘を直した。F003・F005・F006 は解消した。
- 残る指摘は次のとおり。F002 は `sac-integrity` 側の修正が必要で、F007 は `PO` の承認待ちである。F001 は個票の起票待ちである。F004 は重複を削ったが、加筆により minor の上限 1.5 倍を少し超えたままである。
- `nfr-int-008` の試験の置き場は、`cbt-contracts` の現状に合わせてリリースの個票に直した。
- runner の検査（`lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`validate:schema`）は通った。他の検査は変更の種類により非適用だった。

## 2. 変更ファイル

- `cli:docs/ja/product/060-non-functional-requirements/nfr-integrity.md`: 次の指摘を直した。F003（event の追記の規則の重複）と、F005・F006（`nfr-int-007` の監査証跡の検証方法。照合方法が決まるまで未確認とし、合格に数えない扱いを含む）である。F004 に関して重複（復旧中の説明、満たせない見込みの予告、event の追記の規則）を削った。`nfr-int-008` の試験の置き場を仮の `records/manual-tests/` からリリースの個票へ直し、`_ASSUMPTION_` を外した。

## 3. 申し送り

- 型と指摘の扱いの補足: F001・F002・F007 は本タスクの範囲では解消していない。理由と次のアクションは引き継ぎ事項に示す。
- F002（本書の外）: `sac-integrity` の `SAC-INT-06` の期待結果と判定方法に、`nfr-int-006` の合否条件を反映する。案: 「戻せないファイルを示した付け替えは復旧中として別に数え、復旧中が 0 件になるまで判定を保留する」。
- F005・F006 の続き（判断が要る指摘）: タスクの状態の変更の全件を何から拾い、実行 event とどう照合するかは `QE` が決める。run の段の状態と result で分かるのは着手・停止・完了の欠落だけで、run を伴わない差し戻しなどは拾えない。本書では決まるまで `nfr-int-007` を未確認とし、合格に数えないとした。
- `sac-integrity` の「メモ / 将来課題」は、`SAC-INT-07` の当面の扱いを「拾った元を受入の記録に残す」だけとし、末尾で合格を妨げる不足に `SAC-INT-05` と `SAC-INT-08` だけを挙げている。本書に合わせ、`SAC-INT-07` も未確認として合格にしない扱いへ直す。
- F001: `nfr-int-007`（判断待ち、`QE`）、`nfr-int-008`（判断待ち、`ARC` が案を出し `PO` が決定）、`nfr-int-005`（整備課題、`DEV`）を追跡する個票が登録簿に見つからない。起票した後に、本書の「検知の不足」へ個票 ID の参照を足す。
- F007（判断が要る指摘）: 基準値 0 件（0%）の `_ASSUMPTION_` は `PO` の承認まで残す。監査証跡のプロジェクト終了後の保持期間の `_UNDECIDED_` も `PO` の判断待ちである。
- F004: 重複（復旧中の説明、満たせない見込みの予告、event の追記の規則）を削ったが、F005・F006 の加筆により手元の概算で約 6,600 字（sample の約 1.54 倍）となり、minor の上限 1.5 倍を少し超える。残りは判断に要る条件・例外・暫定の扱いのため削っていない。
- 本書の外: `nfr-index` が `nfr-integrity` を「未作成」とし、`cbt-contracts` の「対象外と担保先」も機密性・安全性のほかの 7 分冊を未作成としている。今の状態に合わせて直し、`cbt-contracts` には `nfr-int-001`〜`nfr-int-008` の行を足す。
- 確認依頼（`QE`）: `nfr-int-008` の試験の置き場を、仮の `records/manual-tests/` からリリースの個票へ直し、`_ASSUMPTION_` を外した。根拠は `cbt-contracts` の品質の行、`cbt-test-code` の暫定の扱い、`sac-integrity` の受入の記録の置き場である。契約ごとのファイルへ分けると決まったら直す。
- 進め方と型の適用: rulebook の章構成と必須要素を保ち、recipe は基準と測定の一致の確認に、sample は形式の参照に限って使った。実装と正本は `src/exec/event-records.ts`、run の `pipeline-state.json` と `result.md`、`scp-STA-001`、`nfr-sec-015`、`sac-integrity`、`cbt-contracts`、`cbt-test-code` で確かめた。
- 型の気づき: なし
- 作業用の `tmp/edit-nfr-int.mjs` は `rm` が許可されず残った。`.gitignore` の対象で、commit には入らない。
- 適用外の検証: `npm run validate:history-links`（変更は `cli` の成果物 1 ファイルだけで、個票・plan・result を変えていない）
- 適用外の検証: `specdojo catalog validate`（変更はプロダクトリポジトリの成果物だけで、`docs/ja/projects/` に及ばない）

## 4. 進め方と型の適用

rulebook の章構成と必須要素を保った。recipe は基準と測定の一致の確認に使い、sample は形式の参照に限った。実装と正本は `src/exec/event-records.ts`、run の `pipeline-state.json` と `result.md`、`scp-STA-001`、`nfr-sec-015`、`sac-integrity`、`cbt-contracts`、`cbt-test-code` で確かめた。 指摘の扱いは次のとおり。F003・F005・F006 は解消した。F002 は本書の外（`sac-integrity`）の修正が必要である。F001 は追跡する個票が登録簿に見つからず、起票待ちである。F007 は `PO` の承認まで `_ASSUMPTION_` を残す。F004 は重複を削ったが、手元の概算で約 6,600 字（sample の約 1.54 倍）となった。残りは判断に要る条件・例外・暫定の扱いのため削っていない。 型の気づき: なし
