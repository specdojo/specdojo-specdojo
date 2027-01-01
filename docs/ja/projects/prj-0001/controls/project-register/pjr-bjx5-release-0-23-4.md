---
specdojo:
  id: prj-0001:pjr-bjx5-release-0-23-4
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  owner: PM
  registered_at: "2026-12-31T13:33:03Z"
  completed_at: "2027-01-01T09:53:55Z"
  conclusion: 0.23.4 を公開し、確かめと develop への取り込みを終えた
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

| No  | 作業                                         | 担当 | 状態 | メモ                                                       |
| --- | -------------------------------------------- | ---- | ---- | ---------------------------------------------------------- |
| 1   | 版と変更履歴を書いて検査する                 | PM   | done | `ce0e27a4`                                                 |
| 2   | パッケージで導入・更新・直した動きを確かめる | PM   | done | 公開した 0.23.4 で新規の導入と 0.23.3 からの更新を確かめた |
| 3   | 送信・PR・公開の承認を得て進める             | PM   | done | specdojo-cli の PR 21。タグと npm の公開は indie が行った  |
| 4   | 公開の後の確かめと取り込みを行う             | PM   | done | 確かめと、`develop` への統合（`4070d983`）が済み           |

## 5. 対応結果

実施内容:

- 0.23.4 を 2026-12-31 に `main` へ取り込み（`ce0e27a4`）、タグ `v0.23.4` から npm へ公開した。
- 版は、`specdojo` が 0.23.4、`@specdojo/docs-site` が 0.13.3、`@specdojo/docs-lint` が 0.10.2。docs-site と docs-lint は変えていない。

確かめたこと（2027-01-01）:

- GitHub の `ci`・CodeQL・Security audit・Onboarding と、npm の公開・文書サイトの公開の workflow が成功した。
- 公開した 0.23.4 を空のリポジトリへ導入し、`init` が成功した。
- 0.23.3 で `init` したリポジトリを 0.23.4 に上げ、`update --files-only` が「見直しの要る配布ファイルは無い」と示し、`doctor` が終了コード 0 で終わった。どちらも provider は claude だけで試した。

更新の修正要否の判断:

- プロジェクトのデータの移行と、配布した雛形・skill の取り込みは要らない。
- 手での対応が要る場合は 3 つで、変更履歴の「移行の注意」に書いた（Copilot を選んで作った Dev Container、`init --exec` で後から足した provider、名簿の `effort`）。

残課題:

- なし（`main` の `develop` への取り込みは、0.23.5 の分と合わせて `4070d983` で済ませた）。
- Copilot の実機での確かめは PJR-AJMP で続ける。

## 6. 関連ドキュメント

- [[prj-0001:pjr-ajmp-devcontainer-copilot-cli-missing]]: Copilot の実機での確かめ
