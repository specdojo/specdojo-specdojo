---
specdojo:
  id: prj-0001:pjr-jtbs-release-0-23-5
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  owner: PM
  registered_at: "2027-01-01T06:03:59Z"
---

# PJR-JTBS v0.23.5 を公開できる状態にし、公開の後を確かめる

## 1. 概要

Dev Container の D2 CLI の不足、導入済みのリポジトリの古い設定の知らせ、起票元の名前の記録の 3 件を 0.23.5 として出す

## 2. 入力

- 入れるもの: PJR-QMJ9・PJR-0JC2・PJR-G7MZ
- 手順は skill の prj-0001-release。送信と公開は承認を得てから進め、merge・タグ・npm の公開は indie が行う

## 3. 完了条件

- 版と変更履歴が 0.23.5 で、入れた変更と差分が合う
- 公開前の検査（`check:release`）と依存の検査、GitHub の検査が成功している
- パッケージの新規の導入と、0.23.4 からの更新が成功している
- 更新の修正要否の判断と理由が、対応結果に書いてある
- 送信・PR・公開が承認を得て済み、npm の版を確かめ、`main` を cli の `develop` へ取り込んである（0.23.4 の分も合わせて行う）

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                                 |
| --- | -------------------------------------------- | ---- | ---- | ---------------------------------------------------- |
| 1   | 版と変更履歴を書いて検査する                 | PM   | done | `e4cf5b99`・`0115d70f`                               |
| 2   | パッケージで導入・更新・直した動きを確かめる | PM   | done | 公開した版で新規の導入と 0.23.4 からの更新を確かめた |
| 3   | 送信・PR・公開の承認を得て進める             | PM   | todo | -                                                    |
| 4   | 公開の後の確かめと取り込みを行う             | PM   | todo | -                                                    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- [[prj-0001:pjr-qmj9-devcontainer-d2-cli-missing]]: 入れる変更
- [[prj-0001:pjr-0jc2-existing-repo-stale-setup-notice]]: 入れる変更
- [[prj-0001:pjr-g7mz-private-origin-repository-name]]: 入れる変更
- [[prj-0001:pjr-bjx5-release-0-23-4]]: 1 つ前の版。`develop` への取り込みを合わせて行う
