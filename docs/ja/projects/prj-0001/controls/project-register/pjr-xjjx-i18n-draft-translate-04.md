---
specdojo:
  id: prj-0001:pjr-xjjx-i18n-draft-translate-04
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
  registered_at: "2026-12-22T22:40:11Z"
  completed_at: "2026-12-23T06:49:05Z"
  conclusion: 第 04 組の英語版が feature/v0.20.0-i18n にそろった。
  derived_from:
    - PJR-CYHR
---

# PJR-XJJX draft の文書と型を英訳する（第 4 組／18）

## 1. 概要

draft の英訳のうち第 4 組の 5 件を、翻訳標準と用語集に従って英訳する

## 2. 入力

- 2026-12-23 に indie が、用語をそろえた後に draft の英訳を進めることを承認した
- 訳すのは opus、レビューは同じ組の別の項目で fable が行う

- 作業用の一時ファイルは作らない。作って消せなかったときは、パスを申し送りに書けば「一時ファイルを残さない」を満たしたものとし、完了として報告してよい（orchestrator が消す）

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。

- 次の 5 件の英語版が、下のパスにある。原文は cli の日本語版の同じ相対パスで、`specdojo.id` は原文と同じである。`translated_from` は今の形式（`locale`・`source_hash`・`date`）で、`status` は draft である。
  - `cli:docs/en/specdojo/guides/record-event-versioning-guide.md`
  - `cli:docs/en/specdojo/guides/remote-host-development-guide.md`
  - `cli:docs/en/specdojo/references/skill-reference.md`
  - `cli:docs/en/specdojo/references/specdojo-config-reference.md`
  - `cli:docs/en/specdojo/philosophy/specdojo-philosophy.md`
- 翻訳標準と用語集（場所は下の「変えない」の項目）に従っている。
- 本文・表・図のラベル・例のどこにも、日本語が残っていない。原文の日本語をそのまま示す必要がある箇所だけは残してよく、対応結果に理由を書く。用語集に無い語は、訳した上で、語・訳・場所を対応結果に書く（日本語のまま残さない）。
- 規則の強さ・条件・例外・数値・範囲が原文と同じである。「べき」でも、実行や完了を止める条件なら必須として訳す。
- 英語だけで読んで意味が通る。直訳で係り先や主語が分からない文が無い。
- 名前を挙げている章は、英語版がある参照先の見出しと同じ文字列である。参照先の英語版がまだ無いものは、一覧にして対応結果に書く。
- 対象の件数が多いので、対応結果は要点だけにし、1 件ずつの説明は書かない。
- 日本語の原文 `cli:docs/ja/` は変えない。翻訳標準 `cli:docs/ja/specdojo/standards/translation-standard.md` は変えない。用語集 `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` は変えない。用語集の完成例 `cli:docs/ja/specdojo/samples/gl-sample.yaml` は変えない。構造の検査 `cli:tests/docs/specdojo/translations.test.ts` は変えない。`CHANGELOG.md` は変えない。保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない（消せなかったものは、パスを申し送りに書けば残さなかったものとみなす）。
- 整形・lint と、構造の検査が通る。流せない検査は親の検証と orchestrator に任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。用語の警告の一覧は orchestrator が流して見る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                                            |
| --- | -------------------------------------------- | ---- | ---- | --------------------------------------------------------------- |
| 1   | 対象 5 件を英訳する                          | DEV  | done | `cli:docs/en/specdojo/` の同じ相対パスに新規作成                |
| 2   | 整形し、原文と行・表・コード・リンクを比べる | DEV  | done | 構造の検査のコマンドは executor が流せず、親の検証に任せる      |
| 3   | 用語の警告の一覧を流して確かめる             | PM   | open | 完了条件のとおり orchestrator が行うため、executor は実行しない |

## 5. 対応結果

完了条件の 5 件を英訳した。行数・表・コードブロック・リンク先は `diff` と `grep` で原文と比べ、食い違いは無かった。`specdojo-docs-lint translation-structure` は executor の権限で流せなかったため、構造の error は親の検証（`cli:test-docs`）で確かめる。一時ファイルは作っていない。

### 5.1. 日本語を残した箇所

`specdojo-philosophy.md` の 3 行だけに残した。日本語名（`継続的仕様工学`）、愛称（`Spec道`）、日本語の定義の文、読み方、日本語の文書での初出の書き方で、日本語の表記そのものを示すためである。

### 5.2. 用語集に無い語の訳

| 語                           | 訳                                      | 場所                               |
| ---------------------------- | --------------------------------------- | ---------------------------------- |
| 理解の負債                   | comprehension debt                      | `specdojo-philosophy.md`           |
| 継続的仕様工学               | Continuous Specification Engineering    | `specdojo-philosophy.md`           |
| 記して・形にして・磨き続ける | Record / Give it form / Keep sharpening | `specdojo-philosophy.md`           |
| 評定                         | grading                                 | `specdojo-philosophy.md`           |
| 常時稼働ホスト               | always-on host                          | `remote-host-development-guide.md` |
| 作業端末                     | work terminal                           | `remote-host-development-guide.md` |
| 昔の形の読み替え             | reading old formats                     | `record-event-versioning-guide.md` |
| 移行のお知らせ               | migration notice                        | `record-event-versioning-guide.md` |
| 配布原本                     | distributed original                    | `skill-reference.md`               |
| 主の作業ツリー               | main working tree                       | `specdojo-config-reference.md`     |
| 専用 worktree                | dedicated worktree                      | `specdojo-config-reference.md`     |
| 統括の project               | coordinator project                     | `specdojo-config-reference.md`     |
| 別名（設定の）               | alias                                   | `specdojo-config-reference.md`     |
| ローカル設定                 | local settings                          | `specdojo-config-reference.md`     |

### 5.3. 英語版がまだ無い参照先

章の名前は仮の訳である。参照先を訳すときに、見出しをこの文字列にそろえるか、訳文を直す。

- `command-reference-setup`: `Migration notices (notice)`、`doctor`、`devcontainer`、`devcontainer scaffold`
- `command-reference-exec`: `routine`
- `command-reference-orchestrator`: `guarded-push`
- `timeline-design-guide`: 章の指定は無い。表示名は Guide to Migrating from Timeline とした
- `CHANGELOG.md` の「移行の注意」は、既存の英語版と同じ Migration notes とした

### 5.4. 残課題

- 範囲外の既存の英語版で、表示名が今回のタイトルと違う。`quick-start-guide.md` は Always-on Host Development Guide (Japanese) と書くが、訳した H1 は Always-On Host Operation Guide である。`timeline-design-guide` の表示名も、既存の英語版の中で 2 通りある。

## 6. 関連ドキュメント

- [[specdojo:translation-standard|翻訳標準]]
- [[gl-common|用語集（共通）]]
- [[gl-kata|用語集（型の記述）]]
