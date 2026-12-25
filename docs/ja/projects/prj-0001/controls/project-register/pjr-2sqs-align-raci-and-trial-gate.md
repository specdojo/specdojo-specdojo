---
specdojo:
  id: prj-0001:pjr-2sqs-align-raci-and-trial-gate
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-25T11:24:20Z"
  due_on: "2027-01-05"
  derived_from:
    - PJR-GVMG
  commit_type: docs
  commit_scope: project
---

# PJR-2SQS 担当と決裁者を RACI に合わせ、代表試行と受入条件の循環をなくす

## 1. 概要

組織定義・憲章の決裁者が RACI と食い違い、代表試行の合格と AC-01 が互いを条件にしているのを直す

## 2. 入力

- indie が 2026-12-25 の対話で、選択肢の表のお勧めの案を採ると決めた（「全ておすすめで進めてください。」）
- PJR-GVMG Q-08 は案 (a) RACI に合わせる。Q-09 は案 (b) 循環だけを直し、あいまいな語の判定は代表課題が決まるまで未決とする
- 根拠は PJR-GVMG の判定の表の pm-organization F006〜F008、prj-charter F003、prj-success-criteria-and-acceptance-criteria F011・F012

## 3. 完了条件

- 責任の割り当ては `pm-raci` を正とし、`pm-organization` の「最終判断」「実行・確認」と、`prj-charter` の「権限委譲」の決裁者・実行責任者を RACI に合わせる。`pm-raci` の割り当ては変えない。
- 憲章で PO の承認が必要とした事項（目的・主要スコープの変更、公開の範囲・可否・日・ライセンス方針）は変えない。RACI に対応する行が無い項目は、変えずに対応結果に挙げる。
- 代表試行の合格を SC-01〜SC-03 の合格と定め、`prj-success-criteria-and-acceptance-criteria` の AC-01 と `pm-quality-management-plan` の代表試行のゲートが互いを条件にする循環をなくす。初期公開の GO の条件（SC-01〜SC-03 と AC-01〜AC-04 のすべて）は変えない。
- 「重大な不一致」「判断と作業が共有」「有効回答」の判定の決まりは、代表課題が決まるまで未決とし、`_UNDECIDED_` で論点・決める人・期限・決まるまでの扱いを書く。判定の中身は仮にも書かない。
- 4 文書を読み比べ、直した後に決裁者と合格条件の食い違いが残っていないことを、対応結果の表で示す。
- 文書の `status` は変えない。意味を変える直しは、入力に書いた indie の承認の範囲だけにする。変えた範囲の整形・lint・`catalog validate` が通る。
- 全件のテストと `docs:build` は executor が流さない。全件のテストは親の検証で、`docs:build` は統合の後にオーケストレーターが確かめる。
- `CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」に区分と文案を書く（無ければ「なし」）。保護された設定は変えず、要るときは案を対応結果と報告の `handoff` に書く。
- 決めた内容に無い事実や方針を新しく足さない。足さないと書けない所は、選択肢とお勧めを対応結果の「判断が要るもの」に書く。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------- | ---- | ---- | ---- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | open | -    |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | open | -    |
| 3   | 検証し、対応結果にまとめる                   | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-gvmg-tza8-triage-docs]] の Q-08・Q-09
