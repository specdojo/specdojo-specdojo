---
specdojo:
  id: prj-0001:pjr-1965-i18n-draft-translate-01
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
  registered_at: "2026-12-22T22:39:52Z"
  completed_at: "2026-12-23T06:47:12Z"
  conclusion: 第 01 組の英語版が feature/v0.20.0-i18n にそろった。
  derived_from:
    - PJR-CYHR
---

# PJR-1965 draft の文書と型を英訳する（第 1 組／18）

## 1. 概要

draft の英訳のうち第 1 組の 5 件を、翻訳標準と用語集に従って英訳する

## 2. 入力

- 2026-12-23 に indie が、用語をそろえた後に draft の英訳を進めることを承認した
- 訳すのは opus、レビューは同じ組の別の項目で fable が行う

## 3. 完了条件

cli の `feature/v0.20.0-i18n` の版を対象にする。

- 次の 5 件の英語版が、`cli:docs/en/` の同じ相対パス・同じ `specdojo.id` にある。`translated_from` は今の形式（`locale`・`source_hash`・`date`）で、`status` は draft である。
  - `cli:docs/ja/specdojo/standards/document-metadata-standard.md`
  - `cli:docs/ja/specdojo/standards/git-branching-standard.md`
  - `cli:docs/ja/specdojo/standards/guide-authoring-standard.md`
  - `cli:docs/ja/specdojo/standards/id-and-file-naming-standard.md`
  - `cli:docs/ja/specdojo/standards/job-definition-standard.md`
- 翻訳標準（`cli:docs/ja/specdojo/standards/translation-standard.md`）と用語集（`cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml`、完成例は `cli:docs/ja/specdojo/samples/gl-sample.yaml`）に従っている。
- 本文・表・図のラベル・例のどこにも、日本語が残っていない。原文の日本語をそのまま示す必要がある箇所だけは残してよく、対応結果に理由を書く。用語集に無い語は、訳した上で、語・訳・場所を対応結果に書く（日本語のまま残さない）。
- 規則の強さ・条件・例外・数値・範囲が原文と同じである。「べき」でも、実行や完了を止める条件なら必須として訳す。
- 英語だけで読んで意味が通る。直訳で係り先や主語が分からない文が無い。
- 名前を挙げている章は、英語版がある参照先の見出しと同じ文字列である。参照先の英語版がまだ無いものは、一覧にして対応結果に書く。
- 対象の件数が多いので、対応結果は要点だけにし、1 件ずつの説明は書かない。
- 日本語の原文・用語集・翻訳標準・`CHANGELOG.md`・保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない。
- 整形・lint と、構造の検査（`cli:tests/docs/specdojo/translations.test.ts`、CLI が動かなければ親の検証に任せる）が通る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                                                                      |
| --- | -------------------------------------------- | ---- | ---- | ----------------------------------------------------------------------------------------- |
| 1   | 標準 5 件を英訳する                          | DEV  | done | `cli:docs/en/specdojo/standards/` に 5 件を新規作成                                       |
| 2   | 原文との構造・リンク・日本語の残りを照合する | DEV  | done | 行数・表の行数・リンクの回数を grep で照合。構造の検査は CLI を起動できず親の検証に任せる |

## 5. 対応結果

完了条件の 5 件の英語版を、`status: draft` で `cli:docs/en/specdojo/standards/` に作った。`specdojo-docs-lint translation-structure` は executor から起動できなかったため、error と用語の warning は確かめていない。error は親の検証の `test:docs` で確かめる。

### 5.1. 日本語を残した箇所

`id-and-file-naming-standard.md` だけに残し、どれも英語の説明を添えた。

- 日本語ファイル名の実例と接尾辞 `-共通`: 日本語ファイル名の規則の例そのものであるため。
- `Term mapping table` と `Mapping between main English terms and Japanese terms` の日本語の用語: 英語と日本語の対応を示すことが目的であるため。

### 5.2. 用語集に無い語

| 語                                        | 訳                                                | 場所                          |
| ----------------------------------------- | ------------------------------------------------- | ----------------------------- |
| レビュー単位                              | review unit                                       | `git-branching-standard`      |
| 単独運用 / 複数人運用 / 複数 actor 運用   | solo / multi-person / multi-actor operation       | `git-branching-standard`      |
| sync ブランチ                             | sync branch                                       | `git-branching-standard`      |
| 3層の変更経路                             | three layers of change paths                      | `git-branching-standard`      |
| 防護柵                                    | guardrail                                         | `git-branching-standard`      |
| 職務分離                                  | segregation of duties                             | `git-branching-standard`      |
| 文脈の目印                                | context marker                                    | `document-metadata-standard`  |
| 生成時プレースホルダ / 記入プレースホルダ | generation-time placeholder / fill-in placeholder | `document-metadata-standard`  |
| 導入ブロック                              | introduction block                                | `guide-authoring-standard`    |
| 正規ID / ローカル参照                     | canonical ID / local reference                    | `id-and-file-naming-standard` |
| 言語中立 / 言語スコープ                   | language-neutral / language scope                 | `id-and-file-naming-standard` |
| 実行枠                                    | execution slot                                    | `job-definition-standard`     |
| 凍結                                      | freeze                                            | `job-definition-standard`     |

guide の導入ブロックの「対象読者」は、用語集の `intended readers` ではなく、既存の英語版 guide のラベル `Audience` に合わせた。

### 5.3. 英語版がまだ無い参照先

章の名前は、既存の英語版が使う訳に合わせた。英語版ができたら、見出しと照合する。

| 参照先                                                                                                                          | 挙げた章                                    |
| ------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| `reference-authoring-standard`、`standard-authoring-standard`、`philosophy-authoring-standard`                                  | `Frontmatter conventions`                   |
| `specdojo-config-reference`                                                                                                     | “Keys of `repos`”、“Local settings”、`sync` |
| `command-reference-deliverables`                                                                                                | `index stale-translations`                  |
| `command-reference-grade`                                                                                                       | `grade`                                     |
| `command-reference-exec`                                                                                                        | `job`                                       |
| `template-authoring-standard`、`cdr-rulebook`、`needs-to-implementation-philosophy`、`job-sequence-guide`、`sysd-job-execution` | 章の指定なし                                |

Markdown リンクで参照する未訳の標準 4 件と `guide-content.schema.yaml` は、リンク切れを避けるため `docs/ja/` の側を指した。英語版ができたら `docs/en/` の側へ替える。

### 5.4. 残課題

- `cli:docs/en/specdojo/rulebooks/prj-overview-rulebook.md` は、メタ情報標準の章を “Document revision and retirement, and life cycle change management” と呼ぶ。見出しは `rulebook-authoring-standard` の呼び方 “Revising and retiring documents and managing life cycle changes” に合わせたため、この 1 件だけ一致しない。範囲の外なので直していない。
- `git-branching-standard` の commit メッセージの例は、翻訳標準の「コードブロックの日本語の行は訳す」に従って英語にした。本文の「要約は日本語で書く」と見た目が食い違うため、レビューで扱いを確かめる。

- 作業用の `tmp/t1965/terms.mjs`（用語の抽出用、未実行）が task worktree に残っている。executor から削除の許可が出なかった。`tmp/` は commit の対象外だが、worktree を残す場合は手で消す。

## 6. 関連ドキュメント

- [[specdojo:translation-standard|翻訳標準]]
- [[gl-kata|用語集（型の記述）]]
- [[gl-common|用語集（共通）]]
