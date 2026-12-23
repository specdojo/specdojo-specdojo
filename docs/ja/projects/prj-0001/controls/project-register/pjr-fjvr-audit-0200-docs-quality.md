---
specdojo:
  id: prj-0001:pjr-fjvr-audit-0200-docs-quality
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-23T13:09:25Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-23T17:39:13Z"
  conclusion: 採点・カタログ・検査・サイトのコードを監査し、22 件（高 0・中 11・低 11）を挙げた。読んでいない範囲が半分ほど残る。直す範囲は 3 つの監査をまとめて indie に確かめる
---

# PJR-FJVR 0.20.0 の前の監査 3: 採点・カタログ・schedule・文書サイト

## 1. 概要

grade・catalog・schedule・trace・test-docs・docs-lint・docs-site を読み、誤った結果を正しいように見せる問題を中心に洗い出す

## 2. 入力

- 2026-12-23 に indie が、年末年始に Claude の利用枠が増える間にまとめて進める作業として起票と実行を承認した。期限は 1/5。見つかった不具合の修正は、内容を indie に見せてから進める

## 3. 完了条件

cli の develop の今の版を対象にする。読むだけで、コード・テスト・文書は変えない。

- 書き換えるのは、この項目の個票 `docs/ja/projects/prj-0001/controls/project-register/pjr-fjvr-audit-0200-docs-quality.md` だけである。
- 対象の範囲: grade・review・catalog・schedule・kata・trace・test-docs・dashboard・routine・job（cli の src）と、packages の docs-lint・docs-site。
- 次の観点で、対象のコードを実際に読んで問題を探してある。
  - 誤った結果を正しいように見せる場合（採点・検査・集計・追跡の見落とし、失敗を成功と扱う、古い結果を新しいと扱う）
  - 大きなリポジトリや壊れた YAML・Markdown で、落ちる・終わらない・黙って飛ばす場合
  - 文書の中身が、サイトで危ない HTML やスクリプトとして出る場合
  - 日本語と英語の設定で、結果や判定が変わってしまう場合
- 見つけた問題を対応結果の表に書く。1 件ごとに、場所（ファイルと行）・起きること・起きる条件・影響を受ける人・重大度（高・中・低）・直し方の案・確かめた方法（コードを読んだ、テストや小さな再現で動かした）を書く。動かして確かめていないものは、そう書く。
- 重大度が高いものと中のものは、呼び出し元と既存のテストまで読み、すでに防いでいないかを確かめてから載せる。思い込みの指摘を外した件数と主な理由も書く。
- 読んだファイルと読まなかったファイルの範囲が分かる。
- 直す項目を起票するときのまとまり（一緒に直すと良い組と、0.20.0 の前に直すべきか）の案がある。登録簿への起票はしない。
- 利用者の秘密や認証情報が漏れうる問題は、再現の手順を詳しく書かず、場所と直し方だけを書く。
- 認証情報・秘密鍵・環境変数のファイル・秘密の置き場は読まない。外部への送信、公開、push はしない。一時ファイルを残さない（消せなかったものは、パスを申し送りに書けばよい）。
- コードを変えないので、全件のテストは流さない。流せない確認は申し送りに書き、報告の validations には載せない。

## 4. 作業内容

| No  | 作業                                       | 担当 | 状態 | メモ                                                                                                 |
| --- | ------------------------------------------ | ---- | ---- | ---------------------------------------------------------------------------------------------------- |
| 1   | 対象を読み、問題の候補を集める             | DEV  | done | 対象のうち「読んだ範囲」に挙げたファイルを読んだ。読んでいないファイルは「読まなかった範囲」に挙げた |
| 2   | 呼び出し元とテストで裏を取り、表にまとめる | DEV  | done | 重大度が中の 11 件は呼び出し元と既存のテストを確かめた。思い込みの候補 12 件を外した                 |

## 5. 対応結果

### 5.1. 実施内容

- cli の作業ツリー（develop から切った task worktree）のコードを読み、問題を 22 件見つけた。重大度は高 0 件、中 11 件、低 11 件である。コード・テスト・文書は変えていない。
- 読んだ範囲では、重大度が高の問題（広い条件で誤った合格を出す、秘密が漏れる）は見つからなかった。ただし対象の半分ほどは読んでいないため、高の問題がないとは言えない。
- 場所は cli のリポジトリのルートからのパスと行で示す。
- 動かして確かめたのは No 3 だけである（このリポジトリで `npx specdojo catalog validate` を project の指定なしで流した）。ほかはコードを読んで確かめた。全件のテストは流していない。
- 利用者の秘密や認証情報が漏れうる問題は、読んだ範囲では見つからなかった。No 9 は文書の中身がサイトの組み立ての処理で動く問題のため、再現の手順を書かず、場所と直し方だけを書いた。

### 5.2. 見つけた問題

| No  | 重大度 | 場所                                                                                                                                                                                                                       | 起きること                                                                                                                                                                                            | 起きる条件                                                                                                                            | 影響を受ける人                                                          | 直し方の案                                                                                                                                           | 確かめた方法                                                                                                                                                                                                             |
| --- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | 中     | `packages/docs-lint/src/lint-changed.mjs:45-49`、`:67-75`                                                                                                                                                                  | 変えた Markdown のうち、名前に日本語などの ASCII でない文字を含むファイルが、`lint:md:changed` と `lint:fm:changed` の対象から黙って外れる。ほかに対象がなければ `no changed files` で成功する        | git の既定（`core.quotePath` が有効）では、そのパスを引用符と 8 進の表記で出す。`-z` を使わずに行で分けているため、`.md` で終わらない | 日本語の名前の文書を置く利用者、exec の親検証でこの検査に頼る runner    | `git diff` と `git ls-files` に `-z` を付けて NUL で分ける（`src/trace/touched.ts:103` と同じ扱い）。日本語の名前のテストを足す                      | コードを読んだ。`tests/tools/lint-changed.test.ts` に ASCII でない名前の場合はない。git を流す再現は権限で止まり、動かしていない                                                                                         |
| 2   | 中     | `src/catalog/build.ts:159-174`、呼び出し元 `src/trace/stale.ts:82`、`src/grade/targets.ts:593`                                                                                                                             | 読めない `dct-*.yaml` を黙って飛ばす。`trace stale` と `trace touched` はその成果物を照らさずに `stale=0` を出し、`grade` の対象探しと完了条件からもその成果物が消える                                | カタログの 1 ファイルが YAML として壊れている（merge の衝突の印が残った場合など）、または `groups` がない                             | 毎晩の `trace stale --report` と dashboard を読む人、成果物を採点する人 | 読めないファイルを error として返し、`trace` と `grade` を止めるか、飛ばしたファイルを報告に出す                                                     | コードを読んだ。`src/trace/stale.ts`・`src/trace/touched.ts`・`src/grade/targets.ts` のどれも飛ばしたファイルを確かめていない。`tests/src/catalog/merge.test.ts` は正常な読み取りだけを扱う。動かしていない              |
| 3   | 中     | `src/catalog/catalog.ts:98-101`（`:68-72` と食い違う）、`src/schedule/schedule.ts:45-48`、`src/build/build.ts:251`、`src/dashboard/dashboard.ts:93`、`src/dashboard/timeline.ts:28`                                        | project を指定しないと `current_project` を見ず、設定の最初の project を使う。`catalog validate` は別の project のカタログを、今の project の `repos` と観点で検査して `OK` を出しうる                | 設定に project が 2 つ以上あり、`current_project` が最初の project でない。`--project` と `SPECDOJO_PROJECT` を渡していない           | 複数の project を 1 つのリポジトリに置く利用者                          | project の決め方を 1 つの関数にまとめ、`grade`・`trace`・`routine`・`job` と同じく `current_project` を先に見る                                      | 動かした。このリポジトリ（`current_project` は `prj-0001`）で `npx specdojo catalog validate` を流すと、`prj-0000` を選んで `catalog_path not set` で止まった。別の project にカタログがある場合の誤検査は動かしていない |
| 4   | 中     | `src/grade/previous-findings.ts:87-94`、`:119-137`、`src/grade/apply.ts:930-945`                                                                                                                                           | 前回と同じ文の指摘を、今の本文からの引用がないと外す。観点の指摘がすべて外れると level を 4 にする。直っていない blocker・major が消え、`verdict` が `pass` になり、根拠の基準も記録される            | 再採点で、採点者が前回の指摘を同じ文で書き、`QUOTE` を付けないか、引用が本文と一致しない（「記載がない」型の指摘は引用しにくい）      | `verdict` を事実として使う review、`--verdict pass` で絞る人            | blocker・major を外すときは level を上げず、採点をやり直すか、`verdict` を `needs-work` に留める。外した件数だけでなく重大度も結果に残す             | コードを読んだ。`tests/src/grade/previous-findings.test.ts` がこの動きを設計どおりとして扱う。警告と `previous_findings.dropped` は出るが、`verdict` は変わらない。動かしていない                                        |
| 5   | 中     | `src/grade/target-discovery.ts:200-223`、`:292-298`                                                                                                                                                                        | `--rulebook-changed` が rulebook の中身ではなく、rulebook の採点の時刻で決める。rulebook を直しても採点し直すまで対象にならず、採点し直しただけで対象になる。`specdojo:` 以外の rulebook は常に対象外 | rulebook を編集した後、その rulebook を採点していない                                                                                 | rulebook の変更を受けた文書を採点し直す人                               | `--dependency-changed` と同じく、採点の時点の rulebook の hash を `source_hashes` に記録して比べる                                                   | コードを読んだ。`tests/src/grade/triggers.test.ts:600-629` が採点の時刻での判定を確かめている。動かしていない                                                                                                            |
| 6   | 中     | `src/test-docs/reports.ts:377-397`、呼び出し元 `src/test-docs/generate.ts:83-90`                                                                                                                                           | 複数のレポートに同じテストがあると、最初の結果を残す。先のレポートで通り、後のレポートで落ちたテストが `passed` と出る                                                                                | 旧形式の test-docs の設定で、同じテストを含むレポートを 2 つ以上並べる（ブラウザごとの JUnit、流し直しのレポートなど）                | テストカタログで結果を読む人                                            | 同じテストの結果は悪いほうを残す（CBT の `worst` と同じ考え方）                                                                                      | コードを読んだ。`tests/src/test-docs/reports.test.ts:193-209` は未実行を実行の結果で埋める場合だけを扱う。CBT の経路（`src/test-docs/cbt/results.ts`）は失敗を残す。動かしていない                                       |
| 7   | 中     | `src/dashboard/dashboard.ts:220-232`、`:577-594`、`:286-293`、`:779-785`                                                                                                                                                   | Grade の章が、採点の後に本文が変わった結果も `pass` として数える。読めない採点結果は黙って除く。登録簿を読めないと、要対応とおすすめの章が「ありません」になる                                        | 採点の後に文書を編集した。採点結果の YAML か登録簿の個票が壊れている                                                                  | dashboard で状況を判断する PM                                           | `content_hash` が今の本文と違う結果を「採点の後に変更」として分けて数える。読めなかったファイルの件数と名前を章に出す                                | コードを読んだ。文書サイトの要約（`packages/docs-site/.vitepress/grade-records.ts:391`）は変更の有無を示すが、dashboard は示さない。動かしていない                                                                       |
| 8   | 中     | `src/schedule/build.ts:286-294`、`:520-522`、`:562-566`、`:621-625`                                                                                                                                                        | `cross_domain_dependencies` の `dependent`・`requires` が対象の成果物にないと、その依存を黙って捨てる。前提の成果物より先にタスクが実行できる schedule になる                                         | strategy の `cross_domain_dependencies` の `local_id` を書き間違えた、または対象から外した                                            | schedule を作る人、その順番で exec を流す人                             | 対象にない `local_id` を error にする（別の track を指す場合は、その書き方を分ける）                                                                 | コードを読んだ。`buildScheduleTrack` の error の一覧にこの検査はない。`tests/src/schedule` でこの項目を扱うのは `strategy-generate.test.ts` だけである。動かしていない                                                   |
| 9   | 中     | `packages/docs-site/.vitepress/config.mts:1191-1376`、`packages/docs-lint/src/markdownlint-rule-no-unbalanced-html-tags.cjs:29`、`:38`                                                                                     | Markdown の中の HTML と script の要素、Vue の式を、サイトがそのまま出す。組み立ての処理と閲覧者のブラウザで動く。docs-lint は対応の取れた `script` の要素を通す                                       | 文書に HTML・script・Vue の式がある。別のリポジトリの文書（`repos`・`external_projects`）や、agent が書いた文書も同じ扱いになる       | サイトを組み立てる CI、公開したサイトの閲覧者                           | 信頼する文書の範囲を決める。範囲の外の文書には、`script` の要素・イベントの属性・`javascript:` のリンクを止める lint か、HTML を無効にした描画を使う | コードを読んだ。HTML を止める設定は `config.mts` にない（VitePress の既定に従う）。チャットの描画・wikilink・grade の要約は文字として出している。動かしていない                                                          |
| 10  | 中     | `src/trace/stale.ts:113-131`、`:199`、`src/trace/touched.ts:123-132`、`:150-156`                                                                                                                                           | `trace touched` は、文書の状態を読めない成果物と、解決できない根拠を黙って外す。`ready=0 touched=0` で成功する。`trace stale` は採点結果が 1 件壊れていると全体が止まる                               | Frontmatter が壊れている、リポジトリが取り出されていない、採点結果の YAML が壊れている                                                | commit の hook と CI の警告に頼る人                                     | 外した件数と理由を報告に出す。`trace stale` は壊れた結果を `unavailable` に入れて続ける                                                              | コードを読んだ。`src/trace/command.ts:103-108`・`:147-151` は失敗を終了コード 1 で返すが、外した成果物は出さない。動かしていない                                                                                         |
| 11  | 中     | `packages/docs-lint/src/validate-yaml-schema.ts:205-270`、`packages/docs-lint/src/validate-history-links.ts:45-50`、`src/catalog/catalog.ts:428-432`                                                                       | 対象が 0 件でも成功する。`yaml-schema --modeline` は何も出さずに終了コード 0、`history-links` は警告だけで終了コード 0 になる                                                                         | glob の書き間違い、作業ディレクトリの違い、対象の置き場の移動                                                                         | 検査の成功を見て commit・統合する人、CI                                 | 明示の指定と同じく、0 件を error にする（`--allow-empty` を渡したときだけ通す）                                                                      | コードを読んだ。明示の指定（`:192-203`）と `lint-mermaid.mjs:91-94` は 0 件を error にしており、扱いがそろっていない。動かしていない                                                                                     |
| 12  | 低     | `src/review/grade.ts:52-68`、`:116-128`                                                                                                                                                                                    | review の前の鮮度を `content_hash` だけで決める。rubric や突き合わせ先が変わっても「最新」として採点を省き、plan に確定済みの事実として示す                                                           | 本文は同じで、rubric・rulebook・依存先が変わった                                                                                      | review をする人                                                         | rubric の ID と `source_hashes` も比べる。または plan の鮮度の行に、比べていないものを書く                                                           | コードを読んだ。`:49-51` の注釈が設計として述べている。動かしていない                                                                                                                                                    |
| 13  | 低     | `src/test-docs/analyze.ts:253`、`:348-356`、`:361-385`                                                                                                                                                                     | 要求の「充足」をテストの有無と状態だけで決める。落ちたテストしかない要求も、`未実施` の手動のケースしかない要求も「充足」になる                                                                       | 旧形式の test-docs で追跡表を作る                                                                                                     | 追跡表で要求の充足を読む人                                              | 結果を別の列で示すか、落ちた・未実施だけの要求を「一部充足」にする。設計の意図を確かめてから決める                                                   | コードを読んだ。設計の意図（有無だけを見る）かどうかは確かめていない。動かしていない                                                                                                                                     |
| 14  | 低     | `src/grade/apply.ts:1048-1064`（`src/grade/markdown.ts:133-155` と食い違う）                                                                                                                                               | 採点結果を別ファイルに書く経路では、観点が文書に当てはまらない完了条件も数え、理由のない `unsatisfied` として記録する                                                                                 | カタログの完了条件の観点が、その文書の種類に当てはまらない                                                                            | 完了条件の充足を読む人                                                  | 要約と詳細の両方で `applicableDoneCriteria` を通す                                                                                                   | コードを読んだ。検証（`:623-634`）は当てはまる条件だけを求める。動かしていない                                                                                                                                           |
| 15  | 低     | `src/shared/grade-result.ts:237-287`                                                                                                                                                                                       | 採点結果の `findings` の各要素と `finding_counts` の値を確かめない。数でない値があると件数が `NaN` になり、`--max-findings` の絞り込みを通る                                                          | 採点結果の YAML を手で直した、または壊れた                                                                                            | 採点結果を絞り込む人、dashboard を読む人                                | 読み取りで各要素の型を確かめる（文書サイトの `parseGradeRecord` と同じ程度）                                                                         | コードを読んだ。動かしていない                                                                                                                                                                                           |
| 16  | 低     | `src/test-docs/reports.ts:60-72`、`src/test-docs/xml.ts:10-12`、`:35-37`                                                                                                                                                   | 旧形式では、Playwright の知らない `status` を `passed` にする。JUnit XML で読み取りの式に合わない要素は黙って飛ばす                                                                                   | 道具の版が上がり `status` が増えた。属性の書き方が XML として崩れている                                                               | 旧形式の test-docs の利用者                                             | 知らない `status` は error にする（CBT の `run-report.ts:95-97` と同じ）。読めなかった要素があれば error にする                                      | コードを読んだ。CBT の経路は知らない `status` と件数の違いで止める。動かしていない                                                                                                                                       |
| 17  | 低     | `packages/docs-site/.vitepress/theme/FrontmatterTable.vue:58-63`、`packages/docs-site/.vitepress/external-links.ts:326-334`                                                                                                | Frontmatter の値や wikilink の id が `constructor` などの組み込みの名前だと、表のリンクの解決が関数を引き、ページの描画が失敗するか、壊れたリンクになる                                               | Frontmatter の値が `constructor`・`toString` など。本文に `[[constructor]]` と書く                                                    | そのページを含むサイトを組み立てる人                                    | `Object.hasOwn` で引くか、`Map` に替える                                                                                                             | コードを読んだ。動かしていない                                                                                                                                                                                           |
| 18  | 低     | `packages/docs-lint/src/validate-history-links.ts:10-16`、`src/grade/target-discovery.ts:112`、`:119`、`:216-220`、`packages/docs-site/.vitepress/grade-records.ts:246`、`:283`                                            | 置き場を `docs/ja` に固定している。`docs/en` に置いた履歴ファイルは検査されず、`--rulebook-changed` は `docs/en` の rulebook を見ない。文書サイトは `docs/ja/projects` の採点結果だけを探す           | 文書を `docs/en` に置く project                                                                                                       | 英語で運用する利用者                                                    | 言語の階層を設定から引くか、`docs/*/` を対象にする。0.20.0 で英語の project を支える範囲を決めてから直す                                             | コードを読んだ。英語の project を支える範囲の決まりは確かめていない。動かしていない                                                                                                                                      |
| 19  | 低     | `src/trace/specs-render.ts:112`、`src/trace/specs-generate.ts:79`、`src/test-docs/tags.ts:53`、`src/test-docs/analyze.ts:106`、`src/schedule/strategy-generate-document.ts:108`、`packages/docs-lint/src/glob-files.ts:39` | 並べ替えにロケールを指定しない `localeCompare` を使う。実行する環境の言語の設定で順番が変わり、生成物の `--check` が差分を出しうる                                                                    | 日本語を含む tag や名前を並べる。生成した環境と検査する環境で言語の設定が違う                                                         | 生成物を CI で検査する人                                                | 符号位置での比較か、ロケールを固定した比較に替える                                                                                                   | コードを読んだ。ASCII だけの id では差が出にくい。動かしていない                                                                                                                                                         |
| 20  | 低     | `src/trace/touched.ts:98-117`、`src/shared/evidence-hash.ts:210-228`、`:243-249`                                                                                                                                           | `trace touched` が、根拠にかからないファイルも含めて、変えた全ファイルの前後を `git show` で読む。根拠がディレクトリのときは、`dist` などの生成物も含めて全ファイルを構文木にする                     | 数千のファイルを変えた commit や CI の範囲。根拠に大きなディレクトリを指す                                                            | 大きなリポジトリで hook を使う人                                        | 根拠にかかるパスに絞ってから中身を読む。生成物の置き場を除く設定を足す                                                                               | コードを読んだ。時間は測っていない                                                                                                                                                                                       |
| 21  | 低     | `src/grade/plan.ts:69`、`src/grade/apply.ts:157-202`                                                                                                                                                                       | H1 の有無の検査が、コードの囲みの中の `#` で始まる行でも通る。採点者の出力のうち、決まった形でない指摘の行は黙って読み飛ばし、`LEVEL: 4` ならそのまま通る                                             | 本文に H1 がなく、シェルのコードの囲みに注釈の行がある。採点者が指摘を別の書き方で書いた                                              | 採点結果を読む人                                                        | H1 の検査はコードを除いた本文で行う（目印の検査と同じ `stripMarkdownCode`）。観点の中の読めない行が一定以上あれば採点をやり直す                      | コードを読んだ。動かしていない                                                                                                                                                                                           |
| 22  | 低     | `src/grade/target-discovery.ts:182-198`                                                                                                                                                                                    | `--unreviewed` が schedule の置き場を `execution/../schedule` と決め打ちし、読めないと空として扱う。schedule にある文書も対象に入る                                                                   | `schedule_path` を既定と違う場所に置く、または schedule の YAML が壊れている                                                          | `--unreviewed` で対象を選ぶ人                                           | `getProjectSchedulePath` で引き、読めないときは error にする                                                                                         | コードを読んだ。動かしていない                                                                                                                                                                                           |

### 5.3. 外した候補

思い込みの候補を 12 件外した。主な理由は、呼び出し元か近くの検査がすでに防いでいたことである。

- チャットの描画・wikilink・grade の要約が HTML を出す、という候補 3 件。チャットと wikilink は文字として出していた（`packages/docs-site/src/chat.ts:24-36`、`config.mts:1324-1369`）。grade の要約は、`v-html` と `innerHTML` を検索して、文書の中身を渡す箇所がないことだけを確かめた（`theme/GradeSummary.vue` の本体は読んでいない）。
- 重みのない category の観点が score に入らない、上限の値が数でないと超過を見逃す、指摘の重大度より高い level が通る、という候補 3 件。`src/grade/targets.ts:94-146` と `src/grade/core.ts:241-259` が止めていた。
- CBT が書きかけのレポートを受け付ける、後の成功が前の失敗を消す、別の版の結果を混ぜる、という候補 3 件。`src/test-docs/cbt/run-report.ts:60-66`、`src/test-docs/cbt/results.ts:344-354`、`src/test-docs/cbt/runs.ts:104-123`・`:179-182` が止めていた。
- review が別の対象（kata と成果物）の採点結果を最新として使う、という候補。`src/review/grade.ts:228-231` が古い扱いにしていた。
- Mermaid の検査の処理が落ちると成功になる、という候補。`packages/docs-lint/src/lint-mermaid.mjs:112-134` が未検査として失敗にしていた。
- 取り出していないリポジトリの根拠を抜いたまま基準を記録する、という候補。`src/shared/evidence-baseline.ts:46-49` が止めていた。

### 5.4. 読んだ範囲と読まなかった範囲

全体を読んだファイルは次のとおり。

- `src/grade`: `core.ts`、`result.ts`、`apply.ts`、`markdown.ts`、`previous-findings.ts`
- `src/review`: `grade.ts`
- `src/catalog`: `catalog.ts`
- `src/schedule`: `schedule.ts`
- `src/trace`: `command.ts`、`stale.ts`、`touched.ts`
- `src/test-docs`: `analyze.ts`、`generate.ts`、`reports.ts`、`xml.ts`、`cbt/evaluate.ts`、`cbt/results.ts`、`cbt/run-report.ts`、`cbt/runs.ts`
- `src/routine`: `status.ts`
- `src/job`: `noop.ts`
- `src/dashboard`: `trace-stale.ts`
- `src/shared`（呼び出し先として）: `grade-result.ts`、`evidence-hash.ts`、`evidence-baseline.ts`
- `packages/docs-lint`: `bin/specdojo-docs-lint.js`、`src/lint-changed.mjs`、`src/validate-yaml-schema.ts`、`src/glob-files.ts`、`src/lint-mermaid.mjs`、`src/history-links.ts`、`src/validate-history-links.ts`
- `packages/docs-site`: `src/chat.ts`、`.vitepress/grade-records.ts`、`.vitepress/external-links.ts`、`.vitepress/theme/FrontmatterTable.vue`

一部だけを読んだファイルは次のとおり。

- `src/grade/plan.ts`（30〜224 行）、`src/grade/targets.ts`（60〜150 行、560〜890 行）、`src/grade/target-discovery.ts`（56〜472 行）、`src/grade/pipeline-state.ts`（150〜249 行）、`src/grade/run.ts`（420〜454 行）
- `src/catalog/build.ts`（112〜181 行と、関数・error の一覧）
- `src/schedule/build.ts`（286〜318 行、516〜644 行と、関数・error の一覧）
- `src/dashboard/dashboard.ts`（握りつぶしの前後と 560〜619 行）、`src/dashboard/action-required.ts`（55〜129 行）、`src/dashboard/routines.ts`（40〜109 行）
- `packages/docs-site/.vitepress/config.mts`（300〜409 行、1130〜1379 行）

読まなかったファイルは次のとおり。ここには問題が残っている見込みがある。

- `src/grade` の残り（`run.ts` の大半、`size-metrics.ts`、`superseded-records.ts`、`interruption.ts`、`record-root.ts`、`commit.ts`、`command-*.ts`）
- `src/review` の `plan.ts`・`types.ts`
- `src/catalog` の残り（`generate.ts`、`plan.ts`、`plan-generate.ts`、`plan-prompt.ts`、`scaffold.ts`、`rewrite-repo-paths.ts`、`build-references.ts`、`build-render.ts`、`document-target.ts`、`viewpoints-check.ts`）
- `src/schedule` の残り（`approach.ts`、`phase-sets.ts`、`strategy-profiles.ts`、`strategy-generate*.ts`）
- `src/kata` の全部
- `src/trace` の `specs-*.ts`・`stale-report.ts`
- `src/test-docs` の残り（`render.ts`、`config.ts`、`command.ts`、`markdown.ts`、`requirements.ts`、`tags.ts`、`cbt` のうち読んだ 4 件以外）
- `src/dashboard` の残り、`src/routine` の残り（`routine.ts`、`definition.ts`、`sync.ts`、`storage.ts`）、`src/job` の残り（`job.ts`、`definition.ts`、`checkpoint-seed.ts`、`run-state.ts`、`template.ts`）
- `packages/docs-lint` の残り（`remark-*.ts`、`markdownlint-rule-*.cjs`、`deliverable-type.cjs`、`validate-md-content.ts`、`validate-glossary-references.ts`、`validate-rulebook-schema-enums.ts`、`lint-d2.mjs`、`mermaid-parse-worker.mjs`、`context-marker.ts`）
- `packages/docs-site` の残り（`config.mts` の大半、`site-scope.ts`、`sidebar*.ts`、`kata-staging.ts`、`product-repos.ts`、`exec-record-*.ts`、`finding-location.ts`、`src/gen-*-svg.ts`、`theme` の残り）
- `packages/update`、vscode のリポジトリ、認証情報・環境変数のファイル・秘密の置き場は対象外で、読んでいない。

### 5.5. 起票のまとまりの案

登録簿への起票はしていない。次のまとまりを案とする。

| 組  | 含める No                | 内容                                                   | 0.20.0 の前に直すか                                                                                          |
| --- | ------------------------ | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| A   | 1、11                    | docs-lint が対象を黙って外す・0 件で成功する           | 直す。変更が小さく、検査の見落としに直結する                                                                 |
| B   | 2、10                    | 壊れたカタログ・採点結果を黙って飛ばす（trace・grade） | 直す。毎晩の報告が誤って 0 件を出す                                                                          |
| C   | 3                        | project の既定の決め方をそろえる                       | 直す。変更は小さいが、既定が変わるため変更履歴に書く                                                         |
| D   | 4、5、12、14、15、21、22 | grade の判定と絞り込みの甘さ                           | No 4 は方針を indie が決めてから直す。ほかは 0.20.0 の後でよい                                               |
| E   | 6、13、16                | 旧形式の test-docs の結果の扱い                        | 0.20.0 の後でよい。旧形式を残す期間を決めてから直す                                                          |
| F   | 7                        | dashboard が古い結果と読めないファイルを示さない       | 0.20.0 の後でよい                                                                                            |
| G   | 8                        | schedule が書き間違えた依存を捨てる                    | 直すのが望ましい。error にすると既存の strategy が止まりうるため、先に既存の strategy で確かめる             |
| H   | 9、17                    | 文書サイトが文書の中身をそのまま動かす・組み込みの名前 | No 9 は、別のリポジトリの文書を公開のサイトに載せるなら、0.20.0 の前に信頼する範囲を決める。No 17 は後でよい |
| I   | 18、19                   | 言語の設定で結果が変わる                               | No 18 は、0.20.0 で英語の project を支えるなら直す。支えないなら、その旨を文書に書く                         |
| J   | 20                       | 大きな変更で `trace touched` が遅い                    | 0.20.0 の後でよい                                                                                            |

### 5.6. 残課題

- 「読まなかった範囲」のファイルは監査していない。とくに `src/grade/run.ts`、`src/schedule` の生成、`src/job`、`src/routine`、`src/kata`、`packages/docs-site` の設定の大半が残っている。続きの監査を別の実行で行うかは indie が決める。
- No 3 のほかは動かして確かめていない。直す項目を起票するときに、小さな再現を完了条件に入れるとよい。
- No 1 の再現（一時のリポジトリで git を流す）は、executor の権限で止まった。親か人が、日本語の名前の Markdown を足した作業ツリーで `npm run lint:md:changed` を流すと確かめられる。
- 一時ファイルは作っていない。

## 6. 関連ドキュメント

- [[prj-0001:pjr-index|プロジェクト登録簿]]: この項目の登録先。直す項目の起票先でもある。
