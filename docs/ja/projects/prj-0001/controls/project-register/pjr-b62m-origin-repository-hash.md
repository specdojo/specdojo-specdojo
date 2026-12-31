---
specdojo:
  id: prj-0001:pjr-b62m-origin-repository-hash
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: question
  item_status: open
  priority: medium
  registered_at: "2026-12-31T14:23:18Z"
  derived_from:
    - prj-0001:PJR-PZS5
    - prj-0001:PJR-5NDN
---

# PJR-B62M 起票元の origin_repository を、リポジトリの 6 桁の値（origin_repository_hash）に変えるか

## 1. 確認事項

リポジトリごとに 6 桁の値を持つなら、登録簿の起票元も、フォルダの名前ではなくその値で残すべきかを決める。今は、非公開のリポジトリから公開の登録簿へ起票すると、その名前が公開される。

## 2. 入力

- 起票元の提案（2026-12-31）: リポジトリにランダムな 6 桁の値を付けるのに合わせ、`origin_repository` も `origin_repository_hash` に変えるべきか
- 先の決定: PJR-PZS5 は、名前に値を並べて残すかを 0.25.0 の項目（PJR-5NDN）で案を出すとしている。名前をやめて値に置き換える案は、まだ挙がっていない
- 案 A: 名前をやめて `origin_repository_hash` だけを残す。名前は公開されないが、受け手は値だけでは起票元が分からず、別名と値の対応を手元の設定に持つ必要がある
- 案 B: 名前と値を並べて残す。人が読んで分かるが、名前の公開は防げない
- 案 C: 値を必ず残し、名前は起票する側が選んだときだけ残す。公開を防げるが、設定が 1 つ増える
- あわせて決めること: `origin_repository` しか無い今までの記録の読み方、値を持たないリポジトリからの起票の扱い、値を読めない古い版と混ぜて使うときの注意、入れる版
- 起票元の名前が残った例: PJR-EJ7S・PJR-Q29S（2026-12-31）
- 仕分け（2026-12-31、specdojo-orchestrator）: 優先度の案は medium（今は medium）。理由: 0.23.4 の後に案を比べて indie に出す。PJR-5NDN より前に決める

## 3. 背景

_TODO_: この確認が必要になった背景、前提、制約を記載する。

## 4. 回答候補

| 候補 | 内容   | 利点   | 懸念   |
| ---- | ------ | ------ | ------ |
| A    | _TODO_ | _TODO_ | _TODO_ |

## 5. 回答・結論

_TODO_: 回答または採択した方針を記載する。未回答の場合は `-` とする。

## 6. 承認

| 項目     | 内容   |
| -------- | ------ |
| 回答者   | _TODO_ |
| 回答日   | _TODO_ |
| 承認方式 | _TODO_ |
| 証跡     | _TODO_ |

- 承認方式は既定で `commit`（`register close` により `decided` へ遷移）を用いる。
- 回答が不可逆・高リスク・framework schema 破壊的変更を伴う場合は `PR` 方式で承認し、証跡に PR URL と merge SHA を記載する。

## 7. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
