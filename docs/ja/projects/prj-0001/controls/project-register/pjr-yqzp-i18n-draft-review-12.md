---
specdojo:
  id: prj-0001:pjr-yqzp-i18n-draft-review-12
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
  registered_at: "2026-12-22T22:42:26Z"
  completed_at: "2026-12-23T06:54:17Z"
  conclusion: 第 12 組の英語版を Fable が原文と突き合わせて直し、feature/v0.20.0-i18n に入った。
  derived_from:
    - PJR-CYHR
---

# PJR-YQZP draft の英語版を別の agent がレビューする（第 12 組／18）

## 1. 概要

opus が訳した第 12 組の 12 件を、fable が原文との照合と英語だけの通読で確かめて直す

## 2. 入力

- レビューの手順は PJR-480W の対応結果の「全件に使うレビュー手順案」による
- 2026-12-23 に indie が、レビューの担い手を fable にするよう依頼した

## 3. 完了条件

第 12 組の英訳（同じ番号の「英訳する」の項目）が cli の feature/v0.20.0-i18n に入った後に行う。原文は cli の日本語版の同じ相対パス。

- 次の 12 件の全文を、原文と 1 文ずつ（表はセルごと、図・コードは訳した行ごとに）照合し、主体・動作・強さ・条件・例外・数値・範囲の食い違いと、抜け・足しすぎを直してある。
  - `cli:docs/en/specdojo/samples/opr-incident-sample.md`
  - `cli:docs/en/specdojo/rulebooks/opr-index-rulebook.md`
  - `cli:docs/en/specdojo/samples/opr-index-sample.md`
  - `cli:docs/en/specdojo/samples/opr-monitoring-sample.md`
  - `cli:docs/en/specdojo/samples/opr-support-sample.md`
  - `cli:docs/en/specdojo/rulebooks/otp-rulebook.md`
  - `cli:docs/en/specdojo/samples/otp-sample.md`
  - `cli:docs/en/specdojo/rulebooks/otp-index-rulebook.md`
  - `cli:docs/en/specdojo/samples/otp-index-sample.md`
  - `cli:docs/en/specdojo/rulebooks/pm-orchestrator-playbook-rulebook.md`
  - `cli:docs/en/specdojo/samples/pm-orchestrator-playbook-sample.md`
  - `cli:docs/en/specdojo/templates/pm-orchestrator-playbook-template.md`
- 原文を見ずに全文を英語だけで読み、意味が取れない・取り違える箇所を直し、直した差分を原文と照合し直してある。
- 日本語が残っていない。名前を挙げている章が、英語版のある参照先の見出しと同じである。訳語が用語集と翻訳標準に合っている。
- 意味・強さ・範囲の誤りは、原文・直す前・直した訳を対応結果の表に書く。読みやすさだけの直しは、文書ごとの件数だけでよい。
- 2 件以上の文書にある同じ種類の誤りは、翻訳標準か用語集に足す決まりの案として書く。原文の側の誤りや食い違いは、直さずに一覧に書く。
- 日本語の原文 `cli:docs/ja/` は変えない。翻訳標準 `cli:docs/ja/specdojo/standards/translation-standard.md` は変えない。用語集 `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` は変えない。用語集の完成例 `cli:docs/ja/specdojo/samples/gl-sample.yaml` は変えない。構造の検査 `cli:tests/docs/specdojo/translations.test.ts` は変えない。`CHANGELOG.md` は変えない。保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない（消せなかったものは、パスを申し送りに書けば残さなかったものとみなす）。
- 整形・lint と、構造の検査が通る。流せない検査は親の検証と orchestrator に任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。用語の警告の一覧は orchestrator が流して見る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                                                           | 担当 | 状態 | メモ                                                                                 |
| --- | -------------------------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------ |
| 1   | 12 件を原文と 1 文ずつ（表はセルごと、コードは行ごと）照合する | DEV  | done | 意味・強さ・範囲の直し 9 件を対応結果の表に記録                                      |
| 2   | 英語だけで通読し、直した差分を原文と照合し直す                 | DEV  | done | 読みやすさだけの直しは文書ごとの件数を記録                                           |
| 3   | 日本語の残り・章の名前・訳語を確かめる                         | DEV  | done | 日本語の残りは 0 行。章の名前の食い違いは対象 12 件の中にはない                      |
| 4   | 決まりの案と、原文の側の論点を書く                             | DEV  | done | 決まりの案 4 件、原文の側の論点 5 件、範囲の外の英語版の食い違い 2 件                |
| 5   | 整形・lint・構造の検査を流す                                   | DEV  | open | 整形は実施。lint と構造の検査は executor に許可がなく、親の検証に任せる              |
| 6   | 用語の警告の一覧を流して見る                                   | DEV  | open | 完了条件のとおり orchestrator が流す。executor は `translation-structure` を流せない |

## 5. 対応結果

### 5.1. 実施範囲と結果

opus が訳した第 12 組の 12 件を fable がレビューした。CLI の task worktree（`exec/prj-0001-PJR-YQZP` の作業ツリー）の `docs/en/` を、同じ相対パスの `docs/ja/` の原文と照合した。本文は 1 文ずつ、表はセルごと、コードブロックは訳した行ごとに照合し、その後に原文を見ずに英語だけで通読して、直した箇所を原文と照合し直した。日本語の原文、翻訳標準、用語集、完成例の用語集、構造の検査、CHANGELOG、設定は変えていない。`translated_from` の `source_hash` も変えていない。

| 対象（CLI の `docs/en/specdojo/` からの相対パス） | 英語の行数 | 意味・強さ・範囲の直し | 読みやすさだけの直し |
| ------------------------------------------------- | ---------- | ---------------------- | -------------------- |
| `samples/opr-incident-sample.md`                  | 171        | 1                      | 9                    |
| `rulebooks/opr-index-rulebook.md`                 | 87         | 0                      | 1                    |
| `samples/opr-index-sample.md`                     | 207        | 3                      | 9                    |
| `samples/opr-monitoring-sample.md`                | 146        | 0                      | 3                    |
| `samples/opr-support-sample.md`                   | 147        | 0                      | 6                    |
| `rulebooks/otp-rulebook.md`                       | 104        | 1                      | 1                    |
| `samples/otp-sample.md`                           | 145        | 1                      | 6                    |
| `rulebooks/otp-index-rulebook.md`                 | 104        | 0                      | 3                    |
| `samples/otp-index-sample.md`                     | 126        | 2                      | 2                    |
| `rulebooks/pm-orchestrator-playbook-rulebook.md`  | 133        | 0                      | 1                    |
| `samples/pm-orchestrator-playbook-sample.md`      | 90         | 1                      | 0                    |
| `templates/pm-orchestrator-playbook-template.md`  | 77         | 0                      | 0                    |

### 5.2. 意味・強さ・範囲の直し

| 文書・場所                                        | 原文                                                                          | 直す前の訳                                                                                       | 直した訳                                                                                               | 種類                                                               |
| ------------------------------------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------ |
| `opr-index-sample` バックアップ確認・リストア手順 | 障害前の当日の取引は戻さず                                                    | Do not put back the transactions of the day before the incident                                  | Do not put back the transactions made on the day of the incident before it occurred                    | 意味: 「障害の前日の取引」と読めた                                 |
| `opr-index-sample` バックアップ確認・リストア手順 | 復元した前日分と日次締め記録の照合                                            | the restored data up to the previous day                                                         | the restored data for the previous day                                                                 | 足しすぎ: 原文にない「まで」を足していた                           |
| `opr-index-sample` バッチ再実行・失敗時対応       | 実行ログの `run_id` と結果を障害記録に書く                                    | writes the `run_id` in the execution log and the result in the incident record                   | writes the `run_id` from the execution log and the result in the incident record                       | 意味: `run_id` を実行ログへ書くと読めた                            |
| `opr-incident-sample` 日次・週次・月次点検手順    | 転記済みでない控えがないかを見る（完了条件の同じ句も）                        | copies not marked as copied into the system                                                      | copies that have not yet been copied into the system（完了条件は not yet copied）                      | 足しすぎ: 原文にない「印」を足していた                             |
| `otp-sample` 問合せ窓口/一次対応                  | P2 のときは一次対応の受け手へすぐ渡し                                         | the person who receives the first response                                                       | the person who handles the first response                                                              | 主体: 回答を受け取る人と読めた                                     |
| `otp-index-sample` 初期増員体制                   | P1 は開発担当が連絡を受けてから当日の閉店までに一次切り分け                   | the developer does the first isolation by the close of business of the day after being contacted | after being contacted, the developer does the first isolation by the close of business of the same day | 条件: 「連絡を受けた翌日」と読めた                                 |
| `otp-index-sample` 権限/アカウント移行            | 店主代表と家族利用者代表のアカウントで、現金販売とつけ販売を 1 件ずつ記録する | with each of the accounts of                                                                     | with the accounts of                                                                                   | 足しすぎ: 原文が決めていない「それぞれのアカウントで」を足していた |
| `otp-rulebook` 本文要件（関連ドキュメントの行）   | 分冊が無い場合も `（本書のみ）` と書き空欄にしない                            | If there are no separate volumes either                                                          | Even if there are no separate volumes                                                                  | 条件: 「分冊も無い場合」と読め、条件が変わっていた                 |
| `pm-orchestrator-playbook-sample` 目的と適用範囲  | wikilink の表示名「テスト方針」                                               | Sales Management CLI Testing Policy                                                              | Testing Policy                                                                                         | 足しすぎ: 表示名に原文にない語を足していた                         |

### 5.3. 読みやすさだけの直しの中身

件数は「実施範囲と結果」の表のとおり。直した種類は次の 4 つである。

- 「戻す」「戻し」を自動詞の `return` にしていた箇所を、`revert`・`roll back` にした（`opr-incident-sample`・`opr-index-sample`・`opr-monitoring-sample`）。
- 識別子での「照合」を `compare` にしていた箇所を、`match` にした（`opr-incident-sample`・`opr-index-sample`・`opr-monitoring-sample`・`opr-support-sample`）。
- 「操作の質問」「操作の仕方が分からない」を `question about operations`・`how to operate is not known` にしていた箇所を、運用（operations）と紛れない `question about an operation`・`how to perform an operation is unclear` にした（`opr-index-sample`・`opr-support-sample`・`otp-sample`・`otp-index-sample`）。
- 係り先が紛れる語順と、不自然な名詞句を直した（`otp-index-rulebook` の全体方針の括弧の位置、`otp-sample` の概要の対象範囲と平日 16 時以降、`otp-index-sample` の監視の表の説明文、`pm-orchestrator-playbook-rulebook` の「何を変えた項目なら」など）。

変えなかった箇所と理由は次のとおり。

- 「月次の見直し」の `monthly revision` は、翻訳標準の「見直す」の決まり（`review` はレビューにだけ使う）に合うため変えていない。
- 「個票の対応結果」の `response results of the ticket` と「留保」の `reservations` は、ほかの英語版と用語集に合うため変えていない。
- 業務手順の「完了条件」の `completion condition` と、登録簿項目の「完了条件」の `done criteria` は、翻訳標準の訳し分けに合っている。

### 5.4. 日本語の残り・章の名前・訳語

- 12 件とも、ひらがな・カタカナ・漢字を含む行は 0 行である。
- 本文で名前を挙げている章は、参照先の英語版の見出しと照合した。`opr-index-sample` の “Overview (index)”・“Incident response procedures”・“Alert handling procedures”・“Backup check and restore procedures”・“Batch reruns and handling of failures”・“Operational change work”・“Procedures for granting/revoking accounts”、`otp-index-sample` と `otp-sample` の “Monitoring/alerts”・“Initial reinforced staffing”・“Conditions for closing after the migration is complete”、`opd-index-sample` の inquiry handling policy、`cbt-policy-sample` の “Stand-ins and environments”、各文書の中の章の名前は一致した。括弧書きを省いた呼び方は、原文も同じ省き方である。
- 作成ルールの本文要件の表の章の名前は、`opr-index-sample`・`otp-index-sample`・`otp-sample`・`pm-orchestrator-playbook-template` の見出しと一致した。
- wikilink の参照先は、どれも英語版がある。
- 完成例の業務の語（店番担当・店主代表・つけ残高・販売控え・記録漏れ・売上記録・会計確定など）は `gl-sample.yaml` の訳、型の語（保護された設定・起票・引き継ぎなど）は用語集の訳に合っている。「端末」は `device` で、翻訳標準が禁じる具体化はない。

### 5.5. 翻訳標準か用語集に足す決まりの案

2 件以上の文書にあった同じ種類の誤りから、次の案を出す。本タスクでは翻訳標準も用語集も変えていない。

- 「当日の〜までに」と前後関係の句（「〜の前」「〜してから」）が同じ文にあるときは、`the day before ...`・`the day after ...` の並びを作らない。前後関係の句を文の先頭に出すか、`the same day`・`on the day of ...` を使う（`opr-index-sample`・`otp-index-sample`）。翻訳標準の「強さと言い回し」の表に足す案。
- 「戻す」「戻し」は、目的語のない `return` にしない。版・変更には `roll back` か `revert`、記録先の切替には `revert` か `switch back`、データには `restore` と訳し分ける（`opr-incident-sample`・`opr-index-sample`・`opr-monitoring-sample`）。翻訳標準の「強さと言い回し」の表に足す案。
- 「照合」は、件数・金額の突き合わせには `reconcile`、識別子での突き合わせには `match` を使い、`compare` に固定しない（運用手順の完成例 4 件）。翻訳標準の「強さと言い回し」の表に足す案。
- 「操作」を複数形の `operations` だけで訳すと「運用」と紛れる。画面の操作は `an operation`・`how to perform an operation` のように単数か動詞で訳す。「操作の質問」は完成例の問い合わせの分類の名前として 4 件に出るため、`gl-sample.yaml` に `question about an operation` として足す案（`opr-index-sample`・`opr-support-sample`・`otp-sample`・`otp-index-sample`）。

原文にない語の足しすぎ（`marked as`・`each of`・`up to`、表示名の語）は 4 件の文書にあったが、翻訳標準の基本方針がすでに禁じているため、決まりは足さず、レビューの照合の項目（抜け・足しすぎ）で拾う。

### 5.6. 原文の側の論点（直していない）

- `otp-rulebook` のファイル命名・ID規則の「日本語の表示名は H1 に書く」は、言語を日本語に限った書き方である。英語版は原文のとおり `Japanese display name` としている。
- `otp-index-sample` の権限/アカウント移行の検証方法は、「店主代表と家族利用者代表のアカウントで、現金販売とつけ販売を 1 件ずつ記録する」が、アカウントごとに 2 件なのか合わせて 2 件なのかを決めていない。
- `opr-index-sample` のアカウント付与/剥奪手順の緊急停止は、「`OPS` が気付いた時刻から 15 分以内に」の気付く主体が、`OPS` なのか店番担当なのかを決めていない。
- `otp-sample`・`otp-index-sample` の「閉店後までに」は、期限の終わりが決まらない。英語版は `by after the close of business` と原文のとおりにしている。
- 全体構成の作成ルールと完成例の章の名前は「アカウント付与/剥奪手順」、分冊の完成例の章の名前は「アカウント付与・剥奪手順」で、区切りが違う。英語版も原文のとおり `granting/revoking` と `granting and revoking` に分かれている。

### 5.7. 範囲の外の英語版との食い違い（直していない）

- `cli:docs/en/specdojo/rulebooks/opr-rulebook.md` の記述ガイドの見出しは、同じ原文の章の名前を、第 12 組の英語版と違う語で訳している（例: `Batch re-execution and handling of failures` と `Batch reruns and handling of failures`、`first-line handling` と `first response`、`provisional handling` と `interim response`）。
- `cli:docs/en/specdojo/samples/opr-change-sample.md` の見出し `First-line inquiry handling procedure` は、第 12 組の分冊の `First-response procedures for inquiries` と違う。統括の項目で、運用手順の章の名前の訳をそろえる対象にする。

### 5.8. 検証と申し送り

- 整形: 直した 11 件に `npx prettier --write` を流した。7 件は表の幅がそろい、4 件は変更なし。個票も整形した。
- Markdown lint と構造の検査（`translation-structure`、`cli:tests/docs/specdojo/translations.test.ts`）: executor には `specdojo-docs-lint` を流す許可がなく、流していない。親の検証（`cli:lint-md-changed`・`cli:lint-fm-changed`・`cli:test-docs`）に任せる。見出し・表の行数と列数・コードブロックの行数・wikilink は変えていない。
- 用語の警告の一覧は、完了条件のとおり orchestrator が流して見る。
- CLI の worktree の `git diff` は executor に許可がなく、差分の一覧は出していない。変更したファイルは「実施範囲と結果」の表で直しの件数が 1 以上の 11 件である。
- 一時ファイルは作っていない。

## 6. 関連ドキュメント

- [[prj-0001:pjr-480w-i18n-cross-agent-review|レビュー手順の正本（全件に使うレビュー手順案）]]
- [[prj-0001:pjr-cyhr-i18n-docs-and-kata|統括の項目]]
- [[specdojo:translation-standard|翻訳標準]]
- [[specdojo:opr-index-rulebook|運用手順 全体構成 作成ルール]]
- [[specdojo:otp-rulebook|運用切替計画 作成ルール]]
- [[specdojo:otp-index-rulebook|運用切替計画（ハイパーケア含む） 作成ルール]]
- [[specdojo:pm-orchestrator-playbook-rulebook|オーケストレーター運用メモ 作成ルール]]
