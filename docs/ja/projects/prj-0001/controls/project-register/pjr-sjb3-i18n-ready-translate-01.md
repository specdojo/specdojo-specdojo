---
specdojo:
  id: prj-0001:pjr-sjb3-i18n-ready-translate-01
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
  registered_at: "2026-12-22T16:27:56Z"
  completed_at: "2026-12-22T20:23:04Z"
  conclusion: 第 01 組の英語版が feature/v0.20.0-i18n にそろった。
  derived_from:
    - PJR-CYHR
---

# PJR-SJB3 ready の文書と型を英訳する（第 1 組／12）

## 1. 概要

全件の英訳のうち第 1 組の 4 件を、翻訳標準と用語集に従って英訳する

## 2. 入力

- 2026-12-23 に indie が、英訳を順次進めるよう依頼した
- 訳すのは claude、レビューは同じ組の別の項目で codex が行う

## 3. 完了条件

cli の `feature/v0.20.0-i18n` の版を対象にする。

- 次の 4 件の英語版が、`cli:docs/en/` の同じ相対パス・同じ `specdojo.id` にある。`translated_from` は今の形式（`locale`・`source_hash`・`date`）で、`status` は draft である。
  - `cli:docs/ja/specdojo/guides/branch-workflow-guide.md`
  - `cli:docs/ja/specdojo/guides/civic-tech-starter-guide.md`（古い方式の訳を、今の原文から訳し直す）
  - `cli:docs/ja/specdojo/guides/docs-editing-guide.md`
  - `cli:docs/ja/specdojo/guides/docs-structure-guide.md`
- 翻訳標準（`cli:docs/ja/specdojo/standards/translation-standard.md`）と用語集（`cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml`、完成例は `cli:docs/ja/specdojo/samples/gl-sample.yaml`）に従っている。
- 本文・表・図のラベル・例のどこにも、日本語が残っていない。原文の日本語をそのまま示す必要がある箇所だけは残してよく、対応結果に理由を書く。用語集に無い語は、訳した上で、語・訳・場所を対応結果に書く（日本語のまま残さない）。
- 規則の強さ・条件・例外・数値・範囲が原文と同じである。「べき」でも、実行や完了を止める条件なら必須として訳す。
- 英語だけで読んで意味が通る。直訳で係り先や主語が分からない文が無い。
- 名前を挙げている章は、英語版がある参照先の見出しと同じ文字列である。参照先の英語版がまだ無いものは、一覧にして対応結果に書く。
- 件数が多いので、対応結果は要点だけにし、1 件ずつの説明は書かない。
- 日本語の原文・用語集・翻訳標準・`CHANGELOG.md`・保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない。
- 整形・lint と、構造の検査（`cli:tests/docs/specdojo/translations.test.ts`、CLI が動かなければ親の検証に任せる）が通る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                         | 担当 | 状態 | メモ                                         |
| --- | ---------------------------- | ---- | ---- | -------------------------------------------- |
| 1   | 4 件を今の原文から英訳する   | DEV  | done | civic-tech-starter-guide は全文を訳し直した  |
| 2   | 原文と構造を照合し、整形する | DEV  | done | 構造の検査の CLI は親の `test:docs` に任せる |

## 5. 対応結果

第 1 組の 4 件の英語版を `cli:docs/en/specdojo/guides/` に置いた。`translated_from` は今の形式、`status` は draft である。

### 5.1. 検証

- 整形と markdownlint は通った。
- 見出しの番号と階層、wikilink の ID と回数、表の行の総数が 4 件とも原文と一致することを、grep と diff で照合した。日本語を含まない行も照合し、食い違った 1 行（次の節）を直した。
- `translations.test.ts` と、用語の warning を出す `translation-structure` は、実行に承認が要り流していない。error は親の `test:docs` が確かめる。用語の warning は未確認である。

### 5.2. 残した日本語の文字

- `docs-structure-guide.md` のディレクトリの図の `# Schedule（sch-*.yaml）` は、全角の括弧を残した。構造の検査が、かなと漢字の無いコードの行に原文との完全一致を求めるためである。かなと漢字は 4 件のどこにも無い。

### 5.3. 用語集に無い語の訳

| 語                      | 訳                                    | 場所                                                          |
| ----------------------- | ------------------------------------- | ------------------------------------------------------------- |
| 単独運用                | solo operation                        | branch-workflow-guide                                         |
| 複数人・複数 actor 運用 | multi-person or multi-actor operation | branch-workflow-guide                                         |
| 本体の作業ツリー        | main working tree                     | branch-workflow-guide                                         |
| 記帳の commit           | recording commit                      | branch-workflow-guide、docs-editing-guide                     |
| 同一リポジトリ構成      | single-repository setup               | docs-structure-guide                                          |
| 横断ドキュメント        | cross-cutting documents               | docs-structure-guide                                          |
| 配布物                  | distribution                          | branch-workflow-guide、docs-structure-guide                   |
| 理解の負債              | comprehension debt                    | civic-tech-starter-guide                                      |
| 入門の型の組            | starter kata set                      | civic-tech-starter-guide                                      |
| 当事者                  | affected people                       | civic-tech-starter-guide                                      |
| 確認状態                | verification status                   | civic-tech-starter-guide                                      |
| 目印                    | marker                                | civic-tech-starter-guide                                      |
| 復元（文書を起こす）    | reconstruction                        | civic-tech-starter-guide（用語集の restoration とは別の意味） |

### 5.4. 英語版がまだ無い参照先の見出し

次は仮の訳である。参照先を訳すときに、見出しをこの文字列にそろえるか、こちらを直す。

| 参照先                         | 見出しの訳                                                                                                                                                                                                                |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| git-branching-standard         | Required conditions by scale of operation / Start of applying the promotion method / Approval gates and conditions for enforcing a PR / Permanent working tree for each project / Branches in a separate-repository setup |
| exec-worktree-guide            | merge                                                                                                                                                                                                                     |
| schedule-operation-guide       | Recording execution records                                                                                                                                                                                               |
| multi-repository-guide         | Boundaries of the current implementation / Traceability through results / Failure and resumption of integrating multiple repositories                                                                                     |
| specdojo-config-reference      | Keys of `external_projects` / Keys of `repos` / Local settings / Wikilinks across repositories / Including documents in the documentation site                                                                            |
| id-and-file-naming-standard    | Range in which an ID is unique / ID policy for multilingual documents (language scope) / Project-related documents / Moving to the `trash` directory                                                                      |
| specdojo-overview-guide        | From deliverables to execution management                                                                                                                                                                                 |
| plan-result-lifecycle-guide    | List of record locations and names                                                                                                                                                                                        |
| directory-layout-reference     | Structure of project documents / Structure of product documents                                                                                                                                                           |
| specdojo-philosophy            | What is comprehension debt?                                                                                                                                                                                               |
| document-metadata-standard     | Context markers                                                                                                                                                                                                           |
| command-reference-orchestrator | guarded-push（節の名前）                                                                                                                                                                                                  |
| command-reference-register     | `register add`                                                                                                                                                                                                            |
| command-reference-exec         | `exec run`                                                                                                                                                                                                                |
| command-reference-deliverables | `index stale-translations`                                                                                                                                                                                                |
| `CHANGELOG.md`（日本語だけ）   | Migration notes（原文は「移行の注意」）                                                                                                                                                                                   |

### 5.5. 残課題

- project の worktree の `tmp/` に、照合に使った `a.txt`・`b.txt` と空の `gl.mjs` が残っている。削除に承認が要り消せなかった。commit の対象外だが、オーケストレーターによる削除が要る。

## 6. 関連ドキュメント

- [[prj-0001:pjr-cyhr-i18n-docs-and-kata]]: 親の epic
- [[prj-0001:pjr-g3ad-i18n-ready-review-01]]: 同じ組のレビュー
- [[specdojo:translation-standard|翻訳標準]]: 訳語と構造の決まり
