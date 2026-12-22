---
specdojo:
  id: prj-0001:pjr-rq4m-i18n-ready-translate-05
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
  registered_at: "2026-12-22T16:28:14Z"
  completed_at: "2026-12-22T20:25:38Z"
  conclusion: 第 05 組の英語版が feature/v0.20.0-i18n にそろった。
  derived_from:
    - PJR-CYHR
---

# PJR-RQ4M ready の文書と型を英訳する（第 5 組／12）

## 1. 概要

全件の英訳のうち第 5 組の 5 件を、翻訳標準と用語集に従って英訳する

## 2. 入力

- 2026-12-23 に indie が、英訳を順次進めるよう依頼した
- 訳すのは claude、レビューは同じ組の別の項目で codex が行う

## 3. 完了条件

cli の `feature/v0.20.0-i18n` の版を対象にする。

- 次の 5 件の英語版が、`cli:docs/en/` の同じ相対パス・同じ `specdojo.id` にある。`translated_from` は今の形式（`locale`・`source_hash`・`date`）で、`status` は draft である。
  - `cli:docs/ja/specdojo/guides/use-case-guide.md`
  - `cli:docs/ja/specdojo/guides/waza-guide.md`
  - `cli:docs/ja/specdojo/standards/exec-human-finalize-standard.md`
  - `cli:docs/ja/specdojo/standards/recipe-authoring-standard.md`
  - `cli:docs/ja/specdojo/standards/rulebook-authoring-standard.md`
- 翻訳標準（`cli:docs/ja/specdojo/standards/translation-standard.md`）と用語集（`cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml`、完成例は `cli:docs/ja/specdojo/samples/gl-sample.yaml`）に従っている。
- 本文・表・図のラベル・例のどこにも、日本語が残っていない。原文の日本語をそのまま示す必要がある箇所だけは残してよく、対応結果に理由を書く。用語集に無い語は、訳した上で、語・訳・場所を対応結果に書く（日本語のまま残さない）。
- 規則の強さ・条件・例外・数値・範囲が原文と同じである。「べき」でも、実行や完了を止める条件なら必須として訳す。
- 英語だけで読んで意味が通る。直訳で係り先や主語が分からない文が無い。
- 名前を挙げている章は、英語版がある参照先の見出しと同じ文字列である。参照先の英語版がまだ無いものは、一覧にして対応結果に書く。
- 件数が多いので、対応結果は要点だけにし、1 件ずつの説明は書かない。
- 日本語の原文・用語集・翻訳標準・`CHANGELOG.md`・保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない。
- 整形・lint と、構造の検査（`cli:tests/docs/specdojo/translations.test.ts`、CLI が動かなければ親の検証に任せる）が通る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                         | 担当 | 状態 | メモ                                                    |
| --- | ---------------------------- | ---- | ---- | ------------------------------------------------------- |
| 1   | 5 件の英語版を作る           | DEV  | done | `cli:docs/en/specdojo/` の `guides/` と `standards/`    |
| 2   | 整形・lint・構造の検査を流す | DEV  | done | 用語の warning は未確認（理由は「対応結果」の「検証」） |

## 5. 対応結果

5 件の英語版を `status: draft` で新しく作った。日本語の文字は残っていない。原文・用語集・翻訳標準・`CHANGELOG.md`・保護された設定は変えていない。

### 5.1. 検証

- `translations.test.ts`、Prettier、markdownlint が通った。
- `specdojo-docs-lint translation-structure` は executor の権限で起動できず、用語の warning は見ていない。

### 5.2. 日本語版へ向けたリンク

次の 3 つのリンクは、参照先の英語版が無く、同じパスのままではリンク切れになるため、`docs/ja/` の文書へ向けた。英語版ができたら `docs/en/` の相対パスへ戻す。

- `exec-human-finalize-standard.md`: `xer-human-finalize-template.md`、`xer-human-bootstrap-finalize-template.md`
- `rulebook-authoring-standard.md`: `deliverables-reference.md`

### 5.3. 用語集に無い語

| 語                          | 訳                     | 場所                                                                |
| --------------------------- | ---------------------- | ------------------------------------------------------------------- |
| 実戦（`exec` の技の名前）   | Live practice          | `waza-guide.md`                                                     |
| 評定（`grade` の技の名前）  | Grading                | `waza-guide.md`                                                     |
| 講評（`review` の技の名前） | Critique               | `waza-guide.md`                                                     |
| Spec道（仕様道）            | Spec-do                | `waza-guide.md`（初出に意味を添えた）                               |
| 完成イメージ                | intended result        | `use-case-guide.md`                                                 |
| 統合軸                      | integration line       | `use-case-guide.md`                                                 |
| 日次巡回                    | daily rounds           | `use-case-guide.md`                                                 |
| 材料化                      | materialize            | `waza-guide.md`                                                     |
| 規範                        | norm                   | `exec-human-finalize-standard.md`                                   |
| 差し戻し（確定判断）        | sending back           | `exec-human-finalize-standard.md`、`rulebook-authoring-standard.md` |
| 確認チェックリスト          | Confirmation checklist | `exec-human-finalize-standard.md`                                   |
| 確定対象                    | Targets to finalize    | `exec-human-finalize-standard.md`                                   |
| 確定判断                    | Finalization decision  | `exec-human-finalize-standard.md`                                   |
| 型の確認                    | Kata check             | `exec-human-finalize-standard.md`                                   |
| 系統（rulebook・成果物の）  | family                 | `rulebook-authoring-standard.md`、`waza-guide.md`                   |
| 記法部品                    | notation part          | `rulebook-authoring-standard.md`                                    |

### 5.4. 英語版がまだ無い参照先の章

次の章の名前は仮の訳である。参照先を訳すときに見出しをこれに合わせるか、参照の側を直す。

| 参照先                                    | 章の仮の訳                                                                                                                                                                         |
| ----------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `specdojo:specdojo-overview-guide`        | Roles of kata、What to read next by purpose                                                                                                                                        |
| `specdojo:schedule-design-guide`          | Division of responsibilities with the deliverable catalog                                                                                                                          |
| `specdojo:specdojo-config-reference`      | Keys of `repos`、Non-path keys of a project                                                                                                                                        |
| `specdojo:command-reference-exec`         | exec queue                                                                                                                                                                         |
| `specdojo:command-reference-deliverables` | watch / build                                                                                                                                                                      |
| `specdojo:id-and-file-naming-standard`    | IDs of kata documents、local-id of kata documents、Mapping between document types and prefixes (updated)                                                                           |
| `specdojo:document-metadata-standard`     | Common principles、Context markers、Validation、Frontmatter template for generated files (`frontmatter_template`)、Revising and retiring documents and managing life cycle changes |
| `specdojo:deliverables-reference`         | Purpose、Main content（表の列名）                                                                                                                                                  |
| finalize の result のテンプレート 2 件    | Confirmation checklist、Targets to finalize、Finalization decision、Kata check                                                                                                     |

章を挙げずに文書だけを参照し、英語版がまだ無いものは次のとおり。

- `schedule-operation-guide`、`routine-operation-guide`、`orchestrator-skill-guide`、`directory-layout-reference`、`exec-human-finalize-recipe`
- 型の rulebook: `prj-scope`、`prj-success-criteria-and-acceptance-criteria`、`uis`、`dss`、`sysd-index`、`sysd`、`sf`、`ccd-mermaid`、`cdsd`、`ifx-api`、`nfr-security-safety`、`cbt-policy`、`cbt-contracts`

## 6. 関連ドキュメント

- [[specdojo:translation-standard|翻訳標準]]
- [[specdojo:use-case-guide|ユースケース別ガイド]]
- [[specdojo:waza-guide|技の全体ガイド]]
- [[specdojo:exec-human-finalize-standard|Human Finalize 実行標準]]
- [[specdojo:recipe-authoring-standard|Recipe 記述標準]]
- [[specdojo:rulebook-authoring-standard|Rulebook 記述標準]]
