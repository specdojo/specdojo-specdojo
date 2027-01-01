---
specdojo:
  id: prj-0001:pjr-jtbs-release-0-23-5
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  owner: PM
  registered_at: "2027-01-01T06:03:59Z"
  completed_at: "2027-01-01T09:53:31Z"
  conclusion: 0.23.5 を公開し、確かめと develop への取り込みを終えた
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
| 3   | 送信・PR・公開の承認を得て進める             | PM   | done | specdojo-cli の PR 22。merge・タグ・公開は indie     |
| 4   | 公開の後の確かめと取り込みを行う             | PM   | done | `develop` への統合は `4070d983`                      |

## 5. 対応結果

実施内容:

- 0.23.5 を 2027-01-01 に `main` へ取り込み（specdojo-cli の PR 22、`51c5da46`）、タグ `v0.23.5`・`docs-site-v0.13.4` から npm へ公開した。merge・タグ・公開は indie が行った。
- 版は、`specdojo` が 0.23.5、`@specdojo/docs-site` が 0.13.4。`@specdojo/docs-lint` は 0.10.2 のままで、変えていない。
- 予定の 3 件に加えて、更新のときに新しい配布ファイルが届かない不具合の直し（PJR-Q4K0）を入れた。公開前の更新の確かめで見つけたもの。
- `main` の 0.23.4 と 0.23.5 を cli の `develop` へ一度で取り込んだ（`909cc489`、統合は `4070d983`）。衝突は 12 ファイル。後から provider を足す処理は両側で別々に作っていたため、割り当てまで足す `develop` 側にそろえ、`init` が何も書く前に止まる動きを移した。

確かめたこと（2027-01-01）:

- 公開前の `check:release`（12,197 件）と `npm audit`（0 件）、GitHub の検査、npm と文書サイトの公開の workflow が成功した。
- 公開した 0.23.5 を空のリポジトリへ導入し、`init` と `doctor` が終了コード 0 で終わった。
- 0.23.4 で `init` したリポジトリを公開した 0.23.5 に上げ、`install-d2.sh` の追加と `post-create.sh` の更新が届き、`doctor` が終了コード 0 で終わった。どちらも provider は claude だけで試した。
- 取り込みの後の全テスト（12,453 件）が成功した。

更新の修正要否の判断:

- プロジェクトのデータの移行は要らない。
- 手での対応が要る場合は 2 つで、変更履歴の「移行の注意」に書いた（以前に作った Dev Container の D2 CLI、公開しないリポジトリの `repository_name`）。

残課題:

- D2 CLI を入れる Dev Container は、雛形から実際にコンテナを作る確かめと、amd64 での確かめをしていない。

## 6. 関連ドキュメント

- [[prj-0001:pjr-qmj9-devcontainer-d2-cli-missing]]: 入れる変更
- [[prj-0001:pjr-0jc2-existing-repo-stale-setup-notice]]: 入れる変更
- [[prj-0001:pjr-g7mz-private-origin-repository-name]]: 入れる変更
- [[prj-0001:pjr-bjx5-release-0-23-4]]: 1 つ前の版。`develop` への取り込みを合わせて行う
