---
specdojo:
  id: prj-0001:pjr-9qks-weekly-report-decisions-apply
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-25T22:03:50Z"
  due_on: "2027-01-05"
  block_reason: "executor reported incomplete: 週報の 3 つの決定と、記録が読めないときの扱いを設計 3 件に反映し、Job の定義の差分案・`grade-stale` の確認結果・ファイル名をそろえる案を個票に書いた。確認用に置いた仮の週報を executor の権限では消せず、作業ツリーに残っているため incomplete とする。"
  derived_from:
    - PJR-MY8Z
  commit_type: docs
  commit_scope: product
---

# PJR-9QKS 週次進捗報告の決定を、設計と Job の定義に反映する

## 1. 概要

統合前の review と agent の指名、誤りの手での訂正、登録簿の変化は件数と主な項目、記録が読めないときの失敗の扱いを、設計と Job に反映する

## 2. 入力

- indie の決定（2026-12-26）: 週報の Job に統合前の review と agent の指名を足す（PJR-3W9E）。作り直しの機能は作らず、訂正の理由を書いて同じファイルを直す（PJR-68Y6）。登録簿の状態変化は件数と主な項目だけにし、今の 5 章に収める（PJR-K0QZ）
- PJR-733J の結果: 記録が読めずに止まっても、agent が正常終了すると `noop` になり、同じ週を作り直せない。Job の `task` の直し方の案がその個票にある
- 週報のファイル名の形が、カタログと rulebook で違う（PJR-MY8Z の申し送り）
- 主な項目の選び方の案: 優先度が high のものと、判断を待つもの

## 3. 完了条件

- 週次進捗報告の帳票仕様が 3 つの決定に合い、「メモ / 将来課題」の解けた行が消えるか、残る作業だけになる。rulebook は変えない。
- Job の定義の差分の案（agent の指名、統合前の review、記録が読めないときに `incomplete` で終える指示、件数の置き場所）を、そのまま当てられる形で対応結果に書く。Job の定義は保護された設定なので変えない。
- 採点の結果が無い週報を、共通の review の手順が `grade-stale` で止めないかをコードと手順で確かめ、止まるなら Job の review の指示の案に含める。
- ファイル名の形の違いを確かめ、そろえる案とお勧めを書く。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 保護された設定の変更が要るときは、案を対応結果に書き、報告の `handoff` にも書く。
- 日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------- | ---- | ---- | ---- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | open | -    |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | open | -    |
| 3   | 検証し、対応結果にまとめる                   | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-my8z-decision-material-progress-and-acceptance]]
