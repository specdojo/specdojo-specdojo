---
specdojo:
  id: prj-0001:pjr-ab1t-i18n-exec-plan-templates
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
  registered_at: "2026-12-23T12:59:22Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-23T17:42:02Z"
  conclusion: 作業の指示書 24 件が英語でそろい、英語の設定で使われる
  derived_from:
    - PJR-CYHR
  depends_on:
    - PJR-3FVP
---

# PJR-AB1T agent への作業の指示書（plan の雛形）を英訳する

## 1. 概要

exec の plan の雛形を翻訳標準と用語集に従って英訳する

## 2. 入力

- 2026-12-23 に indie が、0.19.3 を出さずに 0.20.0 を目指し、agent への指示書も 0.20.0 で英語にすることを承認した

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。

- 次の 24 件の英語版が下のパスにある。原文は cli の日本語版の同じファイル名で、`id` があれば原文と同じにする。
  - `cli:docs/en/specdojo/exec-templates/xep-bootstrap-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-catalog-planning-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-common-conventions-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-condense-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-cross-deliverable-dedup-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-draft-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-freeform-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-fully-guided-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-job-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-recipe-authoring-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-recipe-guided-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-recipe-maintenance-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-register-investigate-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-register-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-retrofit-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-rulebook-authoring-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-rulebook-maintenance-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-sample-authoring-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-sample-maintenance-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-strategy-planning-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-template-authoring-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-template-maintenance-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-template.md`
  - `cli:docs/en/specdojo/exec-templates/xp-common-conventions-template.md`
- 見出しは、先の項目（agent への指示書の言語を選べるようにする）がコードに置いた見出しの対応の表と同じ語である。`_FRONTMATTER_` などの差し込みの目印は、数も綴りも原文と同じである。
- `output_locale` を `en` にして plan を作るテストが通り、作った plan に日本語の指示が残らない。
- 翻訳標準と用語集（場所は下の「変えない」の項目）に従い、先に訳した英語版の文書と同じ語を使う。規則の強さ・条件・例外・数値・範囲が原文と同じである。英語だけで読んで意味が通る。
- 人が読む文・表・説明・コメントに日本語が残っていない。原文の日本語をそのまま示す必要がある箇所だけは残してよく、対応結果に理由を書く。用語集に無い語は、訳した上で対応結果に一覧にする。
- 日本語の原文 `cli:docs/ja/` は変えない。用語集 `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` は変えない。翻訳標準 `cli:docs/ja/specdojo/standards/translation-standard.md` は変えない。`CHANGELOG.md` は変えない。保護された設定は変えない。CHANGELOG に書く事項は対応結果に書く。
- 整形・lint・関係する単体テストが通る。流せない検査は親の検証とオーケストレーターに任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。全件のテストと `docs:build` も validations に載せない。
- 一時ファイルを残さない（消せなかったものは、パスを申し送りに書けば残さなかったものとみなす）。

## 4. 作業内容

| No  | 作業                  | 担当 | 状態 | メモ                                                                                           |
| --- | --------------------- | ---- | ---- | ---------------------------------------------------------------------------------------------- |
| 1   | 英訳する              | DEV  | done | 24 件の英語版がそろった。20 件をこの項目で訳し、4 件は先の項目で訳したものを原文と突き合わせた |
| 2   | plan を作って確かめる | DEV  | done | edit の plan を `en` で作るテストを足した。condense の修正後の結果は親の検証で確かめる         |

## 5. 対応結果

### 5.1. 実施内容

- 完了条件の 24 件の英語版がそろった。
  - この項目で訳した 20 件: 下の 4 件を除くすべて。
  - 先の項目で訳してあり、変えていない 4 件: `xp-common-conventions-template.md`、`xep-common-conventions-template.md`、`xep-register-template.md`、`xep-register-investigate-template.md`。
- 「併せて適用する rulebook」の訳を、先に訳した review の雛形と同じ `Rulebooks to apply together` にそろえた。
- `cli:tests/src/exec/plan-output-locale.test.ts` に、`output_locale` を `en` にして edit の plan を作るテストを 18 件足した（approach の指定なしと 12 種、型の新規作成 4 種、job run）。作った plan に日本語と未展開の目印が残らないことを確かめる。

### 5.2. 検証結果

- 上記のテストと `cli:tests/src/shared/document-headings.test.ts` を一度流し、95 件中 94 件が通った。失敗は condense の 1 件で、テストが既存の成果物を用意していなかったことが原因である。用意するように直したが、直した後は流していない。`test:unit` は親の検証に割り当てられているため、結果はそこで確かめる。
- `catalog-planning` と `strategy-planning` は、plan を実際に作る英語のテストを足していない。雛形の見出し・目印・日本語の有無は `document-headings.test.ts` で通っており、差し込む文の英語版があることは目で確かめた。
- `cli:docs/en/specdojo/exec-templates/` に日本語の文字が残っていないことを検索で確かめた。残した日本語はない。

### 5.3. 用語集に無い語の訳

| 原文                    | 訳                              |
| ----------------------- | ------------------------------- |
| 併せて適用する rulebook | Rulebooks to apply together     |
| 手本                    | example                         |
| 章構成                  | section structure               |
| 文体                    | writing style                   |
| 規範                    | norm                            |
| 判定根拠                | basis for the judgment          |
| 磨き込み                | polishing                       |
| 深掘り手順              | steps for going deeper          |
| 丸写し                  | straight copy、copying as it is |
| 乖離                    | gap                             |

### 5.4. 申し送り

- 原文の `xep-bootstrap-template.md` は「`対象成果物` セクション」と書くが、実際の章は「対象成果物と型」である。英語版は実際の章の見出しに合わせた。原文は変えない条件のため、直すかどうかの判断が要る。
- CHANGELOG に書く事項: `output_locale` を `en` にしたとき、すべての approach の edit の plan と job の plan が英語の雛形から作られる。

## 6. 関連ドキュメント

- [[specdojo:translation-standard|翻訳標準]]
- [[prj-0001:pjr-index|プロジェクト登録簿]]
