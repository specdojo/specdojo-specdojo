---
specdojo:
  id: prj-0001:xer-t-full-docs-h2nx-20270101t014341z-7582cebf
  type: exec-result
  task_id: T-FULL-DOCS-H2NX
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-H2NX/20270101T014341Z-7582cebf/plan.md
  started_at: "2027-01-01T01:43:54.983Z"
  completed_at: "2027-01-01T01:50:35.327Z"
  agent: opus-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/060-non-functional-requirements/nfr-integrity.md
---

# Edit Result

## 1. 実施内容

- `nfr-integrity.md` の採点指摘のうち F001〜F003・F005〜F007 を修正し、F004 は重複の削除で一部対応した。
- F008（基準値の `_ASSUMPTION_` などの未解決の目印）は `PO` の承認や判断が要るため、直さずに申し送った。
- executor が実行した対象ファイルの `prettier` と `markdownlint` の確認は成功した。runner の検査に失敗はなく、変更の種類に当たらないものは非適用だった。

## 2. 変更ファイル

- `cli:docs/ja/product/060-non-functional-requirements/nfr-integrity.md`: 照合範囲の繰り返し、`nfr-int-007` の分母 0 の扱いの重複、`nfr-int-008` の検知できる範囲の説明を削除・統合した。`nfr-int-006` は、戻せないファイルを示した付け替えを「復旧中」として判定を保留し、全ファイルが始める前の内容と一致するまで合格にしないと明記した。作成済みの `sac-integrity` の「未作成」表記はリンクに直した。

## 3. 申し送り

- 判断が要る指摘（F008）: 完全性の基準値（すべて 0 件・0%）は `PO` の承認前の提案のため、`_ASSUMPTION_` を残した。`PO` が承認したら目印を外す。`_UNDECIDED_`（プロジェクト終了後の監査証跡の保持期間、`nfr-int-008` の検知方式）、`_TODO_`（`nfr-int-005` の全件の集計手段）、`nfr-int-008` の試験の置き場の `_ASSUMPTION_` も、判断か整備が済むまで残る。
- 確認のお願い（F005〜F007）: `nfr-int-006` の部分適用件数の定義は変えず、戻せないファイルを示した付け替えを「復旧中」として判定を保留し、全ファイルが始める前の内容と一致するまで合格にしないと明記した。整合性境界の「すべて始める前の状態へ戻す」に合わせた解釈であり、`PO` が基準値とともに確かめる。
- 波及（本タスクでは未変更）: `sac-integrity` の `SAC-INT-06` は、戻せないファイルを示せば期待結果を満たす書き方のままである。復旧中は判定を保留し、復旧中 0 件で合格とする条件を期待結果と判定方法に足す。
- 起票の提案（F002）: 登録簿の一覧を検索した範囲では対応する個票が見つからなかった。(1) `nfr-int-008` の検知方式の決定（`ARC` が案、`PO` が決定）、(2) `nfr-int-005` の参照切れを全文書で数える手段の整備（`DEV`）の 2 件を起票し、本文の「追跡する項目はまだない」を個票の ID への参照に置き換える。
- 確認のお願い（F001）: 上の 2 件を終える時点は、既存の判定のタイミングから逆算して「次のリリース前の判定まで」とした。具体的な期日は起票のときに `PM` が決める。
- F004: 重複を削ったが、F001・F002・F005〜F007 の加筆があるため、大きさの指標が sample の 1.5 倍を下回ったかは再採点で確かめる。残りは要件・例外・暫定の扱いで、判断に要るため削らなかった。
- 波及（本タスクでは未変更）: `nfr-index` の分冊一覧と `nfr-reliability` の本文は `nfr-integrity` を「未作成」としている。作成済みの表記とリンクに直す。
- 型の気づき: なし

## 4. 進め方と型の適用

指摘は、関連する実装と文書に照らしてから直した。F004 は重複の削除にとどめ、残りの要件・例外・暫定の扱いは判断に要るため削らなかった。削除・統合の対象は、照合範囲の繰り返し（正本は「完全性要件一覧」の冒頭）、`nfr-int-007` の分母 0 の扱いの重複（正本は備考）、`nfr-int-008` の検知できる範囲の説明（不足の判断に不要）である。宣言外の参照として、`cli:src/register/file-changes.ts`、`sac-integrity`、`sysd-cross-cutting-policy`、`cbt-*` と `nfr-*` の該当箇所、登録簿の一覧を、指摘の照合のために読み取りだけで確かめた。型の気づき: なし。
