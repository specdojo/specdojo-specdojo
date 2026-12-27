---
specdojo:
  id: prj-0001:pjr-9212-external-add-dropped-options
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
  registered_at: "2026-12-27T02:14:55Z"
  due_on: "2026-12-29"
  commit_type: fix
---

# PJR-9212 別リポジトリの project への起票で、指定が黙って捨てられる不具合を直す

## 1. 概要

別リポジトリの project への単体の register add で、受け取った指定の一部が黙って捨てられる。相手へ渡すか、渡せないときはエラーで止める。

## 2. 入力

- PJR-EN3C の残課題で見つかった。利用者が 2026-12-27 に起票と対応を承認した

## 3. 完了条件

- `external_projects` の project への単体の `register add` で、`--commit-type`・`--commit-scope`・`--target-path`・`--target-rulebook` を付けると、相手の個票に入る。相手の CLI の検査で落ちたときは、相手の登録簿に何も書かず、その理由と終了コードを返す。
- 相手の版が、付けられた指定に対応していない場合は、必要な版を示して起票の前に止まる。必要な版は、変更履歴と実装の履歴で確かめて決める。
- `register add` のほかの全ての指定を調べ、外部の project への起票で「渡す・エラーにする・意味が無い」のどれかを一覧にして対応結果に書く。黙って捨てられる指定を残さない。今後に指定を足したとき、扱いを決め忘れるとテストで落ちる。
- `--batch` と、同じリポジトリの別の project への起票の動きは変えない。
- 上の場合分けのテストがある。コマンドリファレンスなど、外部の project への起票の説明を日英で合わせる。
- 変更履歴のファイル・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 英語版も同じ内容に直し、翻訳元のハッシュを更新する。`index stale-translations --strict` を流し、古い翻訳が 0 件であることを確かめる。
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
