---
specdojo:
  id: prj-0001:pjr-zp53-release-0225
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  owner: PM
  registered_at: "2026-12-29T01:16:59Z"
---

# PJR-ZP53 v0.22.5 を公開できる状態にし、公開の後を確かめる

## 1. 概要

0.23.0 から切り出した不具合の直しを 0.22.5 として出す。手元の準備と検査まで進め、送信と公開は承認を得る

## 2. 入力

- indie の承認（2026-12-29「お願いします。」）: `main` から `hotfix/0.22.5` を切り、手元で移して検査まで進める。送信と公開は改めて伺う
- 移すもの: PJR-Z80B・PJR-7F1M・PJR-9D8T・PJR-0YV8・PJR-1QP2・PJR-T9D1 と、テストの直し（PJR-2YG1・PJR-YH30・PJR-1M1E・PJR-QSZQ・PJR-K9ZK）。知らない欄のある項目の実行を断る直しも入れる
- 手順は skill `prj-0001-release`。merge・タグ・npm の公開は indie が行う

## 3. 完了条件

- 版・変更履歴が 0.22.5 で、入れた変更と入れていない変更が差分と合う
- `check:release`、GitHub と同じ条件の検査、パッケージの新規の導入と 0.22.4 からの更新が成功している
- 送信・PR・公開が承認を得て済み、npm の版を確かめ、`main` を `develop` と 0.23.0 のブランチへ取り込んである

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------- | ---- | ---- | ---- |
| 1   | 直しを移し、版と変更履歴を書いて検査する     | PM   | open | -    |
| 2   | パッケージで導入・更新・直した動きを確かめる | PM   | open | -    |
| 3   | 送信・PR・公開の承認を得て進める             | PM   | open | -    |
| 4   | 公開の後の確かめと取り込みを行う             | PM   | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
