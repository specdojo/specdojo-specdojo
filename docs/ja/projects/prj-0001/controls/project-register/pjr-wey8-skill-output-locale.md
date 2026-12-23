---
specdojo:
  id: prj-0001:pjr-wey8-skill-output-locale
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-23T12:22:02Z"
  due_on: "2026-12-31"
  block_reason: "parent validation failed: cli:test-docs"
  derived_from:
    - PJR-CYHR
---

# PJR-WEY8 オーケストレーターの本文と配布の skill の言語を、output_locale に合わせる

## 1. 概要

配布の本文と skill は「日本語で」と決め打ちしており、英語の利用者にも日本語で答える。0.20.0 の英語版に向けて output_locale の言語で書く指示に置き換え、description を英語でも書く

## 2. 入力

- 2026-12-23 に indie が起票を承認した。本文の全文の英訳は後にする
- 配布の skill とオーケストレーターの本文に、locale の扱いは 1 つも無い（2026-12-23 に develop と英語化のブランチで確かめた）
- 設定の名前は PJR-E83H で `output_locale` に決めた

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。

- 配布するオーケストレーターの本文（`cli:templates/` の provider ごとの写し）と skill（`cli:templates/agent-skills/`・`cli:templates/claude/skills/`・`cli:templates/coordinator/skills/`）で、「日本語で」と決めている指示を、設定の `output_locale` の言語で書く指示に置き換える。対象は、回答・承認の聞き方・commit の subject と本文・起票する項目の題と説明・差分の要約とする。
- 本文の冒頭に、言語の決め方が 1 か所だけ書かれている。`output_locale`（無ければ `ja`）で会話と記録の言語を決めること、利用者が別の言語で話しかけたら会話はそれに合わせること、型の言語は `kata_locale` で決まり別の設定であることが分かる。
- 本文にある決まった日本語の文（「よろしいですか？」、登録簿の章の名前など）は、`output_locale` が `en` のときに英語で書くと分かる。章の名前は CLI が英語で作る見出しと同じ語を示す。
- skill の `description` は、英語で話しかけられても選ばれるように、英語でも書いてある。長さは各 provider の上限に収まる。
- `output_locale` が無いときと `ja` のときの動きは、今と変わらない。
- 本文は provider の間で同じに保ち、同じであることを確かめる既存のテストが通る。配布の写しと skill のリファレンス・ガイドで、説明が変わる箇所を合わせる。
- 英語での通し: `output_locale: en` の試しのリポジトリで、起票と承認の聞き方が英語になることを確かめる。agent を起動できないときは手順を対応結果に書き、オーケストレーターが流す。
- 本文の全文の英訳は、この項目では行わない。後で要る量と、訳すときの置き場の案を対応結果に書く。
- `.agents/`・`.claude/` など、リポジトリが自分で使う保護された設定は変えず、必要な反映の案を対応結果と報告の `handoff` に書く。`CHANGELOG.md` も変えず、「CHANGELOG に書く事項」を書く。
- 整形・lint・関係する単体テストを流す。全件のテストは親の検証で確かめるので、流せないことだけを理由に incomplete にしない。全件のテストは報告の validations に載せない。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------- | ---- | ---- | ---- |
| 1   | 言語の決め方を冒頭に書き、指示を置き換える   | DEV  | open | -    |
| 2   | description を英語でも書く                   | DEV  | open | -    |
| 3   | テスト・リファレンス・英語での通しを確かめる | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
