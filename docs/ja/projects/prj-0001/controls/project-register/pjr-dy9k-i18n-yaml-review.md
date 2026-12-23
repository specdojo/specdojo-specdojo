---
specdojo:
  id: prj-0001:pjr-dy9k-i18n-yaml-review
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-23T13:03:28Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-23T14:26:41Z"
  conclusion: YAML の雛形・完成例・本文の schema の英訳 47 件をレビューし、意味の誤り 14 か所と読みにくい文 7 か所を直した
  derived_from:
    - PJR-CYHR
---

# PJR-DY9K YAML の雛形と完成例の英語版を別の agent がレビューする

## 1. 概要

英訳した YAML を、原文との照合と英語だけの通読で確かめて直す

## 2. 入力

- 2026-12-23 に indie が、0.19.3 を出さずに 0.20.0 を目指し、agent への指示書も 0.20.0 で英語にすることを承認した
- 訳すのは opus、レビューは fable が行う

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。

- 次の 47 件を対象にする。
  - `cli:docs/en/specdojo/templates/agent-members-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-architecture-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-business-acceptance-criteria-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-business-model-bes-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-business-model-bps-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-business-model-br-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-data-flow-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-data-model-bdd-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-data-model-ccd-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-data-model-cdsd-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-data-model-cdt-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-data-model-cld-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-data-model-sld-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-data-model-stsd-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-external-interface-specs-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-glossary-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-impact-analysis-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-migration-planning-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-non-functional-requirements-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-operations-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-project-definition-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-project-management-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-system-acceptance-criteria-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-system-design-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-system-functions-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-test-specs-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-user-interface-model-template.yaml`
  - `cli:docs/en/specdojo/templates/ifx-cmd-template.yaml`
  - `cli:docs/en/specdojo/templates/ifx-index-template.yaml`
  - `cli:docs/en/specdojo/templates/pm-members-template.yaml`
  - `cli:docs/en/specdojo/templates/pm-roles-template.yaml`
  - `cli:docs/en/specdojo/samples/bdd-sample.yaml`
  - `cli:docs/en/specdojo/samples/dct-index-sample.yaml`
  - `cli:docs/en/specdojo/samples/dct-sample.yaml`
  - `cli:docs/en/specdojo/samples/gl-sample.yaml`
  - `cli:docs/en/specdojo/samples/ifx-api-sample.yaml`
  - `cli:docs/en/specdojo/samples/ifx-cmd-sample.yaml`
  - `cli:docs/en/specdojo/samples/ifx-file-sample.yaml`
  - `cli:docs/en/specdojo/samples/ifx-index-sample.yaml`
  - `cli:docs/en/specdojo/samples/ifx-msg-sample.yaml`
  - `cli:docs/en/specdojo/samples/job-sequence.yaml`
  - `cli:docs/en/specdojo/samples/pm-members-sample.yaml`
  - `cli:docs/en/specdojo/samples/pm-roles-sample.yaml`
  - `cli:docs/en/specdojo/index.md`
  - `cli:docs/en/specdojo/schemas/v1/guide-content.schema.yaml`
  - `cli:docs/en/specdojo/schemas/v1/philosophy-content.schema.yaml`
  - `cli:docs/en/specdojo/schemas/v1/reference-content.schema.yaml`
- 原文と 1 文ずつ（表と YAML は項目ごとに）照合し、主体・動作・強さ・条件・例外・数値・範囲の食い違いと、抜け・足しすぎを直してある。
- 原文を見ずに英語だけで読み、意味が取れない・取り違える箇所を直し、直した差分を原文と照合し直してある。
- 意味・強さ・範囲の誤りは、原文・直す前・直した訳を対応結果の表に書く。原文の側の誤りは直さずに一覧に書く。
- キー・ID・列挙値・構造が原文と同じで、schema の検査が通る。同じ項目名の訳が、雛形・完成例・rulebook の英語版の間で合っている。
- 日本語の原文 `cli:docs/ja/` は変えない。用語集 `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` は変えない。翻訳標準 `cli:docs/ja/specdojo/standards/translation-standard.md` は変えない。`CHANGELOG.md` は変えない。保護された設定は変えない。CHANGELOG に書く事項は対応結果に書く。
- 整形・lint・関係する単体テストが通る。流せない検査は親の検証とオーケストレーターに任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。全件のテストと `docs:build` も validations に載せない。
- 一時ファイルを残さない（消せなかったものは、パスを申し送りに書けば残さなかったものとみなす）。

## 4. 作業内容

| No  | 作業                 | 担当 | 状態 | メモ                                                 |
| --- | -------------------- | ---- | ---- | ---------------------------------------------------- |
| 1   | 原文と照合する       | DEV  | done | 47 件を原文との行ごとの差分で照合し、14 件を直した   |
| 2   | 英語だけで読んで直す | DEV  | done | 英語の行だけを通読し、7 件を直して原文と照合し直した |

## 5. 対応結果

### 5.1. 実施内容

- 対象 47 件を、`cli:docs/ja/` と `cli:docs/en/` の同じ相対パスの行ごとの差分（`git diff --no-index -U0`）で照合した。差分に出た行は日本語を含む値とコメントだけで、キー・ID・列挙値・行数・構造の食い違いは無かった（次の「原文と意図して変えてある箇所」を除く）。
- 訳語は用語集（`gl-kata.yaml`・`gl-common.yaml`・`gl-setup.yaml` と `samples/gl-sample.yaml`）の `englishName` と、rulebook の英語版の H1・見出しに照らした。
- 英語の行だけを通読し、意味が取りにくい箇所を直して、直した行を原文と照合し直した。
- 変更したのは `cli:docs/en/specdojo/` の 12 ファイル。`cli:docs/ja/`・用語集・翻訳標準・`CHANGELOG.md`・保護された設定は変えていない。

### 5.2. 意味・強さ・範囲の誤りと直し

| No  | ファイル                                         | 原文                                                 | 直す前                                                                                | 直した訳                                                                                           |
| --- | ------------------------------------------------ | ---------------------------------------------------- | ------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| 1   | `templates/pm-members-template.yaml`             | メンバー名簿テンプレート                             | Human Member Roster Template                                                          | Member Roster Template（原文に無い Human を除いた）                                                |
| 2   | `samples/dct-sample.yaml`                        | スコープ定義                                         | Project Scope                                                                         | Scope Definition（雛形の名前への置き換えをやめた）                                                 |
| 3   | `samples/dct-sample.yaml`                        | 課題と方針（名前とコメントの 2 箇所）                | Project Issues and Approach                                                           | Issues and Policy                                                                                  |
| 4   | `templates/dct-system-design-template.yaml`      | 重要フローのテストシナリオ設計に活用できること       | The critical flows can be used for test scenario design                               | The document can be used for the test scenario design of the critical flows                        |
| 5   | `samples/gl-sample.yaml`                         | 会計確定した販売を、売上としてシステムや本部へ登録   | Registering a sale whose checkout has been finalized with the system or headquarters. | Registering a sale whose checkout has been finalized as sales, in the system or with headquarters. |
| 6   | `samples/gl-sample.yaml`                         | 控えの印字や在庫への反映は、会計確定の後の業務とする | Printing the receipt and reflecting ...                                               | Printing the copies and reflecting ...（控えをレシートに狭めていた）                               |
| 7   | `samples/gl-sample.yaml`                         | 見直しに使う報告                                     | is used for making improvements                                                       | is used for revisiting them（翻訳標準の「見直す」）                                                |
| 8   | `samples/pm-members-sample.yaml`                 | 第三者レビュー担当（2 箇所）                         | Peer reviewer / the peer reviewer                                                     | Third-party reviewer / the third-party reviewer                                                    |
| 9   | `samples/pm-members-sample.yaml`                 | 内部 Role の承認責任は持たない                       | Has no accountability for approval of internal Roles.                                 | Does not hold the approval responsibility of an internal Role.                                     |
| 10  | `templates/pm-members-template.yaml`             | project 固有の運用ルール                             | project-specific maintenance rules                                                    | project-specific operating rules（rulebook の英語版の `rules` の説明に合わせた）                   |
| 11  | `templates/dct-project-definition-template.yaml` | 前提・制約・依存関係                                 | Assumptions, Constraints and Dependencies                                             | Assumptions, Constraints, and Dependencies（rulebook の英語版と完成例の名前に合わせた）            |
| 12  | `templates/dct-project-management-template.yaml` | 禁止事項・見直し条件                                 | the conditions for revision                                                           | the revision triggers（用語集の「見直し条件」）                                                    |
| 13  | `templates/ifx-cmd-template.yaml`                | 認証状態・値の供給元                                 | The supplier of the authentication state and values                                   | The source of the authentication state and values（完成例の訳と合わせ、仕入先の訳語と分けた）      |
| 14  | `samples/gl-sample.yaml`                         | 取引や帳票の中で                                     | a transaction or a business form                                                      | a transaction or a business document（用語集の「帳票仕様」）                                       |

英語だけの通読で直した箇所（意味は変えていない）は次のとおり。

| No  | ファイル                                         | 直す前                                                                                                 | 直した訳                                                                                           |
| --- | ------------------------------------------------ | ------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------- |
| 15  | `templates/dct-business-model-bes-template.yaml` | Use for event test design can be checked                                                               | Its use for event test design can be checked                                                       |
| 16  | `templates/ifx-cmd-template.yaml`                | Fill in the constraints according to the basis.                                                        | Fill in the constraints according to their basis.                                                  |
| 17  | `samples/dct-sample.yaml`                        | rulebook is not written for generated, because no kata is applied given its kind.                      | No rulebook is written for generated, because its kind means that no kata is applied.              |
| 18  | `samples/bdd-sample.yaml`                        | Not set does not mean zero. / Do not reinterpret not set as a cash sale.                               | An unset value does not mean zero. / Do not reinterpret an unset value as a cash sale.             |
| 19  | `samples/ifx-api-sample.yaml`                    | Resending the same `transaction_id` does not register it, and returns the existing `sale_id` with 409. | A resend with the same `transaction_id` is not registered, and 409 returns the existing `sale_id`. |
| 20  | `samples/ifx-index-sample.yaml`                  | leaves a warning that the receipt is not printed and the copy                                          | keeps the not-printed warning and the copy                                                         |
| 21  | `samples/pm-members-sample.yaml`                 | Receives the confirmation of users and the comparison by QE                                            | Undergoes the checks by users and the comparison by QE                                             |

### 5.3. 原文と意図して変えてある箇所（直していない）

_ASSUMPTION_: 次の箇所は英語版として働くための置き換えと判断し、そのまま残した。

- `schemas/v1/*-content.schema.yaml` の 3 件: 「日本語版の規約の正本」を英語版の標準へのパスに置き換え、`intro_blocks` のラベルを英語にしてある。英語版の guide・philosophy・reference の導入のラベルと同じ文字列であることを確かめた。`require_english_name` のコメントに、英語版では H1 の直下の英文が条件を満たす旨の 1 行が足してある。`remark-md-content.ts` の `validateEnglishName` の動きと合っている。
- `samples/gl-sample.yaml`: `locale` が `en` になり、`term` と `aliases` が英語になっている。コメントのプレースホルダは `tm-<area>-<concept>` と訳してある。
- `samples/ifx-file-sample.yaml` の `transport.method`、`samples/ifx-index-sample.yaml` の `kind` と `format`: 日本語の列挙値を残し、英語のコメントを添えてある。
- `index.md`: 原文に無い frontmatter（`translated_from`）がある。翻訳標準の「翻訳元の版」に従う。
- 「照合」を `compare`、「対応方針」を `response` と訳している箇所は、用語集の `englishName` と同じため変えていない。

### 5.4. 原文の側の確認事項（直していない）

- `cli:docs/ja/specdojo/samples/pm-members-sample.yaml`: `nickname: peer-reviewer` の表示名と `rules` が「第三者レビュー担当」で、`gl-sample.yaml` とほかの完成例の「同行レビュー担当」（`peer reviewer`）と食い違う。英語版は原文どおり `Third-party reviewer` に直した。原文を「同行レビュー担当」にそろえるなら、英語版の 2 箇所を `Peer reviewer` に戻す。
- `cli:docs/ja/specdojo/samples/dct-sample.yaml`: 成果物の名前「スコープ定義」「課題と方針」が、雛形の「プロジェクトスコープ」「プロジェクト課題と解決アプローチ」と違う。完成例の名前として意図したものかを確かめる。

### 5.5. 申し送り

- 対象外の `cli:docs/en/specdojo/references/deliverables-reference.md` の 66 行目に `Assumptions, Constraints and Dependencies`（コンマなし）が残る。rulebook の英語版の名前とそろえるかは別の項目で扱う。
- `CHANGELOG.md` に書く事項は無い（未公開の英訳の手直しのため）。
- schema の検査・lint・テストは親の検証に任せた。executor は変更した 12 ファイルの `prettier --check` と、個票の整形・markdownlint・`catalog validate` を流した。
- 一時ファイル `tmp/dy9k/pair.mjs`（project の worktree）を消せていない。照合用に書いたが、`node` の実行が許可されておらず使っていない。

## 6. 関連ドキュメント

- [[specdojo:translation-standard|翻訳標準]]: 訳語・強さ・訳さないものの根拠
- [[gl-kata|用語集（型の記述）]]: 型の章の名前と書き方の語の訳語の正本
- [[specdojo:gl-sample|用語集（駄菓子屋きぬやの販売・在庫・つけ管理）]]: 完成例の業務の語の訳語の正本
