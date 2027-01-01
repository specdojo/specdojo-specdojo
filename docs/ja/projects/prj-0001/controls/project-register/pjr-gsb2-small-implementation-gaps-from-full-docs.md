---
specdojo:
  id: prj-0001:pjr-gsb2-small-implementation-gaps-from-full-docs
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: low
  owner: PM
  registered_at: "2027-01-01T10:27:33Z"
  derived_from:
    - PJR-1HKX
---

# PJR-GSB2 文書作りで見つかった、実装の小さな食い違いを確かめて直す

## 1. 概要

仕様や schema と実装の動きが合わない点を 1 件ずつ確かめ、実装か文書のどちらかに合わせる

## 2. 入力

- `specdojo watch` の登録簿の監視が、登録簿の直下の `pjr-index.md` だけを見る。一覧は `generated/` の下に作られるため、起動しないと読める
- カタログから雛形を作るとき、型が未指定だと、必須の `rulebook` と YAML の `title` を出力しない（`cli:src/catalog/generate.ts`）
- 進捗の分母に取りやめたタスクが入り、100% にならず「遅延」と出る（`cli:src/exec/schedule/schedule.ts`）
- マイルストーンの ID の重複を知らせず、後の定義で上書きする（`cli:src/shared/schedule-index.ts`）
- 名簿の `effort` の説明と、起動のときの使われ方が合わない。`on_critical.action` の `block` を schema は許すが、実装に無い
- 作業場所の削除と作り直しで止まったとき、使う指定と失うものの表示が足りない所がある
- YAML の表示用のページで、正規表現を含む制約が表の中にそのまま出て lint に落ちる
- いずれもコードを読んだ実行者の申し送りで、動かした確かめは済んでいない

- 作業場所の記録の置き場が、道具自身の上限（160 文字）を超えることがある（`parent-validation-attempt-1-cli_lint-fm-changed.attempt-1.log` など）。`exec validate` が失敗になる
- カタログの文に山括弧の仮の語があると、計画の文にそのまま写り、記録の commit が lint で止まる

## 3. 完了条件

- 入力の 1 件ごとに、動かして確かめた結果と、直したか、直さない理由が対応結果に書いてある。
- 直したものにはテストがある。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
