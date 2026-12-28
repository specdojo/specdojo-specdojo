---
specdojo:
  id: prj-0001:pjr-2fqz-exec-queue-defaults-and-lanes
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-28T00:35:58Z"
  due_on: null
  block_reason: "executor rate limit reached; rate limit fallback: sol-executor -> terra-executor at 2026-12-28T04:32:22.056Z"
  commit_type: feat
  commit_scope: exec
---

# PJR-2FQZ exec queue で、agent と統合先を 1 か所で決め、列を並べて流せるようにする

## 1. 概要

順に流すスクリプトを書かずに、予約の列だけで複数の項目を流せるようにする。

## 2. 入力

- 由来: 2026-12-28、indie が「オーケストレーターが script を書いて実行している部分は specdojo コマンドに取り込んだほうがいい」と述べ、案を承認した
- 入れる版: 0.23.0
- 今の回避: 項目を順に流し、executor・代わりの agent・reporter・統合先のブランチを毎回付けるスクリプトを使っている。列を 2〜3 本並べるために、同じスクリプトを別々に起動している
- `exec run --register` に複数の ID を渡し、`--parallel` を付ける方法もある。それで足りる場合は、足りない分だけを直す
- 列の環境変数が検証へ伝わる不具合は、PJR-CBX6 で直した

## 3. 完了条件

- 今ある `exec queue` と `exec run --parallel` でできることと、足りないことを比べてある。
- 列に、executor・代わりの agent・reporter・統合先のブランチの既定を 1 回で指定でき、段ごとに変えられる。
- 1 つの予約の中で、列を並べて流せる。並べる数の上限があり、今ある slot と provider の上限に従う。
- 流している間に、段を足す・まだ始まっていない段を外すことができる。
- 1 つの段の失敗が、ほかの列を止めるかを選べる。止まった後の再開は、今までどおり同じコマンドでできる。
- 今までの予約のファイルが、そのまま動く。
- 機能の名前・引数は案である。今あるコマンドの作りと名前の付け方に合わせて決め、変えた場合は理由を対応結果に書く。
- コマンドリファレンス（日本語と英語）とヘルプに書いてある。英語版の翻訳元のハッシュを更新してある。
- 上の場合分けを、テストで確かめてある。使い捨てのリポジトリで実際に動かした結果を、対応結果に書いてある。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

- `exec run --resume` が、止まった run に記録された統合先（`pipeline-state.json` の `integration_branches`）を既定で使う。違う統合先を渡したときは、始める前に両方の名前を示して止まる（2026-12-28 に PJR-VZNZ の再開で、違う統合先を渡しても始まった）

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
