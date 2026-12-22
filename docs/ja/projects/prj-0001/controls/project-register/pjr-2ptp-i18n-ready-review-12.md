---
specdojo:
  id: prj-0001:pjr-2ptp-i18n-ready-review-12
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
  registered_at: "2026-12-22T16:29:38Z"
  completed_at: "2026-12-22T22:35:49Z"
  conclusion: 第 12 組の英語版を Fable が原文と突き合わせて直し、feature/v0.20.0-i18n に入った。
  derived_from:
    - PJR-CYHR
---

# PJR-2PTP ready の英語版を別の種類の agent がレビューする（第 12 組／12）

## 1. 概要

claude の opus が訳した第 12 組の 6 件を、fable が原文との照合と英語だけの通読で確かめて直す

## 2. 入力

- レビューの手順は PJR-480W の対応結果の「全件に使うレビュー手順案」による
- 2026-12-23 に indie が、訳した agent と別の種類の agent によるレビューを提案した

- 2026-12-23 に indie の依頼で、レビューの担い手を codex から fable に替えた

## 3. 完了条件

第 12 組の英訳（同じ番号の「英訳する」の項目）が cli の `feature/v0.20.0-i18n` に入った後に行う。原文は `cli:docs/ja/` の同じパス。

- 次の 6 件の全文を、原文と 1 文ずつ（表はセルごと、図・コードは訳した行ごとに）照合し、主体・動作・強さ・条件・例外・数値・範囲の食い違いと、抜け・足しすぎを直してある。
  - `cli:docs/en/specdojo/templates/sysd-index-template.md`
  - `cli:docs/en/specdojo/recipes/tsd-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/tsd-rulebook.md`
  - `cli:docs/en/specdojo/samples/tsd-sample.md`
  - `cli:docs/en/specdojo/rulebooks/tsd-index-rulebook.md`
  - `cli:docs/en/specdojo/samples/tsd-index-sample.md`
- 原文を見ずに全文を英語だけで読み、意味が取れない・取り違える箇所を直し、直した差分を原文と照合し直してある。
- 日本語が残っていない。名前を挙げている章が、英語版のある参照先の見出しと同じである。訳語が用語集と翻訳標準に合っている。
- 意味・強さ・範囲の誤りは、原文・直す前・直した訳を対応結果の表に書く。読みやすさだけの直しは、文書ごとの件数だけでよい。
- 2 件以上の文書にある同じ種類の誤りは、翻訳標準か用語集に足す決まりの案として書く。原文の側の誤りや食い違いは、直さずに一覧に書く。
- 日本語の原文・用語集・翻訳標準・`CHANGELOG.md`・保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない。
- 整形・lint と、構造の検査（`cli:tests/docs/specdojo/translations.test.ts`、CLI が動かなければ親の検証に任せる）が通る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                             | 担当        | 状態 | メモ                                                                                         |
| --- | -------------------------------- | ----------- | ---- | -------------------------------------------------------------------------------------------- |
| 1   | 6 件の原文照合                   | DEV (fable) | done | 文単位、表はセルごと、図は訳したラベルの行ごとに照合                                         |
| 2   | 英語のみの通読と修正後の再照合   | DEV (fable) | done | 5 件を修正し、直した箇所を原文と照合し直した                                                 |
| 3   | 用語・章名・訳し残しの確認と記録 | DEV (fable) | done | 未翻訳の参照先、原文側の論点、決まりの案を対応結果に記録                                     |
| 4   | 整形・lint・構造の検査           | DEV (fable) | done | Prettier と対象限定の markdownlint を実行。構造の検査は親 runner の `cli:test-docs` に任せた |

## 5. 対応結果

### 5.1. レビュー範囲

claude の opus が訳した第 12 組を、fable（Claude Fable 5.2）がレビューした。runner のタスク用 worktree の cli で作業した。

完了条件の 6 件を全文照合し、英語だけの通読、修正差分の原文との再照合を行った。数値、ID、コマンド、パス、見出し・表・コードブロックの数と構造、翻訳元の hash と date は変えていない。次表は CLI の `docs/en/specdojo/` からの相対パス。読みやすさ件数は文・セル単位の修正数で、その他の修正を含まない。

| 対象                               | 全文照合・英語通読 | 読みやすさのみの修正件数 | その他の修正               |
| ---------------------------------- | ------------------ | ------------------------ | -------------------------- |
| `templates/sysd-index-template.md` | 済                 | 0                        | 変更なし                   |
| `recipes/tsd-recipe.md`            | 済                 | 2                        | 意味・動作・用語・足しすぎ |
| `rulebooks/tsd-rulebook.md`        | 済                 | 5                        | 意味・足しすぎ             |
| `samples/tsd-sample.md`            | 済                 | 6                        | 意味・抜け                 |
| `rulebooks/tsd-index-rulebook.md`  | 済                 | 4                        | 意味・修飾の範囲・用語     |
| `samples/tsd-index-sample.md`      | 済                 | 0                        | 強さ・用語                 |

### 5.2. 意味・強さ・範囲・用語の修正

次表は変更箇所の抜粋であり、用語の別正本ではない。

| 対象                                                                                           | 原文                                                                 | 直す前                                                                          | 直した訳                                                                               | 種類       |
| ---------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- | ------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | ---------- |
| `rulebooks/tsd-rulebook.md`、`rulebooks/tsd-index-rulebook.md`（推奨 Frontmatter 項目）        | 共通の項目の型・許可値・必須は…を正本とする                          | the types, allowed values, and required status of the common fields             | the types and allowed values of the common fields …, and for which fields are required | 意味       |
| `recipes/tsd-recipe.md`（作成前に集める情報、対象環境・前提条件のコツ）                        | 構築担当者への確認、構築担当者に聞く                                 | the person in charge of the build                                               | the person in charge of setup                                                          | 用語       |
| `rulebooks/tsd-index-rulebook.md`（導入文、禁止事項）、`samples/tsd-index-sample.md`（導入文） | 構築・実装・運用・変更時、構築や実装の前提、構築・変更の作業前       | at the time of build、the build and implementation、Before build or change work | at the time of setup、setup and implementation、Before setup or change work            | 用語       |
| `recipes/tsd-recipe.md`（動作確認のコツ）                                                      | 入力サイズ…合否を決める時点をそろえて測る                            | measure with the input size, … all specified                                    | keep the input size, … the same across measurements                                    | 意味       |
| `recipes/tsd-recipe.md`（継続利用・運用のコツ）                                                | 通信切断・プロセス再起動・環境再構築を、一つずつ仮に起こして確かめる | Assume … one at a time, and check what happens                                  | Cause … one at a time on a trial basis, and check the result                           | 動作       |
| `recipes/tsd-recipe.md`（更新・復旧・撤去のコツ）                                              | 競合する待受                                                         | conflicting listening ports                                                     | conflicting listeners                                                                  | 足しすぎ   |
| `rulebooks/tsd-rulebook.md`（導入文）                                                          | 採用設定が反映され正常に動いているか                                 | and the platform is working normally                                            | and everything is working normally                                                     | 足しすぎ   |
| `rulebooks/tsd-rulebook.md`（全体方針）                                                        | 技術領域・接続関係・一連の利用場面を単位とし                         | a continuous usage situation                                                    | a series of usage situations                                                           | 意味       |
| `samples/tsd-sample.md`（目的）                                                                | 読み終えた時点の到達状態は                                           | The state reached after following this document                                 | The state to reach by the time you finish reading                                      | 意味       |
| `samples/tsd-sample.md`（バックアップの取得）                                                  | 取得時刻                                                             | Time                                                                            | Time of backup                                                                         | 抜け       |
| `rulebooks/tsd-index-rulebook.md`（全体方針、禁止事項）                                        | 全依存パッケージ                                                     | all dependent packages                                                          | all dependency packages                                                                | 意味       |
| `rulebooks/tsd-index-rulebook.md`（全体方針）                                                  | 複数システムの場合も範囲を明示する                                   | State the range explicitly                                                      | State the scope explicitly                                                             | 用語       |
| `rulebooks/tsd-index-rulebook.md`（技術スタック一覧の列）                                      | 担当責務は対象と役割を一文で示す                                     | Show the target and the role of the responsibility in one sentence              | For the responsibility, show the target and the role in one sentence                   | 修飾の範囲 |
| `samples/tsd-index-sample.md`（ESLint の行の備考）                                             | CI で失敗したプルリクエストは取り込まない                            | A pull request that failed in CI is not merged                                  | Do not merge a pull request that failed in CI                                          | 強さ       |

補足は次のとおり。

- 「必須」は、第 11 組までのレビュー済みの作成ルールと同じ形にそろえた。文書の `status` と読み違える required status を避ける。
- 「構築」は環境や基盤を整える作業を指す。同じ文書に成果物の build（「build・テスト・静的検査」）があり、the build と訳すと取り違える。同じ組の「初期構築」の訳（initial setup）に合わせた。
- dependent packages は「それに依存する側のパッケージ」と読める。原文は対象が依存するパッケージの全件を指す。
- 「仮に起こして確かめる」は、同じ recipe の「作成前に集める情報」が取り出し元を「対象環境での試行」としているため、想定ではなく試行として訳した。
- 完成例の ESLint の行は取り込みの禁止を述べる規則で、事実の記述に読める受動態を命令形に直した。

読みやすさだけの直しの主なものは、`samples/tsd-sample.md` の区分のセル（Scope を、対になる Out of scope に合わせて In scope）、列名 Responsible Role（ほかの完成例と同じ Responsible role）、`rulebooks/tsd-index-rulebook.md` の「一覧」の訳ゆれ（list を index に統一）である。

### 5.3. 残した表記と直さなかった判断

本文・表・図のラベル・コメントに日本語の訳し残しはない（6 件で日本語の文字を含む行は 0）。

| 文書                               | 箇所                                                               | 判断                                                                                                           |
| ---------------------------------- | ------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------- |
| `templates/sysd-index-template.md` | 「変更の入口の表」を the table in where to start a change とする訳 | レビュー済みの `samples/sysd-index-sample.md` の同じ文と一致しており、章の訳語とも合う                         |
| `templates/sysd-index-template.md` | 「実在する所在」を its existing location とする訳                  | `rulebooks/sysd-index-rulebook.md` の「実在する生成コマンド」（the existing generation command）と同じ語である |
| 各文書                             | 「構成」を structure とする訳                                      | 用語集に「構成」の項目はなく、6 件の中と第 11 組の設計索引で一貫している                                       |
| `samples/tsd-sample.md`            | 導入文の and the database is working normally                      | 原文に主語はないが、文書の対象が DB 基盤であり、読み手が補う主語と一致する                                     |
| `samples/tsd-sample.md`            | 「記録を退避」を evacuating records とする訳                       | 用語集の「退避」（evacuation）のとおり                                                                         |
| `samples/tsd-sample.md`            | 「確定済みの販売記録」を Finalized sales records とする訳          | 完成例の用語集の「会計確定」（finalize the checkout）と同じ語で、原文も DB の commit とは書いていない          |
| `samples/tsd-sample.md`            | 「トランザクション」を database transaction とする訳               | 販売の取引（transaction）と紛れない言い換えで、意味は変わらない                                                |
| `recipes/tsd-recipe.md` ほか       | 「常駐プロセス」を resident process とする訳                       | recipe と作成ルールで一貫しており、意味は取れる                                                                |
| `recipes/tsd-recipe.md`            | 「対応のない主張」を claims without a counterpart とする訳         | 第 11 組のレビューと同じ判断。続く手順が何との対応かを示している                                               |

### 5.4. 参照先と原文側の論点

名前を挙げている章は、英語版のある参照先の見出しと照合した。recipe が挙げる “Information to collect”・“Overall procedure”・“Viewpoints”・“Final checks” と、“Overview and position in the documentation” から “Reference information” までの 11 章の名前は、recipe の「各章の書き方」の見出しと作成ルールの本文要件の行に一致する。完成例の中の “Overall structure and connection paths”・“List of adopted settings”・“Connection settings and handling of secrets”・“Operating schema changes and migrations”・“List of operation checks”・“Taking backups”・“Restoration procedure”・“Troubleshooting guide”・“Relationship to other documents”・“Roles and conditions of application of the references”、雛形の “List of authoritative sources (table)”、作成ルールの列名 “Version and authoritative source” も一致する。`guides/docs-structure-guide.md` と `samples/prj-overview-sample.md` は英語版があり、表示名だけを使っている。

次の参照先はこの worktree に英語版がない。ID を保持し、英語版の追加時に章名・表示名を再確認する。

| ID                                    | 対象側での用途                                                                                        |
| ------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `specdojo:document-metadata-standard` | 作成ルール 2 件の共通の運用と frontmatter（表示名だけ）                                               |
| `specdojo:opd-index-sample`           | `samples/tsd-sample.md` が章名 “Backup and restore policy (RTO/RPO)” を挙げる。ほかの箇所は表示名だけ |

原文側の論点（本タスクでは変更しない）:

| 場所                                                                   | 食い違い・曖昧さ                                                                                                                                                        | 次のアクション                                                         |
| ---------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `tsd-sample.md` の「採用設定一覧」と「採用値・推奨値・未決事項の区別」 | 一覧の「採用値・版」の列に載せて反映の手順まで書いた `max_connections`・`connection_limit`・`shared_buffers` を、次の節では推奨値に分類している                         | 日本語側で、採用値（見直し条件付き）か推奨値かをそろえる               |
| `tsd-sample.md` の「復元の手順」の手順 2                               | 「`fly proxy 15432:5432 --app kinuya-db` を起動した別の端末で実行する」が、proxy を起動した端末と別の端末か、proxy を起動してある別の端末かを決められない。英語版は前者 | 日本語側で「`fly proxy` を起動した端末とは別の端末で」などに書き分ける |
| `tsd-rulebook.md` と `tsd-index-rulebook.md` の「共通の運用」          | 整形・lint を含めない先が「業務の動作確認」と「業務の受入確認」で食い違う                                                                                               | 日本語側でどちらかにそろえるか、違いの理由を確かめる                   |
| `tsd-rulebook.md` と `tsd-recipe.md` の秘密情報の良い例                | 同じ例が「シークレット管理から注入する」と「credential store から渡す」で食い違う                                                                                       | 日本語側で語をそろえる                                                 |

### 5.5. 翻訳標準・用語集への追加案

本タスクでは標準と用語集を変更していない。

- 「共通の項目の型・許可値・必須は…を正本とする」が、この組でも作成ルール 2 件で required status になっていた。範囲の外では `rulebooks/sld-rulebook.md` に 1 件残っている。翻訳標準の言い回しの表に、この定型文の訳（the types and allowed values of the common fields …, and for which fields are required）を足す案。第 11 組のレビューの案と同じ内容である。
- 「構築」が 3 件（recipe、一覧の作成ルール、一覧の完成例）で build になり、同じ文書の成果物の build と紛れた。用語集に「構築」（setup。環境・基盤を整える作業。動詞は set up）を足し、build は成果物の build だけに使う案。「再構築」は rebuild のままでよい。
- 「一覧」が一覧の作成ルールの中で list と index に割れていた。1 件だけのため決まりの案にはせず、索引・一覧の作成ルールをレビューするときの確認点として申し送る。

### 5.6. 検証・申し送り

- 6 件に Prettier を実行した（3 件を整形、3 件は変更なし）。対象限定の markdownlint（cli の `npx markdownlint`）は指摘 0 件。
- `specdojo-docs-lint translation-structure` と構造テスト `cli:tests/docs/specdojo/translations.test.ts` は、executor の実行環境でコマンドが許可されず流せなかった。完了条件のとおり親 runner の `cli:test-docs` に任せる。見出しの数・順序・階層、リンク、コードブロック、表の行数と列数は変えていない。
- 日本語原文・用語集・翻訳標準・CHANGELOG・保護された設定は変更していない。成果物の `status` と翻訳元の hash・date も保持した。一時ファイルは作っていない。
- 変更したのは cli の英語版 5 件で、`templates/sysd-index-template.md` は照合の結果、変更なしとした。
- 次のアクションは、「参照先と原文側の論点」の未翻訳の参照先の追加時の再照合と日本語側の 4 件の判断、「翻訳標準・用語集への追加案」の採否、範囲の外の `rulebooks/sld-rulebook.md` に残る required status の修正である。

## 6. 関連ドキュメント

- [[prj-0001:pjr-480w-i18n-cross-agent-review|全件に使うレビュー手順案]]
- [[prj-0001:pjr-qj5v-i18n-ready-translate-12|第 12 組の英訳]]
- [[prj-0001:pjr-yq9m-i18n-ready-review-11|第 11 組のレビュー（必須の定型文の先例）]]
- [[specdojo:translation-standard|翻訳標準]]
- [[specdojo:tsd-rulebook|技術領域別 技術スタック詳細定義（TSD）作成ルール]]
- [[specdojo:tsd-index-rulebook|技術スタック一覧（TSD Index）作成ルール]]
