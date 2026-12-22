---
specdojo:
  id: prj-0001:pjr-d7qd-i18n-ready-review-09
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
  registered_at: "2026-12-22T16:29:24Z"
  completed_at: "2026-12-22T20:28:29Z"
  conclusion: 第 09 組の英語版を Codex が原文と突き合わせて直し、feature/v0.20.0-i18n に入った。
  derived_from:
    - PJR-CYHR
---

# PJR-D7QD ready の英語版を別の種類の agent がレビューする（第 9 組／12）

## 1. 概要

claude が訳した第 9 組の 25 件を、codex が原文との照合と英語だけの通読で確かめて直す

## 2. 入力

- レビューの手順は PJR-480W の対応結果の「全件に使うレビュー手順案」による
- 2026-12-23 に indie が、訳した agent と別の種類の agent によるレビューを提案した

## 3. 完了条件

第 9 組の英訳（同じ番号の「英訳する」の項目）が cli の `feature/v0.20.0-i18n` に入った後に行う。原文は `cli:docs/ja/` の同じパス。

- 次の 25 件の全文を、原文と 1 文ずつ（表はセルごと、図・コードは訳した行ごとに）照合し、主体・動作・強さ・条件・例外・数値・範囲の食い違いと、抜け・足しすぎを直してある。
  - `cli:docs/en/specdojo/samples/pm-plan-sample.md`
  - `cli:docs/en/specdojo/templates/pm-plan-template.md`
  - `cli:docs/en/specdojo/recipes/pm-quality-management-plan-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/pm-quality-management-plan-rulebook.md`
  - `cli:docs/en/specdojo/samples/pm-quality-management-plan-sample.md`
  - `cli:docs/en/specdojo/templates/pm-quality-management-plan-template.md`
  - `cli:docs/en/specdojo/recipes/pm-raci-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/pm-raci-rulebook.md`
  - `cli:docs/en/specdojo/samples/pm-raci-sample.md`
  - `cli:docs/en/specdojo/templates/pm-raci-template.md`
  - `cli:docs/en/specdojo/recipes/pm-roles-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/pm-roles-rulebook.md`
  - `cli:docs/en/specdojo/recipes/prj-assumptions-constraints-dependencies-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/prj-assumptions-constraints-dependencies-rulebook.md`
  - `cli:docs/en/specdojo/samples/prj-assumptions-constraints-dependencies-sample.md`
  - `cli:docs/en/specdojo/templates/prj-assumptions-constraints-dependencies-template.md`
  - `cli:docs/en/specdojo/recipes/prj-charter-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/prj-charter-rulebook.md`
  - `cli:docs/en/specdojo/samples/prj-charter-sample.md`
  - `cli:docs/en/specdojo/templates/prj-charter-template.md`
  - `cli:docs/en/specdojo/recipes/prj-comparison-of-alternatives-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/prj-comparison-of-alternatives-rulebook.md`
  - `cli:docs/en/specdojo/samples/prj-comparison-of-alternatives-sample.md`
  - `cli:docs/en/specdojo/templates/prj-comparison-of-alternatives-template.md`
  - `cli:docs/en/specdojo/recipes/prj-issues-and-approach-recipe.md`
- 原文を見ずに全文を英語だけで読み、意味が取れない・取り違える箇所を直し、直した差分を原文と照合し直してある。
- 日本語が残っていない。名前を挙げている章が、英語版のある参照先の見出しと同じである。訳語が用語集と翻訳標準に合っている。
- 意味・強さ・範囲の誤りは、原文・直す前・直した訳を対応結果の表に書く。読みやすさだけの直しは、文書ごとの件数だけでよい。
- 2 件以上の文書にある同じ種類の誤りは、翻訳標準か用語集に足す決まりの案として書く。原文の側の誤りや食い違いは、直さずに一覧に書く。
- 日本語の原文・用語集・翻訳標準・`CHANGELOG.md`・保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない。
- 整形・lint と、構造の検査（`cli:tests/docs/specdojo/translations.test.ts`、CLI が動かなければ親の検証に任せる）が通る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                                            | 担当 | 状態 | メモ                                              |
| --- | ----------------------------------------------- | ---- | ---- | ------------------------------------------------- |
| 1   | 25 件を原文と文・セル・訳したコード行ごとに照合 | DEV  | done | 条件・例外・数値・責任と抜け・追加を確認          |
| 2   | 英語全文の通読、修正、原文との再照合            | DEV  | done | 誤訳・用語と通読修正を下表に記録                  |
| 3   | 参照・用語・構造・整形の確認                    | DEV  | done | 構造エラー 0、lint と構造テストは親 runner の担当 |
| 4   | 共通ルール案・原文側の論点・申し送り            | DEV  | done | 原文・標準・用語集は変更せず記録                  |

## 5. 対応結果

### 5.1. 対象とレビュー結果

claude の第 9 組を codex がレビューした。開始 HEAD は CLI の `571041ff8d36815fe75eea9f0ccb5bdda7383f75` で、ローカル `feature/v0.20.0-i18n` と一致する。第 9 組の翻訳コミット `bf790f6`・`6393be6` を含み、先行統合を待つ条件を満たす。runner の worktree を使用し、ブランチは切り替えていない。

25 件の全文（frontmatter、本文、各表のセル、図の訳したラベルを含む）を原文と照合し、英語だけでも通読した。修正後の差分を再照合し、主体・動作・必須性・条件・例外・数値・ID・リンク・コード構造を確認した。以下の行数は frontmatter を含む全文。読みやすさの件数は整形を除く文・セル単位で、用語と意味の修正は次節へ分けた。

| 対象（CLI の `docs/en/specdojo/` からの相対パス）                | 原文行数 | 英語行数 | 意味・用語の修正 | 通読のみの修正件数 |
| ---------------------------------------------------------------- | -------- | -------- | ---------------- | ------------------ |
| `samples/pm-plan-sample.md`                                      | 104      | 108      | あり             | 0                  |
| `templates/pm-plan-template.md`                                  | 52       | 56       | なし             | 0                  |
| `recipes/pm-quality-management-plan-recipe.md`                   | 88       | 90       | なし             | 1                  |
| `rulebooks/pm-quality-management-plan-rulebook.md`               | 115      | 117      | なし             | 0                  |
| `samples/pm-quality-management-plan-sample.md`                   | 75       | 79       | なし             | 0                  |
| `templates/pm-quality-management-plan-template.md`               | 54       | 58       | なし             | 0                  |
| `recipes/pm-raci-recipe.md`                                      | 90       | 92       | なし             | 2                  |
| `rulebooks/pm-raci-rulebook.md`                                  | 103      | 105      | なし             | 0                  |
| `samples/pm-raci-sample.md`                                      | 104      | 108      | なし             | 0                  |
| `templates/pm-raci-template.md`                                  | 62       | 66       | なし             | 0                  |
| `recipes/pm-roles-recipe.md`                                     | 107      | 109      | あり             | 0                  |
| `rulebooks/pm-roles-rulebook.md`                                 | 126      | 128      | あり             | 1                  |
| `recipes/prj-assumptions-constraints-dependencies-recipe.md`     | 135      | 137      | なし             | 2                  |
| `rulebooks/prj-assumptions-constraints-dependencies-rulebook.md` | 153      | 155      | なし             | 0                  |
| `samples/prj-assumptions-constraints-dependencies-sample.md`     | 72       | 76       | あり             | 0                  |
| `templates/prj-assumptions-constraints-dependencies-template.md` | 62       | 66       | なし             | 0                  |
| `recipes/prj-charter-recipe.md`                                  | 152      | 154      | あり             | 0                  |
| `rulebooks/prj-charter-rulebook.md`                              | 157      | 159      | あり             | 0                  |
| `samples/prj-charter-sample.md`                                  | 127      | 131      | あり             | 0                  |
| `templates/prj-charter-template.md`                              | 112      | 116      | あり             | 0                  |
| `recipes/prj-comparison-of-alternatives-recipe.md`               | 157      | 159      | あり             | 0                  |
| `rulebooks/prj-comparison-of-alternatives-rulebook.md`           | 148      | 150      | あり             | 1                  |
| `samples/prj-comparison-of-alternatives-sample.md`               | 136      | 140      | あり             | 0                  |
| `templates/prj-comparison-of-alternatives-template.md`           | 119      | 123      | あり             | 0                  |
| `recipes/prj-issues-and-approach-recipe.md`                      | 157      | 159      | なし             | 1                  |

変更した英語文書は 16 件。残る 9 件は全文確認の結果、修正不要と判断した。原文、翻訳標準、用語集、CHANGELOG、設定、登録簿一覧、result は変更していない。英語 frontmatter は `draft` を維持した。

### 5.2. 意味・強さ・範囲・用語の修正

抜粋はレビュー差分の証拠であり、別の対訳用語集ではない。対象パスは前表と同じ基準。

| 文書・場所                                                            | 原文                                     | 直す前                                                                                       | 直した訳                                                                                                   | 種類・理由                                                         |
| --------------------------------------------------------------------- | ---------------------------------------- | -------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| `samples/pm-plan-sample.md` M-01                                      | 延期・除外とセットで変更要求を起案       | drafts a change request that pairs the addition with a deferral or exclusion                 | drafts a change request together with a deferral or exclusion                                              | 範囲: 追加要求だけに限定する補いを除去                             |
| `samples/prj-assumptions-constraints-dependencies-sample.md` ACD-D02  | 不整合や回復不能につながる判断を確かめる | decisions that lead to inconsistencies or to an unrecoverable state                          | decisions that could lead to inconsistencies or to an unrecoverable state                                  | 強さ: 助言で確かめるリスクを、必ず不整合になる判断として断定しない |
| `recipes/prj-comparison-of-alternatives-recipe.md` §4.3               | 観点名と理由、統合先と判定条件を書く     | the name of the viewpoint and the reason, or where it is merged and the assessment condition | the viewpoint name and reason for omission, and the destination axis and assessment condition for a merger | 強さ: 省略時と統合時の必要情報をそれぞれ要求し、任意の選択にしない |
| `recipes/prj-charter-recipe.md` §4.1・§6                              | 認可対象                                 | Authorization target                                                                         | What is authorized                                                                                         | 用語集の章名・列名に一致                                           |
| `rulebooks/prj-charter-rulebook.md` §5・§6.2                          | 認可対象                                 | Authorization target                                                                         | What is authorized                                                                                         | 用語集の章名に一致                                                 |
| `samples/prj-charter-sample.md` §1・表                                | 認可対象                                 | Authorization target                                                                         | What is authorized                                                                                         | template・rulebook と一致                                          |
| `templates/prj-charter-template.md` §1・表                            | 認可対象                                 | Authorization target                                                                         | What is authorized                                                                                         | 用語集の章名・列名に一致                                           |
| `recipes/prj-comparison-of-alternatives-recipe.md` §3・§4.4           | 比較試行の完了条件、完了条件             | completion conditions                                                                        | done criteria                                                                                              | 翻訳標準 §3: 作業の条件                                            |
| `rulebooks/prj-comparison-of-alternatives-rulebook.md` §5・§6.5・§6.6 | 後続作業・比較試行の完了条件             | completion condition(s)                                                                      | done criteria                                                                                              | 同上。業務プロセスの終了条件とは区別                               |
| `samples/prj-comparison-of-alternatives-sample.md` §4.3・§5           | 比較試行の完了条件、完了条件             | Completion conditions / completion condition(s)                                              | Done criteria / done criteria                                                                              | 同上。見出しと列名も合わせる                                       |
| `templates/prj-comparison-of-alternatives-template.md` §4.3・§5       | 比較試行の完了条件、完了条件             | Completion conditions / completion condition(s)                                              | Done criteria / done criteria                                                                              | 同上                                                               |
| `recipes/pm-roles-recipe.md` §2・§4.1・§7                             | 採用理由                                 | reasons for adoption                                                                         | rationale for adoption                                                                                     | 用語集の採用理由に一致                                             |
| `rulebooks/pm-roles-rulebook.md` §2・§6.4・§7                         | 採用理由                                 | reasons for adoption                                                                         | rationale for adoption                                                                                     | 同上                                                               |

### 5.3. 参照と日本語の残存

英語版が存在する章参照は、管理計画内の各章、品質計画からの “Preparation before operation”、憲章内の “Approval and unresolved matters”、代替案比較内の “Comparison results and rationale for adoption”、概要の “Premises” を照合した。見出し文字列の不一致はなかった。

次の参照先には英語 Markdown がまだない。参照章名は仮訳を維持し、英訳追加後に統括項目で再照合する。ロール・メンバー定義の完成例は YAML であり、今回の Markdown 翻訳対象外である。

- `specdojo:prj-scope-sample`、`specdojo:prj-success-criteria-and-acceptance-criteria-sample`
- `specdojo:pm-roles-sample`、`specdojo:pm-members-sample`
- `specdojo:document-metadata-standard`、`specdojo:people-and-organization-definition-standard`
- `specdojo:pm-issue-log-sample`、`specdojo:pm-risk-register-sample`、`specdojo:pm-change-request-log-sample`
- `specdojo:prj-stakeholder-register-sample`、`specdojo:dct-index-sample`、`specdojo:dec-sample`

日本語の説明文の残存はない。`rulebooks/prj-comparison-of-alternatives-rulebook.md` §3 の日本語ファイル名 `代替案比較.md` は、翻訳標準 §6 の「ファイル名・パスは訳さない」に従って保持した。これは説明文の訳漏れではない。

### 5.4. 共通ルールの追加案

標準・用語集自体は変更していない。統括項目で次を採否判断する。

- 憲章の 4 件に共通する章名の違いに対し、翻訳標準 §3 の確認手順へ「rulebook の見出し・本文要件表・template・sample の同名章をまとめて用語集の章名と照合する」を足す案。
- 代替案比較の 4 件で共通する完了条件の訳し分けに対し、「比較試行と後続作業もタスクの done criteria に含め、業務プロセスの completion condition と区別する」という具体例を翻訳標準 §3 に足す案。
- ロール定義の 2 件に共通する採用理由の揺れに対し、用語集の aliases に当たる語も本文確認の対象にし、自然な同義語だけで済ませず既存の `englishName` を使う確認例を足す案。

### 5.5. 原文側の論点と変更しなかった判断

- ACD sample の ACD-D05 は、ベースライン記録の欠落時も初期受入・店頭試用を止めない。一方、品質計画 sample §5.2 は SC-04・SC-05 の基準値採取と、それを前提とする試用開始を保留する。管理計画 sample §3 は初期リリース時に SC-04・SC-05 の照合完了を要求する。原文間で開始可否が食い違うため、訳で統一せず保持した。次は統括項目で PO に正しい開始条件を確認し、原文修正と再翻訳を起票する。
- 憲章 rulebook §6.2 は承認に条件が付く場合だけ認可条件行を追加するが、template は常設行を持つ。原文の条件行の扱いを統括で確認する。今回の訳では構造を保持した。
- 構造検査の用語 warning は文脈で判断した。品質・判断の gate は schedule 戦略の phase gate ではなく、保守等の handover は登録簿分類の handoff ではない。一般の完了・延期、代替案の評価結果、技術検証の結果も、列挙値や pipeline の専用記録ではないため既存の訳を維持した。pm-roles recipe の「つけ」は仮名の連続部分などを拾う検査上の一致で、販売業務を記述する箇所はない。採用理由の warning だけは実際の用語として修正した。

### 5.6. 検証と申し送り

- 25 件の translation-structure はエラー 0・用語 warning 16 件。見出し・リンク・表・コード・原文ハッシュの構造を確認した。用語 warning の判断は前節のとおり。
- 英語変更ファイルと本個票の Prettier 整形・markdownlint は成功した。親 runner では Markdown lint・frontmatter lint・図の lint と `tests/docs/specdojo/translations.test.ts` を含む構造テストは、指定された親 runner の検証へ委ねる。
- `npx specdojo catalog validate --project prj-0001` は終了コード 0。対象外の既存の参照文書未検出・sample 宣言について warning がある。
- project の `package.json` に `validate:history-links` script はない。独立 YAML 変更もないため、それぞれの追加検査は適用外。
- 原文側の論点、未翻訳参照の再照合、共通ルール案は統括項目への申し送りとする。CHANGELOG の文案は本項目では不要。

## 6. 関連ドキュメント

- [[prj-0001:pjr-480w-i18n-cross-agent-review|全件に使うレビュー手順案]]
- [[specdojo:translation-standard|翻訳標準]]
- [[gl-kata|用語集（型の記述）]]、[[gl-quality|用語集（評価）]]
