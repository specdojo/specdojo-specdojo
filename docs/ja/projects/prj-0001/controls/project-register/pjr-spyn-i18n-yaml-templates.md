---
specdojo:
  id: prj-0001:pjr-spyn-i18n-yaml-templates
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
  registered_at: "2026-12-23T13:01:27Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-23T14:18:44Z"
  conclusion: YAML の雛形 31 件と型の入口を英訳し、英語の設定でカタログが英語の雛形から作られるようにした
  derived_from:
    - PJR-CYHR
---

# PJR-SPYN YAML の雛形を英訳する

## 1. 概要

成果物カタログなどの YAML の雛形と、型の入口の文書を英訳する

## 2. 入力

- 2026-12-23 に indie が、0.19.3 を出さずに 0.20.0 を目指し、agent への指示書も 0.20.0 で英語にすることを承認した

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。

- 次の 31 件の英語版が下のパスにある。原文は cli の日本語版の同じファイル名である。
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
- 型の入口の文書 `cli:docs/en/specdojo/index.md` があり、中のリンクが英語版を指す。
- 訳すのは、人が読む値（名前・題・説明・完了条件など）とコメントだけである。キー・ID・列挙値・パスの形・差し込みの目印は原文と同じで、YAML の構造（キーの並びと数）も同じである。先頭の schema の指定で検査が通る。
- `kata_locale` を `en` にして成果物カタログを作るコマンド（`catalog scaffold` など）を流し、英語の雛形から作られ、`catalog validate` が通ることをテストか実物で確かめている。日本語の値に頼って動く箇所が見つかれば、直すか、対応結果に書く。
- 翻訳標準と用語集（場所は下の「変えない」の項目）に従い、先に訳した英語版の文書と同じ語を使う。規則の強さ・条件・例外・数値・範囲が原文と同じである。英語だけで読んで意味が通る。
- 人が読む文・表・説明・コメントに日本語が残っていない。原文の日本語をそのまま示す必要がある箇所だけは残してよく、対応結果に理由を書く。用語集に無い語は、訳した上で対応結果に一覧にする。
- 日本語の原文 `cli:docs/ja/` は変えない。用語集 `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` は変えない。翻訳標準 `cli:docs/ja/specdojo/standards/translation-standard.md` は変えない。`CHANGELOG.md` は変えない。保護された設定は変えない。CHANGELOG に書く事項は対応結果に書く。
- 整形・lint・関係する単体テストが通る。流せない検査は親の検証とオーケストレーターに任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。全件のテストと `docs:build` も validations に載せない。
- 一時ファイルを残さない（消せなかったものは、パスを申し送りに書けば残さなかったものとみなす）。

## 4. 作業内容

| No  | 作業                     | 担当 | 状態 | メモ                                                                                   |
| --- | ------------------------ | ---- | ---- | -------------------------------------------------------------------------------------- |
| 1   | 英訳する                 | DEV  | done | YAML の雛形 31 件と `cli:docs/en/specdojo/index.md` を英訳した                         |
| 2   | カタログを作って確かめる | DEV  | done | `kata_locale: en` で英語の雛形が使われない不具合を直し、作成から検証までをテストにした |

## 5. 対応結果

### 5.1. 実施内容

- `cli:docs/en/specdojo/templates/` に YAML の雛形 31 件の英語版を置いた。訳したのは人が読む値とコメントだけで、キー・ID・列挙値・パス・差し込みの目印と YAML の構造は原文と同じである。
- 型の入口 `cli:docs/en/specdojo/index.md` を置いた。中のリンクは英語版のガイドとリファレンスを指す。
- `kata_locale: en` でも `catalog scaffold`・`catalog plan`・`init` のカタログ作成が日本語の雛形を使っていた。置き場ごとに `kata_locale` の版を先に、無ければ日本語版を使うよう直した。変えたのは `cli:src/shared/template-resolution.ts`・`cli:src/catalog/scaffold.ts`・`cli:src/catalog/plan.ts`・`cli:src/init/init.ts` である。
- `cli:tests/src/catalog/english-templates.test.ts` を加えた。31 件の構造が原文と同じで日本語が残らないこと、`kata_locale: en` で作ったカタログが英語になり `catalog validate` と `catalog build` が通ることを確かめる。`cli:tests/src/init/init-locale.test.ts` と `cli:tests/src/docs/template-resolution.test.ts` にも確認を足した。
- `cli:tests/docs/specdojo/translations.test.ts` は、英語版の全件を読むのに 14〜17 秒かかり、15 秒の上限を超えて落ちることがあった。このテストの上限だけを 60 秒に延ばした。検査の中身は変えていない。

### 5.2. 確かめたこと

- カタログの雛形 26 件は、そのままでも、差し込んだ後でも `dct.schema.yaml` に合う。
- 残り 5 件（`agent-members`・`ifx-cmd`・`ifx-index`・`pm-members`・`pm-roles`）は `validate=false` を指定した差し込み前の雛形である。`agent-members` など、そのままでは schema に合わないものがあるが、結果は日本語の原文と同じである。
- 日本語は残っていない。

### 5.3. CHANGELOG に書く事項

- 追加: YAML の雛形 31 件と型の入口の英語版。
- 修正: `kata_locale: en` のとき、`catalog scaffold`・`catalog plan`・`init` が英語の雛形を使う。

### 5.4. 用語集に無い語

用語集に見出しが無く、先に訳した英語版の語に合わせるか、新しく訳した語は次のとおり。

| 日本語             | 英語                        |
| ------------------ | --------------------------- |
| 画面               | screen                      |
| 代役               | stand-in                    |
| 道筋               | journey                     |
| 両立性             | compatibility               |
| 詳細化             | refinement                  |
| 切替               | switchover                  |
| 切戻し             | rollback                    |
| 運用切替           | operations transition       |
| ハイパーケア       | hypercare                   |
| 業務観点           | business viewpoint          |
| 業務主体           | business actor              |
| 管理台帳           | management ledger           |
| 略称               | short name                  |
| マイルストーン定義 | milestones definition       |
| 保管場所定義       | storage location definition |

保管場所定義（`sld`）は、用語集では「保管場所一覧」（storage location list）である。雛形の原文と英語版の成果物リファレンスの名前に合わせた。

### 5.5. 申し送り

- YAML の英語版は `translated_from` を持たないため、原文が変わっても `index stale-translations` では古さが分からない。構造の違いは追加したテストで見つかるが、文だけの変更は見つからない。
- `sld` の名前が、用語集（保管場所一覧）と雛形・成果物リファレンス（保管場所定義）で食い違っている。原文の側の問題なので変えていない。
- 一時ファイル `cli:tmp/spyn/`（git の管理外）は、削除のコマンドが許可されず残っている。
- 型検査、lint・schema・単体テスト・結合テストの全件は、親の検証に任せる。

## 6. 関連ドキュメント

- [[prj-0001:pjr-cyhr-i18n-docs-and-kata]]
- [[specdojo:translation-standard|翻訳標準]]
- [[gl-kata]]
- [[specdojo:dct-rulebook]]
