---
specdojo:
  id: prj-0001:pjr-29ag-i18n-ready-translate-09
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
  registered_at: "2026-12-22T16:28:32Z"
  completed_at: "2026-12-22T20:28:11Z"
  conclusion: 第 09 組の英語版が feature/v0.20.0-i18n にそろった。
  derived_from:
    - PJR-CYHR
---

# PJR-29AG ready の文書と型を英訳する（第 9 組／12）

## 1. 概要

全件の英訳のうち第 9 組の 25 件を、翻訳標準と用語集に従って英訳する

## 2. 入力

- 2026-12-23 に indie が、英訳を順次進めるよう依頼した
- 訳すのは claude、レビューは同じ組の別の項目で codex が行う

## 3. 完了条件

cli の `feature/v0.20.0-i18n` の版を対象にする。

- 次の 25 件の英語版が、`cli:docs/en/` の同じ相対パス・同じ `specdojo.id` にある。`translated_from` は今の形式（`locale`・`source_hash`・`date`）で、`status` は draft である。
  - `cli:docs/ja/specdojo/samples/pm-plan-sample.md`
  - `cli:docs/ja/specdojo/templates/pm-plan-template.md`
  - `cli:docs/ja/specdojo/recipes/pm-quality-management-plan-recipe.md`
  - `cli:docs/ja/specdojo/rulebooks/pm-quality-management-plan-rulebook.md`
  - `cli:docs/ja/specdojo/samples/pm-quality-management-plan-sample.md`
  - `cli:docs/ja/specdojo/templates/pm-quality-management-plan-template.md`
  - `cli:docs/ja/specdojo/recipes/pm-raci-recipe.md`
  - `cli:docs/ja/specdojo/rulebooks/pm-raci-rulebook.md`
  - `cli:docs/ja/specdojo/samples/pm-raci-sample.md`
  - `cli:docs/ja/specdojo/templates/pm-raci-template.md`
  - `cli:docs/ja/specdojo/recipes/pm-roles-recipe.md`
  - `cli:docs/ja/specdojo/rulebooks/pm-roles-rulebook.md`
  - `cli:docs/ja/specdojo/recipes/prj-assumptions-constraints-dependencies-recipe.md`
  - `cli:docs/ja/specdojo/rulebooks/prj-assumptions-constraints-dependencies-rulebook.md`
  - `cli:docs/ja/specdojo/samples/prj-assumptions-constraints-dependencies-sample.md`
  - `cli:docs/ja/specdojo/templates/prj-assumptions-constraints-dependencies-template.md`
  - `cli:docs/ja/specdojo/recipes/prj-charter-recipe.md`
  - `cli:docs/ja/specdojo/rulebooks/prj-charter-rulebook.md`
  - `cli:docs/ja/specdojo/samples/prj-charter-sample.md`
  - `cli:docs/ja/specdojo/templates/prj-charter-template.md`
  - `cli:docs/ja/specdojo/recipes/prj-comparison-of-alternatives-recipe.md`
  - `cli:docs/ja/specdojo/rulebooks/prj-comparison-of-alternatives-rulebook.md`
  - `cli:docs/ja/specdojo/samples/prj-comparison-of-alternatives-sample.md`
  - `cli:docs/ja/specdojo/templates/prj-comparison-of-alternatives-template.md`
  - `cli:docs/ja/specdojo/recipes/prj-issues-and-approach-recipe.md`（古い方式の訳を、今の原文から訳し直す）
- 翻訳標準（`cli:docs/ja/specdojo/standards/translation-standard.md`）と用語集（`cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml`、完成例は `cli:docs/ja/specdojo/samples/gl-sample.yaml`）に従っている。
- 本文・表・図のラベル・例のどこにも、日本語が残っていない。原文の日本語をそのまま示す必要がある箇所だけは残してよく、対応結果に理由を書く。用語集に無い語は、訳した上で、語・訳・場所を対応結果に書く（日本語のまま残さない）。
- 規則の強さ・条件・例外・数値・範囲が原文と同じである。「べき」でも、実行や完了を止める条件なら必須として訳す。
- 英語だけで読んで意味が通る。直訳で係り先や主語が分からない文が無い。
- 名前を挙げている章は、英語版がある参照先の見出しと同じ文字列である。参照先の英語版がまだ無いものは、一覧にして対応結果に書く。
- 件数が多いので、対応結果は要点だけにし、1 件ずつの説明は書かない。
- 日本語の原文・用語集・翻訳標準・`CHANGELOG.md`・保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない。
- 整形・lint と、構造の検査（`cli:tests/docs/specdojo/translations.test.ts`、CLI が動かなければ親の検証に任せる）が通る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                             | 担当 | 状態 | メモ                                                                                                            |
| --- | -------------------------------- | ---- | ---- | --------------------------------------------------------------------------------------------------------------- |
| 1   | 25 件の英語版を作る              | DEV  | done | `cli:docs/en/specdojo/` の同じ相対パス。24 件は新規、`prj-issues-and-approach-recipe` は今の原文から訳し直した  |
| 2   | 原文と構造を突き合わせ、整形する | DEV  | done | 行数、wikilink のある行の数、`source_hash`、日本語の残りを確かめた。構造の検査（CLI・テスト）は親の検証に任せた |

## 5. 対応結果

- 完了条件の 25 件を、翻訳標準と用語集に従って英訳した。`status` は draft、`translated_from` は今の形式である。
- 残した日本語は 1 か所。`prj-comparison-of-alternatives-rulebook` の「ファイル命名・ID規則」にあるファイル名 `代替案比較.md` で、日本語名を使うときの名前そのものを定める規則のため、訳すと規則が変わる。
- 構造の検査 `translation-structure` は、sandbox で起動が許可されず実行していない。用語の warning も見ていない。

用語集に無く、訳語を決めた語は次のとおり。

| 語                                                                | 訳                                                                                                                        | 場所                                           |
| ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| 軽量・拡張プロファイル / 確認契機 / 逸脱時対応 / 起案・整理       | lightweight / extended profile / check trigger / response to deviation / drafting and organizing                          | `pm-plan`                                      |
| 継続（運用）負荷 / 継続ゲート / 対象版 / 欠測 / 長期滞留          | continuing burden / continuation gate / target version / missing measurement / long-held stock                            | `pm-plan-sample`・`pm-quality-management-plan` |
| 価値品質 / 成果物品質 / 再判定責任 / 期限付き例外                 | value quality / deliverable quality / responsibility for reassessment / time-limited exception                            | `pm-quality-management-plan`                   |
| 責任配置 / 責任衝突 / 判断停滞 / 専門支援                         | placement of responsibilities / conflict of responsibility / stalled decision / specialist support                        | `pm-raci`                                      |
| 採用集合 / 専任化 / 責務語彙 / 開発部長（悪い例）                 | adopted set / have a dedicated person / vocabulary of responsibilities / Head of Development                              | `pm-roles`                                     |
| 前提条件（章名）/ 受領・成立条件 / 逸脱のトリガー                 | Assumptions / condition for receipt and for holding / trigger of deviation                                                | `prj-assumptions-constraints-dependencies`     |
| 立ち上げ認可 / 認可しない範囲 / 承認責任 / 影響受容者 / 外部公開  | authorization to initiate / what is not authorized / accountability for approval / person affected / external publication | `prj-charter`                                  |
| 比較レイヤー / 必要能力 / 個別構築 / 未判定 / 一部採択 / 切り戻し | comparison layer / necessary capability / custom build / not assessed / partly adopted / switching back                   | `prj-comparison-of-alternatives`               |
| 業務・システム解決方式 / 操作模型 / 正式採用ゲート / 運用・保守性 | business and system solution method / operation mock-up / formal adoption gate / operability and maintainability          | `prj-comparison-of-alternatives`               |

「前提」は、前提・制約・依存関係の文書の章と種別では、文書の表題と合わせて用語集の別名 assumption を使い、憲章の「主要前提・制約」とその区分では premise を使った。

参照先の英語版がまだ無く、章名の訳を先に決めたものは次のとおり。参照先を訳すときに合わせる。

- `specdojo:people-and-organization-definition-standard`: “Responsibilities by file”、“Expanding owners into the schedule”
- `specdojo:prj-success-criteria-and-acceptance-criteria-sample`: “Assessment procedure and evidence”、“Exception conditions and unresolved matters”
- `specdojo:prj-scope-sample`: “Target business operations”、“Target system”、“Out of scope”、“Criteria for deciding boundaries”
- 表題だけを参照するもの: `specdojo:document-metadata-standard`、`specdojo:prj-stakeholder-register-sample`、`specdojo:pm-organization-sample`、`specdojo:pm-roles-sample`、`specdojo:pm-members-sample`、`specdojo:pm-communication-plan-sample`、`specdojo:pm-issue-log-sample`、`specdojo:pm-risk-register-sample`、`specdojo:pm-change-request-log-sample`、`specdojo:dct-index-sample`、`specdojo:dec-sample`

第 8 組（`PJR-RF5Z`）の `pm-plan-rulebook` は、本項目の `pm-plan-template` の見出しと章名をそろえる。

原文の側の論点（原文は変えていない）:

- `prj-comparison-of-alternatives-sample` のコストの判定基準は、現金支出と作業時間の両方が上限の 80% を超えて上限内に収まる場合が、どの段階にも当たらない。訳は原文どおりにした。
- `prj-charter-sample` は、相談先・利用者に「家族利用者」、ほかの完成例は「家族利用者代表」を使う。訳も family user と family user representative に分けたままにした。

残課題: 作業用に作った `tmp/check29ag.mjs`（2 行、commit の対象外）が project の worktree に残っている。削除のコマンドが許可されなかったため、親か人が消す。

## 6. 関連ドキュメント

- [[specdojo:translation-standard|翻訳標準]]
