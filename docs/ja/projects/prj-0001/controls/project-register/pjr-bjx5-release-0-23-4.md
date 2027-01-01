---
specdojo:
  id: prj-0001:pjr-bjx5-release-0-23-4
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  owner: PM
  registered_at: "2026-12-31T13:33:03Z"
---

# PJR-BJX5 v0.23.4 を公開できる状態にし、公開の後を確かめる

## 1. 概要

後から足した provider と Copilot の環境が使えない問題など、不具合の直し 6 件を 0.23.4 として出す

## 2. 入力

- 入れるもの: PJR-X7RF・PJR-KM0Z・PJR-T3Y9・PJR-0ARK・PJR-B1ZM・PJR-AJMP
- 手順は skill の prj-0001-release。送信と公開は承認を得てから進め、merge・タグ・npm の公開は indie が行う

## 3. 完了条件

- 版と変更履歴が 0.23.4 で、入れた変更と差分が合う
- 公開前の検査（`check:release`）と依存の検査、GitHub の検査が成功している
- パッケージの新規の導入と、0.23.3 からの更新が成功している
- 更新の修正要否の判断と理由が、対応結果に書いてある
- 送信・PR・公開が承認を得て済み、npm の版を確かめ、`main` を `develop` へ取り込んである

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                                         |
| --- | -------------------------------------------- | ---- | ---- | ------------------------------------------------------------ |
| 1   | 版と変更履歴を書いて検査する                 | PM   | done | `ce0e27a4`                                                   |
| 2   | パッケージで導入・更新・直した動きを確かめる | PM   | done | 公開した 0.23.4 で新規の導入と 0.23.3 からの更新を確かめた   |
| 3   | 送信・PR・公開の承認を得て進める             | PM   | done | specdojo-cli の PR 21。タグと npm の公開は indie が行った    |
| 4   | 公開の後の確かめと取り込みを行う             | PM   | open | 確かめは済み。`develop` への取り込みは 0.23.5 の後にまとめる |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
