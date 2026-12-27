---
specdojo:
  id: prj-0001:pjr-c1gb-renumber-partial-write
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
  registered_at: "2026-12-27T11:09:52Z"
  due_on: "2027-01-05"
  derived_from:
    - PJR-Y2X4
  commit_type: fix
  commit_scope: register
---

# PJR-C1GB 再採番が途中で失敗しても、部分的に適用された状態を残さない

## 1. 概要

登録簿の再採番（`specdojo register renumber`）が、書き込みの途中で失敗すると、部分的に適用されたまま残る。古い ID と新しい ID の個票が両方残り、イベントと参照は古い ID のままになる。原因を除いてやり直しても、`Target ID already exists` で断られ、新しい個票を手で消すまで再開できない。

PJR-Q11G の調べで再現した。`cli:src/register/renumber.ts` が、計画した書き込みを 1 件ずつ順に適用し、失敗しても戻さないことによる。再現の手順は PJR-Q11G の「受入条件と実際の動きの違い」にある。PJR-Y2X4 から引き継ぐ。

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

## 3. 完了条件

- 再採番の書き込みが途中で失敗したとき、個票・イベント・参照を始める前の状態に戻す。戻せないものがあれば、残ったファイルと直し方を示して止まる。
- 失敗の原因を除いた後、同じコマンドのやり直しが成功する。
- `register update --topic` の改名（`retopicPjrItem`）も同じ書き方なので、部分的に残るかを確かめる。残るなら、同じ仕組みで直す。
- `chmod` で書き込みを失敗させて途中の失敗を再現するテストを足す。root で動く環境で成り立たないなら、書き込みの関数を差し替えて再現する。
- 成功したときの結果と `--dry-run` の表示は変えない。
- `cli:docs/ja/product/040-system-design/sysd-critical-flows.md` の `CF-U04` は、`AC-03`・`V-03` を未充足とした記述を実際の動きに合わせる。証跡の追跡先の PJR-Y2X4 は閉じたため、`CF-U02`〜`CF-U04` の追跡先の書き方も見直す。確定済みの文書なので、変えた箇所と理由を対応結果に書く。
- 保護された設定と `CHANGELOG.md` は変えない。対応結果に「CHANGELOG に書く事項」の小節を作り、文案を書く。
- 変えた範囲のテストと型検査を流す。全件のテストと lint は親の検証で確かめる。

## 4. 作業内容

| No  | 作業                                                 | 担当 | 状態 | メモ |
| --- | ---------------------------------------------------- | ---- | ---- | ---- |
| 1   | 途中の失敗を再現するテストを書き、元へ戻す動きを足す | DEV  | open | -    |
| 2   | 重要フローの記述と追跡先を合わせる                   | ARC  | open | -    |
| 3   | 検証し、対応結果にまとめる                           | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
