---
specdojo:
  id: prj-0001:pjr-fsv4-i18n-ready-review-08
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
  registered_at: "2026-12-22T16:29:19Z"
  completed_at: "2026-12-22T20:27:51Z"
  conclusion: 第 08 組の英語版を Codex が原文と突き合わせて直し、feature/v0.20.0-i18n に入った。
  derived_from:
    - PJR-CYHR
---

# PJR-FSV4 ready の英語版を別の種類の agent がレビューする（第 8 組／12）

## 1. 概要

claude が訳した第 8 組の 39 件を、codex が原文との照合と英語だけの通読で確かめて直す

## 2. 入力

- レビューの手順は PJR-480W の対応結果の「全件に使うレビュー手順案」による
- 2026-12-23 に indie が、訳した agent と別の種類の agent によるレビューを提案した

## 3. 完了条件

第 8 組の英訳（同じ番号の「英訳する」の項目）が cli の `feature/v0.20.0-i18n` に入った後に行う。原文は `cli:docs/ja/` の同じパス。

- 次の 39 件の全文を、原文と 1 文ずつ（表はセルごと、図・コードは訳した行ごとに）照合し、主体・動作・強さ・条件・例外・数値・範囲の食い違いと、抜け・足しすぎを直してある。
  - `cli:docs/en/specdojo/rulebooks/dct-index-rulebook.md`
  - `cli:docs/en/specdojo/recipes/exec-human-finalize-recipe.md`
  - `cli:docs/en/specdojo/recipes/ifd-recipe.md`
  - `cli:docs/en/specdojo/samples/ifd-sample.md`
  - `cli:docs/en/specdojo/templates/ifd-template.md`
  - `cli:docs/en/specdojo/rulebooks/ifd-mermaid-rulebook.md`
  - `cli:docs/en/specdojo/recipes/ifx-cmd-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/ifx-file-rulebook.md`
  - `cli:docs/en/specdojo/recipes/ifx-index-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/ifx-index-rulebook.md`
  - `cli:docs/en/specdojo/templates/pjr-change-request-template.md`
  - `cli:docs/en/specdojo/templates/pjr-decision-template.md`
  - `cli:docs/en/specdojo/templates/pjr-dependent-items-template.md`
  - `cli:docs/en/specdojo/templates/pjr-derived-items-template.md`
  - `cli:docs/en/specdojo/templates/pjr-epic-template.md`
  - `cli:docs/en/specdojo/templates/pjr-epic-items-template.md`
  - `cli:docs/en/specdojo/templates/pjr-handoff-template.md`
  - `cli:docs/en/specdojo/templates/pjr-handoffs-template.md`
  - `cli:docs/en/specdojo/templates/pjr-index-template.md`
  - `cli:docs/en/specdojo/templates/pjr-issue-template.md`
  - `cli:docs/en/specdojo/templates/pjr-note-template.md`
  - `cli:docs/en/specdojo/templates/pjr-question-template.md`
  - `cli:docs/en/specdojo/templates/pjr-risk-template.md`
  - `cli:docs/en/specdojo/templates/pjr-todo-template.md`
  - `cli:docs/en/specdojo/templates/pjr-views-by-owner-template.md`
  - `cli:docs/en/specdojo/templates/pjr-views-by-priority-template.md`
  - `cli:docs/en/specdojo/templates/pjr-views-by-status-template.md`
  - `cli:docs/en/specdojo/recipes/pm-communication-plan-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/pm-communication-plan-rulebook.md`
  - `cli:docs/en/specdojo/samples/pm-communication-plan-sample.md`
  - `cli:docs/en/specdojo/templates/pm-communication-plan-template.md`
  - `cli:docs/en/specdojo/recipes/pm-members-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/pm-members-rulebook.md`
  - `cli:docs/en/specdojo/recipes/pm-organization-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/pm-organization-rulebook.md`
  - `cli:docs/en/specdojo/samples/pm-organization-sample.md`
  - `cli:docs/en/specdojo/templates/pm-organization-template.md`
  - `cli:docs/en/specdojo/recipes/pm-plan-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/pm-plan-rulebook.md`
- 原文を見ずに全文を英語だけで読み、意味が取れない・取り違える箇所を直し、直した差分を原文と照合し直してある。
- 日本語が残っていない。名前を挙げている章が、英語版のある参照先の見出しと同じである。訳語が用語集と翻訳標準に合っている。
- 意味・強さ・範囲の誤りは、原文・直す前・直した訳を対応結果の表に書く。読みやすさだけの直しは、文書ごとの件数だけでよい。
- 2 件以上の文書にある同じ種類の誤りは、翻訳標準か用語集に足す決まりの案として書く。原文の側の誤りや食い違いは、直さずに一覧に書く。
- 日本語の原文・用語集・翻訳標準・`CHANGELOG.md`・保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない。
- 整形・lint と、構造の検査（`cli:tests/docs/specdojo/translations.test.ts`、CLI が動かなければ親の検証に任せる）が通る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                             | 担当        | 状態 | メモ                                                                |
| --- | -------------------------------- | ----------- | ---- | ------------------------------------------------------------------- |
| 1   | 39 件の原文照合                  | DEV (codex) | done | 文単位、表セル、図・コードの訳した行を照合                          |
| 2   | 英語のみの通読と修正後の再照合   | DEV (codex) | done | 主体・条件・強さ・範囲と読みやすさを確認                            |
| 3   | 用語・章名・訳し残しの確認と記録 | DEV (codex) | done | 保持対象の値と未翻訳参照先を下記に記録                              |
| 4   | 整形・lint・構造検査             | DEV (codex) | done | executor の検査結果を evidence に記録。構造テストは親 runner が実行 |

## 5. 対応結果

### 5.1. レビュー範囲

claude が訳した第 8 組を codex がレビューした。開始時の CLI HEAD は `dd31f6c8a8cf458206a0d8514639596b831f8605`。先行英訳 PJR-RF5Z の commit `60efdfa` を含む runner のタスク用 worktree で作業した。

完了条件の 39 件を全文照合し、英語だけの通読、修正差分の原文との再照合を行った。表はセルごと、図・コードは訳した行ごとに、主体・動作・規則の強さ・条件・例外・数値・範囲と抜け・追加を確認した。次表は CLI の `docs/en/specdojo/` からの相対パス。読みやすさ件数は文章単位の修正数で、用語・値・参照名の修正を含まない。

| 対象                                          | 全文照合・英語通読 | 読みやすさのみの修正件数 | その他の修正         |
| --------------------------------------------- | ------------------ | ------------------------ | -------------------- |
| `rulebooks/dct-index-rulebook.md`             | 済                 | 0                        | 変更なし             |
| `recipes/exec-human-finalize-recipe.md`       | 済                 | 0                        | 値の保持             |
| `recipes/ifd-recipe.md`                       | 済                 | 1                        | 強さ・章名           |
| `samples/ifd-sample.md`                       | 済                 | 1                        | 用語                 |
| `templates/ifd-template.md`                   | 済                 | 0                        | 用語                 |
| `rulebooks/ifd-mermaid-rulebook.md`           | 済                 | 2                        | 章名                 |
| `recipes/ifx-cmd-recipe.md`                   | 済                 | 2                        | 変更なし             |
| `rulebooks/ifx-file-rulebook.md`              | 済                 | 0                        | 値の保持・意味・用語 |
| `recipes/ifx-index-recipe.md`                 | 済                 | 1                        | 変更なし             |
| `rulebooks/ifx-index-rulebook.md`             | 済                 | 0                        | 用語                 |
| `templates/pjr-change-request-template.md`    | 済                 | 0                        | 変更なし             |
| `templates/pjr-decision-template.md`          | 済                 | 0                        | 用語                 |
| `templates/pjr-dependent-items-template.md`   | 済                 | 0                        | 変更なし             |
| `templates/pjr-derived-items-template.md`     | 済                 | 0                        | 変更なし             |
| `templates/pjr-epic-template.md`              | 済                 | 0                        | 変更なし             |
| `templates/pjr-epic-items-template.md`        | 済                 | 0                        | 変更なし             |
| `templates/pjr-handoff-template.md`           | 済                 | 0                        | 変更なし             |
| `templates/pjr-handoffs-template.md`          | 済                 | 0                        | 変更なし             |
| `templates/pjr-index-template.md`             | 済                 | 0                        | 用語                 |
| `templates/pjr-issue-template.md`             | 済                 | 0                        | 変更なし             |
| `templates/pjr-note-template.md`              | 済                 | 0                        | 変更なし             |
| `templates/pjr-question-template.md`          | 済                 | 0                        | 用語                 |
| `templates/pjr-risk-template.md`              | 済                 | 0                        | 変更なし             |
| `templates/pjr-todo-template.md`              | 済                 | 0                        | 変更なし             |
| `templates/pjr-views-by-owner-template.md`    | 済                 | 0                        | 用語                 |
| `templates/pjr-views-by-priority-template.md` | 済                 | 0                        | 用語                 |
| `templates/pjr-views-by-status-template.md`   | 済                 | 0                        | 用語                 |
| `recipes/pm-communication-plan-recipe.md`     | 済                 | 1                        | 変更なし             |
| `rulebooks/pm-communication-plan-rulebook.md` | 済                 | 1                        | 変更なし             |
| `samples/pm-communication-plan-sample.md`     | 済                 | 0                        | 変更なし             |
| `templates/pm-communication-plan-template.md` | 済                 | 0                        | 変更なし             |
| `recipes/pm-members-recipe.md`                | 済                 | 0                        | 変更なし             |
| `rulebooks/pm-members-rulebook.md`            | 済                 | 1                        | 変更なし             |
| `recipes/pm-organization-recipe.md`           | 済                 | 1                        | 変更なし             |
| `rulebooks/pm-organization-rulebook.md`       | 済                 | 1                        | 変更なし             |
| `samples/pm-organization-sample.md`           | 済                 | 0                        | 用語                 |
| `templates/pm-organization-template.md`       | 済                 | 0                        | 変更なし             |
| `recipes/pm-plan-recipe.md`                   | 済                 | 1                        | 変更なし             |
| `rulebooks/pm-plan-rulebook.md`               | 済                 | 0                        | 変更なし             |

### 5.2. 意味・強さ・値・参照名の修正

次表は変更箇所の抜粋であり、用語の別正本ではない。

| 対象                                        | 原文                                                                          | 直す前                                                                          | 直した訳                                                                                                                             | 種類        |
| ------------------------------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | ----------- |
| recipes/exec-human-finalize-recipe.md       | `judgement: 承認`                                                             | `judgement: Approved`                                                           | `judgement: 承認` (approved)                                                                                                         | literal     |
| recipes/exec-human-finalize-recipe.md       | `judgement: 差し戻し`                                                         | `judgement: Sent back`                                                          | `judgement: 差し戻し` (sent back)                                                                                                    | literal     |
| recipes/ifd-recipe.md                       | 継続したい利用と守る情報                                                      | the use that must continue and the information to protect                       | the intended use to maintain and the information to protect                                                                          | strength    |
| rulebooks/ifx-file-rulebook.md              | `CSV` / `TSV` / `JSON` / `XML` / `その他`                                     | `CSV` / `TSV` / `JSON` / `XML` / `Other`                                        | `CSV` / `TSV` / `JSON` / `XML` / `その他` (other)                                                                                    | literal     |
| rulebooks/ifx-file-rulebook.md              | `ローカルファイルシステム`、`共有ストレージ`、`SFTP`、`HTTPS`、`S3`、`その他` | from `Local file system`, `Shared storage`, `SFTP`, `HTTPS`, `S3`, and `Other`. | from `ローカルファイルシステム` (local file system), `共有ストレージ` (shared storage), `SFTP`, `HTTPS`, `S3`, and `その他` (other). | literal     |
| rulebooks/ifx-file-rulebook.md              | `delimiter`（区切り文字）                                                     | `schema.csv` / `schema.tsv`: `delimiter`,                                       | `schema.csv` / `schema.tsv`: `delimiter` (field separator),                                                                          | meaning     |
| templates/pjr-decision-template.md          | 採択理由                                                                      | ## 4. Rationale                                                                 | ## 4. Rationale for adoption                                                                                                         | terminology |
| templates/pjr-question-template.md          | 確認事項                                                                      | ## 1. Question                                                                  | ## 1. Matters to confirm                                                                                                             | terminology |
| templates/pjr-views-by-owner-template.md    | 台帳ビュー                                                                    | Register View                                                                   | Ledger View                                                                                                                          | terminology |
| templates/pjr-views-by-priority-template.md | 台帳ビュー                                                                    | Register View                                                                   | Ledger View                                                                                                                          | terminology |
| templates/pjr-views-by-status-template.md   | 台帳ビュー                                                                    | Register View                                                                   | Ledger View                                                                                                                          | terminology |
| templates/pjr-index-template.md             | 台帳ビュー                                                                    | Register View                                                                   | Ledger View                                                                                                                          | terminology |
| samples/ifd-sample.md                       | 引き継ぎ                                                                      | handover / hand over                                                            | handoff / hand off                                                                                                                   | terminology |
| templates/ifd-template.md                   | 引き継ぎ                                                                      | handover / hand over                                                            | handoff / hand off                                                                                                                   | terminology |
| rulebooks/ifx-file-rulebook.md              | 引き継ぎ                                                                      | handover / hand over                                                            | handoff / hand off                                                                                                                   | terminology |
| rulebooks/ifx-index-rulebook.md             | 引き継ぎ                                                                      | handover / hand over                                                            | handoff / hand off                                                                                                                   | terminology |
| samples/pm-organization-sample.md           | 引き継ぎ                                                                      | handover / hand over                                                            | handoff / hand off                                                                                                                   | terminology |
| rulebooks/ifx-file-rulebook.md              | 連携契約全体                                                                  | whole exchange contract                                                         | whole interaction contract                                                                                                           | terminology |
| recipes/ifd-recipe.md                       | 「インフラ構成図」章（template §2 は「インフラ構成図（Mermaid）」）           | “Infrastructure diagram”                                                        | “Infrastructure diagram (Mermaid)”                                                                                                   | reference   |
| rulebooks/ifd-mermaid-rulebook.md           | 「インフラ構成図」章（template §2 は「インフラ構成図（Mermaid）」）           | “Infrastructure diagram”                                                        | “Infrastructure diagram (Mermaid)”                                                                                                   | reference   |

### 5.3. 残した表記と warning の判断

通常の本文・表・図・コメントに日本語の訳し残しはない。翻訳標準 §6 が訳さないと定める値は原文のまま保持し、英語の説明を添えた。Human Finalize の `judgement` の値 `承認`・`差し戻し`、IFX の `kind`・`format`・`method` の日本語値が該当する。「日本語が残っていない」はこの保持対象を除いて確認した。英語の説明へ置換すると入力値を変えてしまうためである。

構造検査の warning は次の 5 件。用語集の意味と文脈が異なるもの、または許容される動詞形なので追加変更しない。

| 文書                                | warning                 | 判断                                                                                             |
| ----------------------------------- | ----------------------- | ------------------------------------------------------------------------------------------------ |
| `ifx-cmd-recipe.md`                 | 完了 → done             | プロセス・業務の completion であり登録項目の処理状態ではない                                     |
| `ifx-index-rulebook.md`             | 完了 → done             | 業務の completion conditions と一覧全体の complete を表す                                        |
| `pm-plan-recipe.md`                 | いつ → when it happened | 過去のイベント記録欄ではなく、将来の確認時期を尋ねる when                                        |
| `ifx-file-rulebook.md`              | 引き継ぎ → handoff      | 文中は hand off / handed off の動詞形。標準 §3 の語形変化に該当                                  |
| `pm-communication-plan-rulebook.md` | 担当 → owner            | 口頭決定の転記者・一次対応者を表し、タスクの主担当割当ではない。Role code と実施者を示す訳を保持 |

`dct-index-rulebook.md` の「日本語表示名」、`ifx-file-rulebook.md` の「日本語名称」は原文の規則をそのまま英訳したもので、英語表示名へ変更しない。テンプレートの記入用プレースホルダ、架空 ID、コマンド、パスも保持した。

### 5.4. 参照先と原文側の論点

英語版がある参照先の章名は照合済み。IFD の図の章への参照は template / sample の “Infrastructure diagram (Mermaid)” に揃えた。PJR の “Change requests and impact analysis”、管理計画の “Decision gates and escalation” とゲート名、概要の “Record First” は英語版と一致する。Human Finalize の result の章名は英語版の実行標準の表記と照合した。

次の参照先はこの worktree に英語版がない。日本語原文への ID を保持し、英語版追加時に章名・表示名を再確認する。

| ID                                                     | 対象側での用途                          |
| ------------------------------------------------------ | --------------------------------------- |
| `specdojo:command-reference-deliverables`              | DCT の catalog / deliverable の構文参照 |
| `specdojo:document-metadata-standard`                  | 共通のメタ情報・昇格・改訂の参照        |
| `specdojo:people-and-organization-definition-standard` | Member・Role・RACI の責務参照           |
| `specdojo:ifx-api-rulebook`                            | IFX の API 契約への委譲                 |
| `specdojo:ifx-cmd-rulebook`                            | IFX のコマンド契約への委譲              |
| `specdojo:cnd-sample`                                  | IFD と別の配置案                        |
| `specdojo:clis-sample`                                 | IFD と別の操作例                        |
| `specdojo:pm-members-sample`                           | 組織定義から人間名簿への参照            |
| `specdojo:pm-roles-sample`                             | 採用ロールの機械可読定義                |
| `specdojo:pm-issue-log-sample`                         | コミュニケーション計画の記録先          |
| `specdojo:pm-risk-register-sample`                     | コミュニケーション計画の記録先          |
| `specdojo:pm-change-request-log-sample`                | コミュニケーション計画の記録先          |

PJR index template のローカル ID と `_PROJECT_ID_` を含む参照は、適用先で生成される文書への雛形であり、未翻訳参照先には数えない。IFD sample の `cnd-kinuya`・`ops-kinuya-*` などは原文が未同梱の架空名と明示しているため、そのまま保持した。

原文側の論点（本タスクでは変更しない）:

| 場所                                                       | 食い違い                                                                                                                                                                                                                                    | 次のアクション                                                             |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `pm-members-recipe.md` §4.1 と `pm-members-rulebook.md` §7 | recipe は「その人が交代しても、nickname の意味は変わらないか」と問い、§4.1 のコツも役割名を勧める。一方 rulebook は記録後の nickname の変更を禁じ、交代時は新 member を追加する。役割を引き継ぐことと identity の保持の区別が読み取りにくい | 日本語側で交代時の新 member と既存履歴の扱いを明確化してから英訳へ反映する |

### 5.5. 翻訳標準・用語集への追加案

- 2 文書に見られた値の翻訳（Human Finalize の `judgement`、IFX file の `format`・`method`）について、翻訳標準 §6 のレビュー手順に「バッククォート内の値を原文と比較し、日本語値でも保持して英語の説明を添える」を追加する案。既存の禁止規則を重複追加せず、確認例を補う。
- IFD / IFX / 組織定義に共通する引き継ぎの訳は、用語集の handoff と動詞形 hand off に合わせる。台帳ビューのタイトルと index の表示名も、用語集の ledger と揃える。新しい対訳表は作らない。
- IFD / IFX / 管理計画 recipe の疑問文は「どの経路・どの作業が、何によって止まるか」が英語だけで説明できる語順で確認する。長い修飾句や二重否定は条件を維持してほどき、修正後に原文と再照合する。

### 5.6. 検証・申し送り

- 39 件への `translation-structure` は error 0 件、warning 5 件。判断は §5.3 に記録。
- Prettier と対象限定の Markdown lint を実行。結果は executor evidence に記録する。
- カタログ検証は終了コード 0。対象外の参照不足・未宣言 sample の warning がある。
- 構造テスト `cli:tests/docs/specdojo/translations.test.ts` は親 runner の `cli:test-docs` に委ね、executor では重複実行しない。
- 日本語原文・用語集・翻訳標準・CHANGELOG・保護された設定は変更していない。成果物の `status` と翻訳元の hash・date も保持した。登録簿の状態遷移と result 記入は runner / reporter の担当。
- 次のアクションは §5.4 の未翻訳参照先の追加時の再照合と、日本語側の nickname 交代時の明確化。翻訳標準への提案は §5.5 を参照する。

## 6. 関連ドキュメント

- [[prj-0001:pjr-480w-i18n-cross-agent-review|全件に使うレビュー手順案]]
- [[specdojo:translation-standard|翻訳標準]]
- [[specdojo:pm-members-rulebook|プロジェクトメンバー定義 作成ルール]]
