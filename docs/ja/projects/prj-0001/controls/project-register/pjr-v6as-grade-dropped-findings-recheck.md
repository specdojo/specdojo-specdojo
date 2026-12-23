---
specdojo:
  id: prj-0001:pjr-v6as-grade-dropped-findings-recheck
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
  registered_at: "2026-12-23T12:21:18Z"
  due_on: "2026-12-31"
---

# PJR-V6AS grade で、根拠が消えて指摘が全部外れた観点を、満点にせず要再確認として残す

## 1. 概要

前回と同じ指摘の引用が本文に見つからずに全部外れると、その観点の level が元の値に関係なく 4 になる。引用元が消えたことと問題が直ったことは同じではないため、要再確認として残し、前回の指摘を見せない採点を促す

## 2. 入力

- 0.19.2 の外部のレビュー（ChatGPT、2026-12-23）の指摘。オーケストレーターがコードと照らして当たっていると確かめ、indie が起票を承認した
- 該当は cli の src/grade/previous-findings.ts の levelAfterDrop。残った指摘が無いと 4 を返す。level 3 以下には指摘が要るという契約に合わせるためである

## 3. 完了条件

- 根拠の引用が本文に見つからず、ある観点の指摘がすべて外れたとき、その観点を「要再確認」として grade の結果に残す。外す前の level・severity と、外した理由（引用なし・引用が本文にない）も残し、後から確かめられる。
- 要再確認の観点がある採点は、点数や判定が上がっても「直って良くなった」とは扱わない。判定・点数の中でどう扱うか（level を元のまま保つ、上限を付ける、点数から除くなど）は executor が決め、比べた案と理由を対応結果に書く。外した指摘の本文は、今までどおり採点の指摘には数えない。
- 採点の表示と一覧で、要再確認の観点と、`--without-previous-findings` で採点し直すコマンドが分かる。前回の指摘を見せない採点が通れば、要再確認は消える。
- 指摘の一部だけが外れたとき、新しい指摘、`--without-previous-findings` を付けた採点の動きは変えない。前の版で作った grade の結果もそのまま読める。schema に欄を足すときは任意の欄にする。
- 実際の採点の記録（`docs/ja/projects/prj-0001/execution/` の grade の結果）で、すべて外れて level が 4 になった観点の件数を数え、対応結果に書く。
- テストで、すべて外れた場合（元の level が 1〜3、引用なしと引用が本文にない場合）・一部だけ外れた場合・要再確認の後に採点し直した場合・古い結果を読む場合を確かめる。
- `cli:docs/ja/specdojo/references/command-reference-grade.md` の説明を合わせる。
- 整形・lint・関係する単体テストを流す。全件のテストは親の検証で確かめるので、流せないことだけを理由に incomplete にしない。全件のテストは報告の validations に載せない。
- `CHANGELOG.md` と保護された設定は変えず、対応結果に「CHANGELOG に書く事項」を書く。

## 4. 作業内容

| No  | 作業                                           | 担当 | 状態 | メモ |
| --- | ---------------------------------------------- | ---- | ---- | ---- |
| 1   | 採点の記録で件数を数え、扱いの案を比べて決める | DEV  | open | -    |
| 2   | 結果・表示・判定を直す                         | DEV  | open | -    |
| 3   | テストと説明を合わせる                         | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
