---
specdojo:
  id: prj-0001:pjr-v67a-plan-only-run-validate-warning
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: low
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-26T07:11:27Z"
  due_on: "2027-01-05"
  derived_from:
    - PJR-N6Q2
  commit_type: fix
  commit_scope: exec
---

# PJR-V67A exec plan だけの run に、exec validate が欠けの警告を出さないようにする

## 1. 概要

計画だけを作った run で、まだ無いのが当然の evidence と result が欠けとして警告される

## 2. 入力

- indie が 2026-12-26 の会話で起票を承認した
- 0.21.0 のレビュー（PJR-N6Q2）の起票の候補 No.12。2026-12-26 に今の develop の版でも再現した（警告 2 件、終了コードは 0）

## 3. 完了条件

- `exec plan` だけを流し、まだ実行していない run について、`exec validate` が evidence と result の欠けの警告を出さない。
- 実行を始めた後に evidence や result が欠けた run は、今までどおり警告する。計画だけの run と区別する根拠が、対応結果に書いてある。
- `--records-only` を含む、同じ検査を使うほかの経路でも扱いがそろっている。
- 計画だけの run と、記録が欠けた run の両方のテストがある。
- 一時のリポジトリで `init`・起票・`exec plan`・`exec validate` を順に流し、欠けの警告が出ないことを確かめてある。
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

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
