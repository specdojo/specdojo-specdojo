---
specdojo:
  id: prj-0001:pjr-878a-contract-based-testing-kata
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: decision
  item_status: open
  priority: high
  registered_at: "2026-12-13T08:32:05Z"
  derived_from:
    - PJR-ABY4
---

# PJR-878A 試験の型を Contract-Based Testing の考え方で組み直すか

## 1. 背景

工程別の 13 種類の試験の型（約 17 万字）が重く要点が見えにくいため、契約（自分が保証する・相手に前提とする、構造・振る舞い）を軸に、契約の整合 → 契約のテスト → smoke の順で確かめる 5 種類ほどの型へ組み直すかを決める

## 2. 入力

- 利用者の問題提起（2026-12-13、indie）: 試験の型はセオリーどおりだがかなり重厚で読みにくく、ポイントも分かりにくい。vitest などの自動テストを前提に、もっと短くできないか
- 利用者の考え方（2026-12-13、indie）: テストは契約とのテストで、契約が手の内なのが単体・内部結合、手の内でないのが外部結合。契約には静的なものと、文脈がある場合の動的なものがある。契約が OK なら smoke をする。契約の誤り・契約間の不整合もあるので、契約自体の整合性を確かめる
- 利用者の方針（2026-12-13、indie）: 独自の概念は極力作らない。オーケストレーターの調べでは、1 つの名前で全体をまとめた方法論は見つからず、要素は既存の方法論（Contract-Based Design の assume-guarantee と両立性・詳細化、Design by Contract と contract-based testing（AutoTest）、Contract Testing・Consumer-Driven Contracts（Fowler・Pact）、Contract-Driven Development（Specmatic）、Only mock types you own（GOOS）、smoke テスト）の用語で言い表せる
- 今の型の大きさ（2026-12-13 の実測、空白を除く）: sample は tsp-index 8,098 字、各工程の index 6,655〜9,927 字、対象別 2,617〜4,155 字、trc-requirements-to-tests 6,506 字、imp-test 4,371 字。rulebook は 4,738〜8,140 字。5 つの index に観点・条件の立て方などの共通の記述が工程ごとに繰り返され、ケースの一覧を文書にも持つ

## 3. 検討した選択肢

| 選択肢 | 内容   | 利点   | 懸念   |
| ------ | ------ | ------ | ------ |
| A      | _TODO_ | _TODO_ | _TODO_ |

## 4. 決定内容

_TODO_: 採択した内容を明確に記載する。

## 5. 採択理由

- _TODO_: 判断根拠を記載する。

## 6. 承認

| 項目     | 内容   |
| -------- | ------ |
| 決定者   | _TODO_ |
| 決定日   | _TODO_ |
| 承認方式 | _TODO_ |
| 証跡     | _TODO_ |

- 承認方式は `commit` または `PR` を記載する。`PR` の場合は証跡に PR URL と merge SHA を本文テキストで記載する。
- 不可逆・高リスク・framework schema 破壊的変更に該当する決定は `PR` 方式で承認する。

## 7. 影響範囲とフォローアップ

| 項目       | 内容   |
| ---------- | ------ |
| 影響範囲   | _TODO_ |
| 必要な対応 | _TODO_ |
| 追跡先     | _TODO_ |

## 8. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
