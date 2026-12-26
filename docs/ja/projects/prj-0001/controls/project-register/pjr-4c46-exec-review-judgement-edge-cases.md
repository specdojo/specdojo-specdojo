---
specdojo:
  id: prj-0001:pjr-4c46-exec-review-judgement-edge-cases
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-26T15:24:27Z"
  due_on: "2026-12-28"
  derived_from:
    - PJR-CMAN
---

# PJR-4C46 review の判定と統合済みの判定の、当てはまりすぎる 3 か所を直す

## 1. 概要

schedule に無い review の incomplete、確定判断の前方一致、fast-forward した統合先での統合済みの誤判定を直す。

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

## 3. 完了条件

- schedule に無い review の plan を `exec run --plan` で流し、verdict が `incomplete` のとき、後ろに人の確定が無いことを理由に blocked にしない。schedule にあるタスクの扱いは変えない。schedule が読めないときは今までどおり止める。選んだ判断の理由をコードに書いてある。
- 確定用の result の確定判断は、雛形の語（承認・差し戻し、approve・send back とその活用）だけを読み取る。「差し戻し不要、承認」のように後ろへ打ち消しや別の判断が続く文を差し戻しと読まない。「差戻し」の表記も差し戻しと読む。読めない語のときの扱いは今までの流れのままにし、案内を示す。
- `productWasIntegrated` は、exec ブランチで作った commit が統合先に入ったときだけ統合済みと判定する。作成時の統合先の先端だけが first-parent から外れた場合（統合先を取り込んだ別ブランチの fast-forward）に統合済みとしない。一時のリポジトリで再現するテストがある。PJR-AC7B の直した動きは保つ。
- 変更履歴のファイル（この項目で明示した場合を除く）・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                 | 担当 | 状態 | メモ |
| --- | ------------------------------------ | ---- | ---- | ---- |
| 1   | 指摘の場所を読み、今の動きを確かめる | DEV  | open |      |
| 2   | 直してテストを足す                   | DEV  | open |      |
| 3   | 検証し、対応結果にまとめる           | DEV  | open |      |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
