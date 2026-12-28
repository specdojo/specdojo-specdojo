---
specdojo:
  id: prj-0001:pjr-j54e-kata-confirm-command
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-28T00:34:24Z"
  due_on: null
  block_reason: "parent validation failed: cli:test-docs, cli:test-unit"
  commit_type: feat
  commit_scope: kata
---

# PJR-J54E 型の確定を、承認した人と根拠を残してまとめて行うコマンドを足す

## 1. 概要

型の rulebook・recipe・sample・template の status を、人の承認を記録しながら ready に上げる。

## 2. 入力

- 由来: 2026-12-28、indie が「オーケストレーターが script を書いて実行している部分は specdojo コマンドに取り込んだほうがいい」と述べ、案を承認した
- 入れる版: 0.23.0
- 使う場面: 確定前の型が 61 種あり、Fable のレビューの後に、indie が組ごとに確定する。今は、型ごとに最大 4 ファイル（英語版もある）の `status` を手で直すしかない
- 確定（`ready`）は人だけが判断する決まりである（[[specdojo:document-metadata-standard]] の「成果物の値制約」、[[specdojo:exec-human-finalize-standard]]）。コマンドは人の判断を記録する道具で、判断を代わりにしない

## 3. 完了条件

- 型の名前を 1 つ以上渡すと、対応する rulebook・recipe・sample・template のうち確定前のものを `ready` に上げる（案: `specdojo kata confirm <型>... --by <人> --ref <PJR-XXXX>`）。
- 承認した人は、名簿の人に限る。agent の名前と、agent の実行の環境からは拒む。根拠の項目は必ず要る。
- 次があるときは、上げずに理由とファイルを示す: 本文に残る `_CONTEXT_`・`_UNDECIDED_`・`_TODO_`（説明のためのコードの中は除く）、廃止した型、Frontmatter の宣言と実在するファイルの食い違い。複数を渡したときに一部だけ上げるか、全部やめるかを決め、理由を書く。
- 採点の記録があれば、合格していない・記録の後に変わったことを警告する。止めない。
- 誰が、いつ、何を根拠に、どのファイルを確定したかが、後から引ける。置き場所は、今ある記録の仕組みに合わせて決める。
- 英語版の `status` の扱いを決めてある（日本語版が正本である）。
- 型がプロダクトのリポジトリにある構成でも動く。`--dry-run` で、上げるファイルと止まる理由の一覧を見られる。
- 機能の名前・引数は案である。今あるコマンドの作りと名前の付け方に合わせて決め、変えた場合は理由を対応結果に書く。
- コマンドリファレンス（日本語と英語）とヘルプに書いてある。英語版の翻訳元のハッシュを更新してある。
- 上の場合分けを、テストで確かめてある。使い捨てのリポジトリで実際に動かした結果を、対応結果に書いてある。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ |
| --- | -------------------------------------- | ---- | ---- | ---- |
| 1   | 由来の項目の対応結果を読み、再現を試す | DEV  | open | -    |
| 2   | 直してテストを足す                     | DEV  | open | -    |
| 3   | 対応結果にまとめる                     | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
