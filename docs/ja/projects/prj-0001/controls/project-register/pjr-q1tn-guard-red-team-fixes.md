---
specdojo:
  id: prj-0001:pjr-q1tn-guard-red-team-fixes
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-28T05:26:05Z"
  due_on: "2026-12-30"
  derived_from:
    - PJR-WA2R
  depends_on:
    - PJR-WA2R
---

# PJR-Q1TN 守りを攻めて見つかった穴を、再現して塞ぐ

## 1. 概要

0.22.2 の守りを Fable で攻め、前の版からある穴と案内の抜けが 10 件見つかった。共有の Git の設定の filter、.env の接続先の名前、node_modules の書き換えなどを、再現してから塞ぐ。

## 2. 入力

- 入れる版は 0.23.0。実害が大きいと分かったものは、0.22.3 に分けるかを利用者に伺う

## 3. 完了条件

- 由来の PJR-WA2R の指摘 10 件（「直さなくてよい」の 1 件を除く）を、先に使い捨てのリポジトリで再現して、実際に起きるかを確かめてある。起きないものは、理由を書いて直さない
- 起きるものを、指摘の案を手がかりに直し、攻撃の形と、ふつうの使い方が止まらないことの両方をテストで確かめてある
- 共有の Git の設定（filter・署名の検証など）は、agent の終わりの後、ほかの Git を流す前に確かめる。`.env` の拒む名前には、agent の CLI の設定の置き場と、接続先・証明書・起動する実行ファイルを決める名前を足す。認証の値そのものを渡す名前（API の鍵など）は、今までどおり使える
- `node_modules` の中身の確かめは、親の検証と hook が起動する package に範囲を絞り、起動の前後の時間の増え方を測って書いてある。重すぎるときは直さず、残る危険をガイドに書く
- 残りの「確かめられなかったこと」（0.22.1 との差分のうち読めなかった部分）は、オーケストレーターが 2026-12-28 に読み、公開を止める問題は無かった。繰り返さない
- 移行の注意に足す文（`LEFTHOOK` で始まる名前、in-place の実行中の `.claude/settings.local.json`、copilot の PATH）を「CHANGELOG に書く事項」に書く
- 関係するガイド（日本語と英語）を直し、英語版の翻訳元のハッシュを更新してある。`CHANGELOG.md`・このリポジトリの保護された設定・文書の `status` は変えない
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
