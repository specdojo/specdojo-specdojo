---
specdojo:
  id: prj-0001:pjr-s00j-fable-recheck-business-flow-1
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: QE
  registered_at: "2027-01-01T13:28:23Z"
  derived_from:
    - PJR-2F91
  depends_on:
    - PJR-SR6Q
  read_only: true
---

# PJR-S00J 業務の流れの 12 文書の直した所を、Fable で見直す

## 1. 概要

PJR-5MJ5 の指摘の直し（PJR-41G1）と 7 つの決定の反映（PJR-SR6Q）の後の 12 文書を見直し、合格かどうかを決める

## 2. 入力

- 対象は PJR-5MJ5 と同じ 12 文書。前回の指摘と判定は PJR-5MJ5、直した内容は PJR-41G1、決定は PJR-AE64、反映は PJR-SR6Q の対応結果にある
- 直した差分は、specdojo-cli の commit e75f45f6 と今の HEAD の間で、対象の文書だけを比べると分かる。見るのは直した所と、そこから影響を受ける記述に限り、全文の読み直しはしない
- PJR-9KDZ（足りない定義の表示）は実装中で、文書は実装後の動きを書いている。このことは指摘にしない

## 3. 完了条件

- 前回の指摘 F-01〜F-14 の 1 件ごとに、直ったか・残ったかが、根拠とともに対応結果に書いてある。
- 直したことで新しくできた食い違いがあれば、前回と同じ形の表で示してある。無ければ無いと書いてある。
- 12 文書のそれぞれに「合格」「直せば合格」「確定できない」の判定と理由がある。「合格」は、このまま `ready` にしてよいという意味とする。
- 残る未決の印が、`ready` にした後に困るかどうかが、文書ごとに書いてある。
- `ready` にする人が知っておくとよい注意点が、3 つ以内で書いてある。
- 対象の文書と、その `status` は変えていない。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ |
| --- | -------------------------------------- | ---- | ---- | ---- |
| 1   | 差分と影響を受ける記述を読み、判定する | QE   | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
