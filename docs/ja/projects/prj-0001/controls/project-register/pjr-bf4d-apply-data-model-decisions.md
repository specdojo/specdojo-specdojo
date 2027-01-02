---
specdojo:
  id: prj-0001:pjr-bf4d-apply-data-model-decisions
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2027-01-02T04:14:19Z"
  derived_from:
    - PJR-69MN
---

# PJR-BF4D データモデルの決定と、review の止まる理由の順を文書に反映する

## 1. 概要

indie が決めた 9 点のうち、文書に関わるものをデータモデルの文書・br-review-verdict・review-guide に反映する

## 2. 入力

- 決定: PJR-69MN の 1・2・4・5・6
- 起票した論点: PJR-5XVR（派生情報と報告の識別）、PJR-0CJZ（図に無い操作）
- PJR-QK63 の F-04・F-05・F-09・F-10 と、PJR-4CHX の J-01・J-02 の反映が残っている
- br-review-verdict は `ready` の文書。決定に基づく直しなので変えてよい。status は変えない

## 3. 完了条件

- `stsd-deliverable` と `stsd-register-entry` が、個票の `status` を登録簿のコマンドが変えることを正規の動きとして書き、基準を `pjr-rulebook` の「個票 status の遷移基準」に置いている。再開しても戻さないことも書いてある。この点の未決の印は無い。
- 親に属する行の `key_fields` に親のキーが入り、概念クラス図の仮定の印が外れ、両者が合っている（`bdd-derived-view`・`bdd-exec-evidence`・`bdd-routine-definition`・`ccd-sharing`・`ccd-task-execution`）。同じ形のほかの辞書も確かめてある。
- `ccd-sharing`・`bdd-report-record`・`stsd-register-entry` の「起票する」とした論点に、PJR-5XVR・PJR-0CJZ の参照があり、`ready` にしても自分の記述に反しない。
- `br-review-verdict` と `review-guide`（日本語・英語）の、対象が変わったときの説明が、決めた順と `src/exec/review-completion.ts`・`br-execution-result-judgment` に合っている。英語版の `source_hash` がそろっている。
- 変えた文書と理由の表が対応結果にある。型・文書の `status`・schema・実装は変えていない。検査は親の検証で確かめる。

## 4. 作業内容

| No  | 作業                           | 担当 | 状態 | メモ |
| --- | ------------------------------ | ---- | ---- | ---- |
| 1   | 決定を反映する                 | DEV  | open | -    |
| 2   | 関わる文書の食い違いを確かめる | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
