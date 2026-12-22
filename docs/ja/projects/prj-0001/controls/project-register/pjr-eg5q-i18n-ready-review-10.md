---
specdojo:
  id: prj-0001:pjr-eg5q-i18n-ready-review-10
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
  registered_at: "2026-12-22T16:29:28Z"
  completed_at: "2026-12-22T22:34:24Z"
  conclusion: 第 10 組の英語版を Fable が原文と突き合わせて直し、feature/v0.20.0-i18n に入った。
  derived_from:
    - PJR-CYHR
---

# PJR-EG5Q ready の英語版を別の種類の agent がレビューする（第 10 組／12）

## 1. 概要

claude が訳した第 10 組の 19 件を、codex が原文との照合と英語だけの通読で確かめて直す

## 2. 入力

- レビューの手順は PJR-480W の対応結果の「全件に使うレビュー手順案」による
- 2026-12-23 に indie が、訳した agent と別の種類の agent によるレビューを提案した

## 3. 完了条件

第 10 組の英訳（同じ番号の「英訳する」の項目）が cli の `feature/v0.20.0-i18n` に入った後に行う。原文は `cli:docs/ja/` の同じパス。

- 次の 19 件の全文を、原文と 1 文ずつ（表はセルごと、図・コードは訳した行ごとに）照合し、主体・動作・強さ・条件・例外・数値・範囲の食い違いと、抜け・足しすぎを直してある。
  - `cli:docs/en/specdojo/rulebooks/prj-issues-and-approach-rulebook.md`
  - `cli:docs/en/specdojo/samples/prj-issues-and-approach-sample.md`
  - `cli:docs/en/specdojo/templates/prj-issues-and-approach-template.md`
  - `cli:docs/en/specdojo/recipes/prj-overview-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/prj-overview-rulebook.md`
  - `cli:docs/en/specdojo/samples/prj-overview-sample.md`
  - `cli:docs/en/specdojo/templates/prj-overview-template.md`
  - `cli:docs/en/specdojo/recipes/prj-scope-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/prj-scope-rulebook.md`
  - `cli:docs/en/specdojo/samples/prj-scope-sample.md`
  - `cli:docs/en/specdojo/templates/prj-scope-template.md`
  - `cli:docs/en/specdojo/recipes/prj-stakeholder-register-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/prj-stakeholder-register-rulebook.md`
  - `cli:docs/en/specdojo/samples/prj-stakeholder-register-sample.md`
  - `cli:docs/en/specdojo/templates/prj-stakeholder-register-template.md`
  - `cli:docs/en/specdojo/recipes/prj-success-criteria-and-acceptance-criteria-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/prj-success-criteria-and-acceptance-criteria-rulebook.md`
  - `cli:docs/en/specdojo/samples/prj-success-criteria-and-acceptance-criteria-sample.md`
  - `cli:docs/en/specdojo/templates/prj-success-criteria-and-acceptance-criteria-template.md`
- 原文を見ずに全文を英語だけで読み、意味が取れない・取り違える箇所を直し、直した差分を原文と照合し直してある。
- 日本語が残っていない。名前を挙げている章が、英語版のある参照先の見出しと同じである。訳語が用語集と翻訳標準に合っている。
- 意味・強さ・範囲の誤りは、原文・直す前・直した訳を対応結果の表に書く。読みやすさだけの直しは、文書ごとの件数だけでよい。
- 2 件以上の文書にある同じ種類の誤りは、翻訳標準か用語集に足す決まりの案として書く。原文の側の誤りや食い違いは、直さずに一覧に書く。
- 日本語の原文・用語集・翻訳標準・`CHANGELOG.md`・保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない。
- 整形・lint と、構造の検査（`cli:tests/docs/specdojo/translations.test.ts`、CLI が動かなければ親の検証に任せる）が通る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                             | 担当         | 状態 | メモ                                                                          |
| --- | -------------------------------- | ------------ | ---- | ----------------------------------------------------------------------------- |
| 1   | 19 件の原文照合                  | DEV (claude) | done | 文単位、表はセルごと、図は訳したラベルの行ごとに照合                          |
| 2   | 英語のみの通読と修正後の再照合   | DEV (claude) | done | 16 件を修正し、直した箇所を原文と照合し直した                                 |
| 3   | 用語・章名・訳し残しの確認と記録 | DEV (claude) | done | 保持した表記、未翻訳の参照先、原文側の論点を対応結果に記録                    |
| 4   | 整形・lint・構造検査             | DEV (claude) | done | Prettier と対象限定の markdownlint を実行。構造検査は親 runner の検証に任せた |

## 5. 対応結果

### 5.1. レビュー範囲

claude が訳した第 10 組を、再開の指示に従って fable（Claude Fable 5.2）がレビューした。先行の試行（codex）は利用上限で作業に入る前に止まっており、引き継いだ変更はない。runner のタスク用 worktree の cli で作業した。

完了条件の 19 件を全文照合し、英語だけの通読、修正差分の原文との再照合を行った。主体・動作・規則の強さ・条件・例外・数値・範囲と抜け・足しすぎを確認した。数値、ID、コマンド、パス、見出し・表・コードブロックの構造、翻訳元の hash と date は変えていない。次表は CLI の `docs/en/specdojo/` からの相対パス。読みやすさ件数は文単位の修正数で、その他の修正を含まない。

| 対象                                                                 | 全文照合・英語通読 | 読みやすさのみの修正件数 | その他の修正     |
| -------------------------------------------------------------------- | ------------------ | ------------------------ | ---------------- |
| `rulebooks/prj-issues-and-approach-rulebook.md`                      | 済                 | 2                        | 変更なし         |
| `samples/prj-issues-and-approach-sample.md`                          | 済                 | 1                        | 用語             |
| `templates/prj-issues-and-approach-template.md`                      | 済                 | 1                        | 変更なし         |
| `recipes/prj-overview-recipe.md`                                     | 済                 | 8                        | 条件             |
| `rulebooks/prj-overview-rulebook.md`                                 | 済                 | 2                        | 意味・用語       |
| `samples/prj-overview-sample.md`                                     | 済                 | 1                        | 用語             |
| `templates/prj-overview-template.md`                                 | 済                 | 3                        | 変更なし         |
| `recipes/prj-scope-recipe.md`                                        | 済                 | 3                        | 意味・用語       |
| `rulebooks/prj-scope-rulebook.md`                                    | 済                 | 0                        | 意味             |
| `samples/prj-scope-sample.md`                                        | 済                 | 0                        | 動作             |
| `templates/prj-scope-template.md`                                    | 済                 | 0                        | 動作             |
| `recipes/prj-stakeholder-register-recipe.md`                         | 済                 | 2                        | 足しすぎ         |
| `rulebooks/prj-stakeholder-register-rulebook.md`                     | 済                 | 1                        | 変更なし         |
| `samples/prj-stakeholder-register-sample.md`                         | 済                 | 0                        | 変更なし         |
| `templates/prj-stakeholder-register-template.md`                     | 済                 | 0                        | 変更なし         |
| `recipes/prj-success-criteria-and-acceptance-criteria-recipe.md`     | 済                 | 3                        | 足しすぎ         |
| `rulebooks/prj-success-criteria-and-acceptance-criteria-rulebook.md` | 済                 | 1                        | 変更なし         |
| `samples/prj-success-criteria-and-acceptance-criteria-sample.md`     | 済                 | 0                        | 主体・強さ・用語 |
| `templates/prj-success-criteria-and-acceptance-criteria-template.md` | 済                 | 0                        | 変更なし         |

### 5.2. 意味・強さ・範囲・用語の修正

次表は変更箇所の抜粋であり、用語の別正本ではない。

| 対象                                                           | 原文                                                    | 直す前                                                                              | 直した訳                                                     | 種類     |
| -------------------------------------------------------------- | ------------------------------------------------------- | ----------------------------------------------------------------------------------- | ------------------------------------------------------------ | -------- |
| rulebooks/prj-scope-rulebook.md（禁止事項の理由）              | 成功基準と受入条件との責務重複を防ぐ                    | It prevents overlapping responsibilities with …                                     | To prevent overlapping responsibilities with …               | 意味     |
| recipes/prj-scope-recipe.md（使い方）                          | 各行は、上位の期待効果と境界の理由で…たどれるようにする | traceable by the expected benefit above it                                          | traceable to the higher-level expected benefit               | 意味     |
| rulebooks/prj-overview-rulebook.md（必要性）                   | 期限、制度/契約、競合、障害、属人化など                 | an institution or contract                                                          | a regulation or contract                                     | 意味     |
| recipes/prj-overview-recipe.md（初期公開指標）                 | QCD を扱う場合も、…関係を示す                           | When QCD is also covered                                                            | Even when QCD is covered                                     | 条件     |
| samples/prj-scope-sample.md、templates/prj-scope-template.md   | スコープを追加・削除・変更するとき                      | adding to, reducing, or changing the scope                                          | adding to, removing from, or changing the scope              | 動作     |
| samples/prj-success-criteria-and-acceptance-criteria-sample.md | 店主代表（`PO`）は改善案を承認し、次回の判定へ引き継ぐ  | approves the improvement proposal, and it is carried over                           | approves the improvement proposal and carries it over        | 主体     |
| samples/prj-success-criteria-and-acceptance-criteria-sample.md | 口頭の操作説明か代行操作を受けたタスクは未完了とする    | is not completed                                                                    | counts as not completed                                      | 強さ     |
| recipes/prj-success-criteria-and-acceptance-criteria-recipe.md | 技術的な確認は、どの業務価値を支えるために要るのか      | Which business value does a technical check support, and why is it needed for that? | Which business value is a technical check needed to support? | 足しすぎ |
| recipes/prj-stakeholder-register-recipe.md                     | コミュニケーション要件の「計画への反映」                | “Reflection in the communication plan”                                              | “Reflection in the plan”                                     | 足しすぎ |
| samples の 3 件（課題と解決アプローチ・概要・成功基準）        | 引き継ぎ、引き継ぎメモ                                  | handover / hand over / handover note                                                | handoff / hand off / handoff notes                           | 用語     |
| recipes/prj-scope-recipe.md                                    | 「関係者で相談する」                                    | “The people involved consult each other”                                            | “The stakeholders consult each other”                        | 用語     |
| rulebooks/prj-overview-rulebook.md（前提条件）                 | 利用時の取捨選択方針                                    | the policy for selecting what to use                                                | the selection policy at the time of use                      | 用語     |

「引き継ぎ」は、同じ完成例の文脈を使うレビュー済みの `bac-sample.md`（SC-06 の handoff notes）と `pm-organization-sample.md` に合わせた。「取捨選択方針」は同じ組の recipe・sample・template の selection policy に合わせた。

### 5.3. 残した表記と直さなかった判断

通常の本文・表・図のラベルに日本語の訳し残しはない。日本語が残るのは、翻訳標準の「訳さないもの」に当たるファイル名 2 か所（概要の作成ルールの `プロジェクト概要.md`、成功基準の作成ルールの `成功基準と受入条件.md`）だけである。配置の `docs/ja/projects/<project-id>/...` もパスとして原文のまま残した。

直さなかった箇所は次のとおり。

| 文書                                  | 箇所                                                                         | 判断                                                                                                          |
| ------------------------------------- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `samples/prj-overview-sample.md`      | 原則名 `Record First`・`Small Start, Improve Later` の日本語の言い換えの省略 | 英語名と同じ意味の繰り返しになるため。意味の違う `Simple Operation (operate without hesitation)` は残っている |
| `recipes/prj-overview-recipe.md`      | 「原則名は日本語だけでもよい」の直訳                                         | 原文の規則をそのまま訳したもので、英語向けに書き換えない                                                      |
| `samples/prj-overview-sample.md` ほか | 来店客を visitor とする訳                                                    | 用語集の顧客（customer）と訳し分けており、意味は取り違えない                                                  |
| 各文書                                | 定着を adoption、範囲を range とする訳                                       | 組の中で一貫しており、意味・範囲の誤りではない                                                                |
| `samples/prj-overview-sample.md`      | 「運用開始後2週間で…判定する」を Two weeks after operation starts とする訳   | 判定の時点としても期間の終わりとしても読め、成功基準の sample の判定時期の訳と一致する                        |

### 5.4. 参照先と原文側の論点

名前を挙げている章は、英語版のある参照先の見出しと照合した。概要の “Background”・“Guiding principles”、スコープの “Target system”・“Scope change policy”、成功基準の “Exception conditions and unresolved matters”・“Acceptance criteria”・“Assessment target and scope of application”・“Writing guidance”、同じ文書の中の “Overall procedure”・“Prohibited content”・“Division of responsibilities with the project charter and success criteria” は一致する。

次の参照先はこの worktree に英語版がない。ID を保持し、英語版の追加時に章名・表示名を再確認する。

| ID                                      | 対象側での用途                                                                                                                        |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `specdojo:document-metadata-standard`   | 共通の運用と frontmatter の正本。概要の作成ルールが章名 “Document revision and retirement, and life cycle change management” を挙げる |
| `specdojo:deliverables-reference`       | 概要の作成ルールの、立ち上げで扱う成果物の一覧                                                                                        |
| `specdojo:pm-change-request-log-sample` | 成功基準の sample の変更要求ログ                                                                                                      |
| `specdojo:dec-sample`                   | 成功基準の sample の決定記録                                                                                                          |

原文側の論点（本タスクでは変更しない）:

| 場所                                                                                        | 食い違い                                                                                                                                   | 次のアクション                                                               |
| ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------- |
| `prj-stakeholder-register-recipe.md` の「エンゲージメント方針」と同 rulebook の「本文要件」 | 列名を「計画への反映」と書くが、template と sample の列名は「コミュニケーション計画への反映」である                                        | 日本語側で列名をそろえてから、英語版の recipe・rulebook の引用を合わせる     |
| `prj-overview-rulebook.md` の「全体方針」                                                   | 対象を「背景、必要性、基本方針、狙いの共有」と書くが、章の名前は「基本的な考え方」「実現したいこと」である                                 | 日本語側で章の名前に合わせるかを判断する                                     |
| `prj-overview-recipe.md` の「基本的な考え方」                                               | 「原則名は日本語だけでもよい。英語名を付ける場合は訳を添える」は日本語の成果物を前提にした規則で、英語版の読み手には当てはめ方が分からない | 言語に依らない書き方（原則名に短い説明を添える）へ直すかを日本語側で判断する |

### 5.5. 翻訳標準・用語集への追加案

本タスクでは標準と用語集を変更していない。

- 「引き継ぎ」の訳が完成例 3 件で handover になっていた。用語集の `handoff`（aliases に「引き継ぎ」）は登録項目の種類として定義されているため、店番の交代などの一般の引き継ぎに当てはまるかが読み取れない。用語集の `handoff` の説明か翻訳標準の「訳語」に「一般の引き継ぎ・引き継ぎメモも handoff / hand off / handoff notes と訳し、handover は『引渡し』だけに使う」を足す案。範囲の外の `prj-charter-sample.md`・`pm-plan-sample.md`・`prj-comparison-of-alternatives-sample.md`・`pm-raci-sample.md`・`pm-quality-management-plan-sample.md` などにも handover が残っており、それぞれの組のレビューで原文が「引き継ぎ」か「引渡し」かを確かめる。
- 「追加・削除・変更」の「削除」が 2 件で reduce になっていた。翻訳標準の言い回しの表に「追加・削除・変更は add / remove / change と訳し、削除を reduce にしない」を足す案。
- 「誰のどの課題に、どの働きかけを行うと、どの変化が生じるか」のように疑問詞が重なる文が 3 件（概要の recipe・rulebook・template）で入れ子の疑問詞のまま訳され、英語だけでは係り受けが取れなかった。翻訳標準の「文体」に「疑問詞が 3 つ以上重なる文は、原文の順に並べた並列の問い（whose issue is addressed, with which intervention, and which change results）に訳す」を足す案。
- 表の「理由」の列で、目的を表す「〜を防ぐ」が禁止事項そのものを主語にした文に訳され、意味が逆に読めた（スコープの作成ルール）。1 件だけのため決まりの案にはせず、レビューで理由の列の主語を確かめる手順として申し送る。

### 5.6. 検証・申し送り

- 19 件に Prettier を実行した。対象限定の markdownlint（cli の `.markdownlint.yaml`）は指摘 0 件。
- `specdojo-docs-lint translation-structure` と構造テスト `cli:tests/docs/specdojo/translations.test.ts` は、executor の実行環境でコマンドが許可されず流せなかった。完了条件のとおり親 runner の `cli:test-docs` に任せる。見出し・リンク・コードブロック・表の行数と列数は変えていない。
- 日本語原文・用語集・翻訳標準・CHANGELOG・保護された設定は変更していない。成果物の `status` と翻訳元の hash・date も保持した。一時ファイルは作っていない。
- 変更したのは cli の英語版 16 件で、`samples/prj-stakeholder-register-sample.md`・`templates/prj-stakeholder-register-template.md`・`templates/prj-success-criteria-and-acceptance-criteria-template.md` は照合の結果、変更なしとした。
- 次のアクションは、「参照先と原文側の論点」の未翻訳の参照先の追加時の再照合と日本語側の 3 件の判断、「翻訳標準・用語集への追加案」の採否である。

## 6. 関連ドキュメント

- [[prj-0001:pjr-480w-i18n-cross-agent-review|全件に使うレビュー手順案]]
- [[prj-0001:pjr-fsv4-i18n-ready-review-08|第 8 組のレビュー（引き継ぎの訳語の先例）]]
- [[specdojo:translation-standard|翻訳標準]]
- [[specdojo:prj-stakeholder-register-recipe|ステークホルダー登録簿 作成レシピ]]
- [[specdojo:prj-overview-rulebook|プロジェクト概要 作成ルール]]
