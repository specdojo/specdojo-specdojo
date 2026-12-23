---
specdojo:
  id: prj-0001:pjr-3mbd-i18n-draft-translate-07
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
  registered_at: "2026-12-22T22:40:27Z"
  completed_at: "2026-12-23T06:50:55Z"
  conclusion: 第 07 組の英語版が feature/v0.20.0-i18n にそろった。
  derived_from:
    - PJR-CYHR
---

# PJR-3MBD draft の文書と型を英訳する（第 7 組／18）

## 1. 概要

draft の英訳のうち第 7 組の 17 件を、翻訳標準と用語集に従って英訳する

## 2. 入力

- 2026-12-23 に indie が、用語をそろえた後に draft の英訳を進めることを承認した
- 訳すのは opus、レビューは同じ組の別の項目で fable が行う

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。

- 次の 17 件の英語版が、下のパスにある。原文は cli の日本語版の同じ相対パスで、`specdojo.id` は原文と同じである。`translated_from` は今の形式（`locale`・`source_hash`・`date`）で、`status` は draft である。
  - `cli:docs/en/specdojo/templates/cdfd-uc-template.md`
  - `cli:docs/en/specdojo/rulebooks/cdr-rulebook.md`
  - `cli:docs/en/specdojo/samples/cdr-sample.md`
  - `cli:docs/en/specdojo/templates/cdr-template.md`
  - `cli:docs/en/specdojo/rulebooks/cdsd-rulebook.md`
  - `cli:docs/en/specdojo/samples/cdsd-sample.md`
  - `cli:docs/en/specdojo/rulebooks/clis-rulebook.md`
  - `cli:docs/en/specdojo/samples/clis-sample.md`
  - `cli:docs/en/specdojo/recipes/cnd-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/cnd-rulebook.md`
  - `cli:docs/en/specdojo/samples/cnd-sample.md`
  - `cli:docs/en/specdojo/templates/cnd-template.md`
  - `cli:docs/en/specdojo/rulebooks/cnd-mermaid-rulebook.md`
  - `cli:docs/en/specdojo/rulebooks/cop-rulebook.md`
  - `cli:docs/en/specdojo/samples/cop-sample.md`
  - `cli:docs/en/specdojo/rulebooks/cop-index-rulebook.md`
  - `cli:docs/en/specdojo/samples/cop-index-sample.md`
- 翻訳標準と用語集（場所は下の「変えない」の項目）に従っている。
- 本文・表・図のラベル・例のどこにも、日本語が残っていない。原文の日本語をそのまま示す必要がある箇所だけは残してよく、対応結果に理由を書く。用語集に無い語は、訳した上で、語・訳・場所を対応結果に書く（日本語のまま残さない）。
- 規則の強さ・条件・例外・数値・範囲が原文と同じである。「べき」でも、実行や完了を止める条件なら必須として訳す。
- 英語だけで読んで意味が通る。直訳で係り先や主語が分からない文が無い。
- 名前を挙げている章は、英語版がある参照先の見出しと同じ文字列である。参照先の英語版がまだ無いものは、一覧にして対応結果に書く。
- 対象の件数が多いので、対応結果は要点だけにし、1 件ずつの説明は書かない。
- 日本語の原文 `cli:docs/ja/` は変えない。翻訳標準 `cli:docs/ja/specdojo/standards/translation-standard.md` は変えない。用語集 `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` は変えない。用語集の完成例 `cli:docs/ja/specdojo/samples/gl-sample.yaml` は変えない。構造の検査 `cli:tests/docs/specdojo/translations.test.ts` は変えない。`CHANGELOG.md` は変えない。保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない（消せなかったものは、パスを申し送りに書けば残さなかったものとみなす）。
- 整形・lint と、構造の検査が通る。流せない検査は親の検証と orchestrator に任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。用語の警告の一覧は orchestrator が流して見る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                                                      | 担当                   | 状態 | メモ                                                                                  |
| --- | --------------------------------------------------------- | ---------------------- | ---- | ------------------------------------------------------------------------------------- |
| 1   | 第 7 組の 17 件を英訳する                                 | DEV                    | done | `cli:docs/en/specdojo/` に作成                                                        |
| 2   | 整形・lint と、日本語の残り・行数・リンクの行数を確かめる | DEV                    | done | `prettier` と `markdownlint` は通過                                                   |
| 3   | 構造の検査と用語の警告を確かめる                          | 親の検証・orchestrator | open | `specdojo-docs-lint translation-structure` は executor の環境で許可されず流せないため |

## 5. 対応結果

完了条件の 17 件を英訳した。`status` は draft、`translated_from` は今の原文の SHA-256 である。原文との行数の差は、足した `translated_from` と省いた英語名の行の分だけである。

日本語を残した箇所と理由:

- `cdr-sample` の `顧客台帳.つけ上限`: 参照先 `dmd-sample`（英語版なし）の項目を特定する値のため、英語の説明を添えて残した。
- `clis-rulebook` の `command-reference-exec#_1-実行する`: 参照先の英語版がまだ無く、変えるとリンクが切れるため残した。

用語集に無い語と訳:

| 語                             | 訳                                                       | 場所                             |
| ------------------------------ | -------------------------------------------------------- | -------------------------------- |
| コーディング規約               | coding conventions                                       | `cdr-*`                          |
| 参加単位                       | participating unit                                       | `cdfd-uc-template`               |
| 例外時の戻り                   | returns on exceptions                                    | `cdfd-uc-template`               |
| 管理単位                       | management unit                                          | `cdsd-*`                         |
| 照合表、転記用の表、読み合わせ | comparison sheet、copying sheet、read-through check      | `cop-sample`、`cop-index-sample` |
| 切替、切替日                   | switchover、switchover day                               | `cop-*`                          |
| 並行記録、正本切替             | parallel recording、switch of the authoritative source   | `cop-sample`、`cop-index-sample` |
| 最終棚卸                       | final stocktaking                                        | `cop-sample`、`cop-index-sample` |
| 判定点                         | decision point                                           | `cop-*`                          |
| 実施条件（事前完了条件）       | execution conditions (conditions to complete in advance) | `cop-*`                          |
| 連絡系統、周知                 | contact chain、announcement                              | `cop-*`                          |
| 重大度、復旧見込み             | severity、prospect of recovery                           | `cop-*`                          |
| 分冊                           | separate volume                                          | `cop-index-*`                    |

英語版がまだ無い参照先の章（英語版を作るときに見出しをそろえる）:

| 参照元             | 参照先の章                              | 使った訳                                 |
| ------------------ | --------------------------------------- | ---------------------------------------- |
| `cdfd-uc-template` | `cdfd-uc-rulebook` の「描き方の選択」   | Choosing how to draw                     |
| `cdfd-uc-template` | `cdfd-d2-rulebook` の「色と線の決まり」 | Rules for colors and lines（既訳と同じ） |
| `clis-rulebook`    | `command-reference-exec` の「実行する」 | Run（既訳と同じ）                        |

レビューで確かめてほしい点:

- `cop-*` の「完了条件」は切替の作業の段が済んだと言える条件のため、`completion condition` と訳した。用語の警告（`done criteria`）が出る見込みである。
- `cnd-mermaid-rulebook` の「短い日本語で書く」と `cdsd-rulebook` の「日本語の単数形を基本とし」は、規則を変えないよう `Japanese` のまま訳した。英語の成果物には合わず、`cnd-mermaid-rulebook` では英語にした表現例とも食い違う。原文の側を「文書の言語」などに直すかの判断が要る。
- `cop-index-rulebook` の `（本書のみ）` は、完成例と同じ “(this document only)” にした。

## 6. 関連ドキュメント

- [[specdojo:translation-standard|翻訳標準]]
- [[gl-kata|用語集（型の記述）]]
- [[gl-common|用語集（共通）]]
