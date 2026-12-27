---
specdojo:
  id: prj-0001:pjr-ra2x-skill-guide-dialogue-examples
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: low
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-27T11:13:42Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-27T16:37:29Z"
  conclusion: skill の活用ガイドの会話の例を、skill がすることと利用者に返る結果が分かる内容に直した
  derived_from:
    - PJR-H7KR
  commit_type: docs
  commit_scope: guides
---

# PJR-RA2X skill の活用ガイドの会話の例で、skill が何をするかを伝える

## 1. 概要

オーケストレーターの skill の活用ガイド（`cli:docs/ja/specdojo/guides/orchestrator-skill-guide.md`）の会話の例が短く、「確認して案内します」程度に留まる。skill を使うと何が起き、利用者に何が返るかが伝わらない。PJR-H7KR の確認で気になった点を引き継ぐ。

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

## 3. 完了条件

- 6 つの場面の会話の例を、skill が実際にすることと、利用者に返る結果が分かる内容にする。例: close の前の確かめで、確かめられない条件が 1 つ残り、項目を `review` に残すと答える。
- 例の内容が、各 skill の正本（`cli:.agents/skills/<name>/SKILL.md`）の手順と合う。skill に無い動きを書かない。
- `specdojo-commit-message` は会話の例が無いので、足すか、足さない理由を対応結果に書く。
- 1 つの例は発言 4 つまでとし、`chat` の記法は `cli` の Markdown の決まりに従う。
- 英語版があれば同じ内容に直し、翻訳元のハッシュを更新する。`index stale-translations --strict` で古い翻訳が 0 件である。
- skill の正本・保護された設定・`CHANGELOG.md` は変えない。対応結果に「CHANGELOG に書く事項」の小節を作り、文案を書く。
- 全件のテストと lint は親の検証で確かめる。

## 4. 作業内容

| No  | 作業                                      | 担当 | 状態 | メモ |
| --- | ----------------------------------------- | ---- | ---- | ---- |
| 1   | 各 skill の手順を読み、会話の例を書き直す | DEV  | done | -    |
| 2   | 検証し、対応結果にまとめる                | DEV  | done | -    |

## 5. 対応結果

- `cli:docs/ja/specdojo/guides/orchestrator-skill-guide.md` の 6 つの場面の会話の例を、各 `SKILL.md` の手順に沿って、skill がすることと利用者に返る結果が分かる内容に書き直した。
- `specdojo-commit-message` の会話の例は足した。差分から題名と本文の案を作り、承認を求める動きは、ほかの場面と同じく利用者に返る結果を示せるためである。
- 英語版 `cli:docs/en/specdojo/guides/orchestrator-skill-guide.md` を同じ内容に直し、`source_hash` と翻訳日を更新した。
- 確認: `index stale-translations --strict` は 469 件すべて fresh（stale 0）、2 ファイルの prettier と markdownlint は問題なし。全件のテストと lint は親の検証で確かめる。
- 残課題: なし。

### 5.1. CHANGELOG に書く事項

- 変更: オーケストレーターの skill 活用ガイドの会話の例を、各 skill がすることと利用者に返る結果が分かる内容にした（`specdojo-commit-message` の例を追加。日本語版・英語版）。

## 6. 関連ドキュメント

- [[specdojo:orchestrator-skill-guide|オーケストレーターの skill 活用ガイド]]
- [[specdojo:skill-reference|オーケストレーターの skill リファレンス]]
