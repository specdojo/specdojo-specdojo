---
specdojo:
  id: prj-0001:pjr-rf5z-i18n-ready-translate-08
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
  registered_at: "2026-12-22T16:28:27Z"
  completed_at: "2026-12-22T20:27:31Z"
  conclusion: 第 08 組の英語版が feature/v0.20.0-i18n にそろった。
  derived_from:
    - PJR-CYHR
---

# PJR-RF5Z ready の文書と型を英訳する（第 8 組／12）

## 1. 概要

全件の英訳のうち第 8 組の 39 件を、翻訳標準と用語集に従って英訳する

## 2. 入力

- 2026-12-23 に indie が、英訳を順次進めるよう依頼した
- 訳すのは claude、レビューは同じ組の別の項目で codex が行う

## 3. 完了条件

cli の `feature/v0.20.0-i18n` の版を対象にする。

- 次の 39 件の英語版が、`cli:docs/en/` の同じ相対パス・同じ `specdojo.id` にある。`translated_from` は今の形式（`locale`・`source_hash`・`date`）で、`status` は draft である。
  - `cli:docs/ja/specdojo/rulebooks/dct-index-rulebook.md`
  - `cli:docs/ja/specdojo/recipes/exec-human-finalize-recipe.md`
  - `cli:docs/ja/specdojo/recipes/ifd-recipe.md`
  - `cli:docs/ja/specdojo/samples/ifd-sample.md`
  - `cli:docs/ja/specdojo/templates/ifd-template.md`
  - `cli:docs/ja/specdojo/rulebooks/ifd-mermaid-rulebook.md`
  - `cli:docs/ja/specdojo/recipes/ifx-cmd-recipe.md`
  - `cli:docs/ja/specdojo/rulebooks/ifx-file-rulebook.md`
  - `cli:docs/ja/specdojo/recipes/ifx-index-recipe.md`
  - `cli:docs/ja/specdojo/rulebooks/ifx-index-rulebook.md`
  - `cli:docs/ja/specdojo/templates/pjr-change-request-template.md`（古い方式の訳を、今の原文から訳し直す）
  - `cli:docs/ja/specdojo/templates/pjr-decision-template.md`（古い方式の訳を、今の原文から訳し直す）
  - `cli:docs/ja/specdojo/templates/pjr-dependent-items-template.md`（古い方式の訳を、今の原文から訳し直す）
  - `cli:docs/ja/specdojo/templates/pjr-derived-items-template.md`（古い方式の訳を、今の原文から訳し直す）
  - `cli:docs/ja/specdojo/templates/pjr-epic-template.md`（古い方式の訳を、今の原文から訳し直す）
  - `cli:docs/ja/specdojo/templates/pjr-epic-items-template.md`（古い方式の訳を、今の原文から訳し直す）
  - `cli:docs/ja/specdojo/templates/pjr-handoff-template.md`（古い方式の訳を、今の原文から訳し直す）
  - `cli:docs/ja/specdojo/templates/pjr-handoffs-template.md`（古い方式の訳を、今の原文から訳し直す）
  - `cli:docs/ja/specdojo/templates/pjr-index-template.md`（古い方式の訳を、今の原文から訳し直す）
  - `cli:docs/ja/specdojo/templates/pjr-issue-template.md`（古い方式の訳を、今の原文から訳し直す）
  - `cli:docs/ja/specdojo/templates/pjr-note-template.md`（古い方式の訳を、今の原文から訳し直す）
  - `cli:docs/ja/specdojo/templates/pjr-question-template.md`（古い方式の訳を、今の原文から訳し直す）
  - `cli:docs/ja/specdojo/templates/pjr-risk-template.md`（古い方式の訳を、今の原文から訳し直す）
  - `cli:docs/ja/specdojo/templates/pjr-todo-template.md`（古い方式の訳を、今の原文から訳し直す）
  - `cli:docs/ja/specdojo/templates/pjr-views-by-owner-template.md`（古い方式の訳を、今の原文から訳し直す）
  - `cli:docs/ja/specdojo/templates/pjr-views-by-priority-template.md`（古い方式の訳を、今の原文から訳し直す）
  - `cli:docs/ja/specdojo/templates/pjr-views-by-status-template.md`（古い方式の訳を、今の原文から訳し直す）
  - `cli:docs/ja/specdojo/recipes/pm-communication-plan-recipe.md`
  - `cli:docs/ja/specdojo/rulebooks/pm-communication-plan-rulebook.md`
  - `cli:docs/ja/specdojo/samples/pm-communication-plan-sample.md`
  - `cli:docs/ja/specdojo/templates/pm-communication-plan-template.md`
  - `cli:docs/ja/specdojo/recipes/pm-members-recipe.md`
  - `cli:docs/ja/specdojo/rulebooks/pm-members-rulebook.md`
  - `cli:docs/ja/specdojo/recipes/pm-organization-recipe.md`
  - `cli:docs/ja/specdojo/rulebooks/pm-organization-rulebook.md`
  - `cli:docs/ja/specdojo/samples/pm-organization-sample.md`
  - `cli:docs/ja/specdojo/templates/pm-organization-template.md`
  - `cli:docs/ja/specdojo/recipes/pm-plan-recipe.md`
  - `cli:docs/ja/specdojo/rulebooks/pm-plan-rulebook.md`
- 翻訳標準（`cli:docs/ja/specdojo/standards/translation-standard.md`）と用語集（`cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml`、完成例は `cli:docs/ja/specdojo/samples/gl-sample.yaml`）に従っている。
- 本文・表・図のラベル・例のどこにも、日本語が残っていない。原文の日本語をそのまま示す必要がある箇所だけは残してよく、対応結果に理由を書く。用語集に無い語は、訳した上で、語・訳・場所を対応結果に書く（日本語のまま残さない）。
- 規則の強さ・条件・例外・数値・範囲が原文と同じである。「べき」でも、実行や完了を止める条件なら必須として訳す。
- 英語だけで読んで意味が通る。直訳で係り先や主語が分からない文が無い。
- 名前を挙げている章は、英語版がある参照先の見出しと同じ文字列である。参照先の英語版がまだ無いものは、一覧にして対応結果に書く。
- 件数が多いので、対応結果は要点だけにし、1 件ずつの説明は書かない。
- 日本語の原文・用語集・翻訳標準・`CHANGELOG.md`・保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない。
- 整形・lint と、構造の検査（`cli:tests/docs/specdojo/translations.test.ts`、CLI が動かなければ親の検証に任せる）が通る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                             | 担当 | 状態 | メモ                                                                                                                                                                 |
| --- | -------------------------------- | ---- | ---- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 39 件の英語版を作る              | DEV  | done | `cli:docs/en/specdojo/` の同じ相対パス。22 件は新規、`pjr-*` の 17 件は今の原文から訳し直した                                                                        |
| 2   | 原文と構造を突き合わせ、整形する | DEV  | done | 行数、見出しと表の行の数、wikilink のある行の数、`source_hash`、日本語の残りを確かめ、Prettier と markdownlint を通した。構造の検査（CLI・テスト）は親の検証に任せた |

## 5. 対応結果

- 完了条件の 39 件を、翻訳標準と用語集に従って英訳した。`status` は draft、`translated_from` は今の形式である。
- 構造の検査 `translation-structure` は、sandbox で起動が許可されず実行していない。用語の warning も見ていない。
- 残した日本語は次の 2 か所。`ifx-index.schema.yaml` が値を日本語で定めているため、訳すと schema に合わなくなる。英語の意味を括弧で添えた。
  - `ifx-index-rulebook`: `kind` の `ファイル`・`メッセージ`・`コマンド` と、`format` の `その他`
  - `ifx-file-rulebook`: `kind: ファイル`

用語集に無く、訳語を決めた語は次のとおり。

| 語                                                             | 訳                                                                                                                       | 場所                           |
| -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------ |
| 上位構成図 / 論理ゾーン / 代替配置 / 到達条件 / 利用入口ゾーン | higher-level structure diagram / logical zone / alternative placement / reachability conditions / entry zone             | `ifd`                          |
| 持ち出し / 保全・復元処理 / 画面提供サービス / 店頭操作端末    | taking information out / backup and restoration process / screen delivery service / in-shop operation device             | `ifd`                          |
| 連携単位 / 発生条件 / 詳細契約 / 受け渡し手段 / 利用枠         | unit of integration / conditions for occurrence / detailed contract / means of transfer / usage quota                    | `ifx-*`                        |
| 外部コマンド連携仕様 / 未判定 / 表示ページ / 探索単位          | external command integration specification / not assessed / display page / unit of searching                             | `ifx-*`・`dct-index-rulebook`  |
| コミュニケーション機会 / 情報要求 / 判断経路 / 転記する        | communication occasion / information need / decision path / copy                                                         | `pm-communication-plan`        |
| 停止連絡 / 店頭告知 / 切替開始日 / 限定共有                    | notice of stopping / announcement in the shop / start date of the switch / limited sharing                               | `pm-communication-plan-sample` |
| 人間名簿 / 安定識別子 / 合成名簿                               | human member roster / stable identifier / combined roster                                                                | `pm-members`                   |
| 責任領域 / 専任配置 / 参加負荷 / 専門支援                      | area of responsibility / assignment of a dedicated person / participation burden / specialist support                    | `pm-organization`              |
| 確認契機 / 逸脱時対応 / 継続運用負荷 / 負荷転嫁 / 追従タスク   | check trigger / response to deviation / burden of continuing operation / shifting the burden / consequential update task | `pm-plan`                      |
| 台帳ビュー / 派生関係 / 実行依存 / 引き継ぎ / 受け取り待ち     | register view / derivation / execution dependency / handoff / waiting to be received                                     | `pjr-*`                        |

参照先の英語版がまだ無いものは次のとおり。参照先を訳すときに合わせる。

- 章名の訳を先に決めたもの: `specdojo:command-reference-deliverables` の “catalog / deliverable”
- 表題だけを参照するもの: `specdojo:document-metadata-standard`、`specdojo:people-and-organization-definition-standard`、`specdojo:cnd-sample`、`specdojo:clis-sample`、`specdojo:ifx-api-rulebook`、`specdojo:ifx-cmd-rulebook`、`specdojo:prj-stakeholder-register-sample`、`specdojo:pm-roles-sample`、`specdojo:pm-members-sample`、`specdojo:pm-issue-log-sample`、`specdojo:pm-risk-register-sample`、`specdojo:pm-change-request-log-sample`

原文・CLI の側の論点（どれも変えていない）:

- `ifx-index.schema.yaml` の値が日本語のため、英語の利用者も日本語の値を書くことになる。
- `ifx-file-rulebook` の `format`・`transport.method`・`frequency` の値は、定める schema が無いため訳した。日本語の完成例は日本語の値のままである。
- `dct-index-rulebook` の `name` と `ifx-file-rulebook` の `title` は「日本語名」と定めている。訳は原文どおりにした。
- `ifx-file-rulebook` の原文は章番号で参照する箇所がある。英語版は章の表題で参照した。
- `exec-human-finalize-recipe` の `judgement` の値は `Approved`・`Sent back` と訳した。result の template の英語版ができたら合わせる。
- 登録項目の「ステータス」は、`pjr-rulebook` の英語版に合わせて Status とした。CLI の英語表示（`cli:src/register/messages/en.ts` の `column.status`）は State のままで、食い違っている。

## 6. 関連ドキュメント

- [[specdojo:translation-standard|翻訳標準]]
