---
specdojo:
  id: prj-0001:pjr-n7jh-count-broken-references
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
  registered_at: "2027-01-02T02:25:51Z"
  block_reason: "parent validation failed: cli:lint-ts"
  derived_from:
    - PJR-R1YT
---

# PJR-N7JH 文書の参照切れを全件数えるコマンドを作る

## 1. 概要

指す先のない文書の参照を、プロダクト文書とプロジェクト文書の全件で数えて示す。SAC-INT-05 をリリースの前に判定できるようにする

## 2. 入力

- 要件: nfr-integrity の nfr-int-005 と、受入条件 SAC-INT-05。trash/ と実行の記録の中の参照は除く
- 今の限界: index replace は文書 1 件ごとにしか示さず、表の中の区切りを \| と書いた参照を、実在しても未解決と示す
- nfr と sac の文の直しは別の項目が行う

## 3. 完了条件

- 読み取りだけのコマンドで、対象の全文書の `[[id]]`・`[[id|表示名]]` の参照と、Frontmatter の文書 ID の参照を調べ、指す先のないものを、文書・行・ID と総件数で示す。JSON でも出せる。
- 表の中で区切りを `\|` と書いた参照、ほかの project・プロダクトの文書への参照、コードの囲みの中の例示を、誤って参照切れに数えない。テストで確かめている。
- `trash/` と実行の記録の中の参照は数えない。0 件なら終了コード 0、1 件以上なら 1 を返す。
- 置き場所（既存のコマンド群のどこに足すか）と名前を、既存のコマンドの分け方に合わせて決め、理由を対応結果に書いてある。
- この環境の cli のプロダクト文書と prj-0001 の文書で数えた件数と、参照切れの一覧（多ければ文書ごとの件数）が対応結果にある。見つかった参照切れは直していない。
- コマンドリファレンス（日本語・英語）と `CHANGELOG.md` の未公開の節に書いてある。全テストは親の検証で確かめる。

## 4. 作業内容

| No  | 作業             | 担当 | 状態 | メモ |
| --- | ---------------- | ---- | ---- | ---- |
| 1   | コマンドを作る   | DEV  | open | -    |
| 2   | 今の文書で数える | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
