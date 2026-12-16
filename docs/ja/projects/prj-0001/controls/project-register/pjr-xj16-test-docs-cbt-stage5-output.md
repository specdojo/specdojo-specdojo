---
specdojo:
  id: prj-0001:pjr-xj16-test-docs-cbt-stage5-output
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
  registered_at: "2026-12-16T13:09:09Z"
  due_on: null
  completed_at: "2026-12-16T21:04:13Z"
  conclusion: 契約・テスト・結果の対応を cbt-report として書き出す処理を cli の develop に入れた
  derived_from:
    - PJR-6FRM
  depends_on:
    - PJR-FSSB
  commit_type: feat
  commit_scope: test-docs
---

# PJR-XJ16 test-docs の CBT 向けの派生レポートの段 5（出力と公開）を実装する

## 1. 概要

JSON と Markdown のレポートを書き、終了コード・差分の確認・コマンドリファレンスをそろえて使えるようにする

## 2. 入力

- 設計の正本は PJR-6FRM の対応結果。段 1 は PJR-M6VJ で実装した（対応結果に申し送りがある）
- 2026-12-16、indie が 0.19.0 に段 2〜5 と PJR-QQRN を含め、実行から手元の develop への取り込みと close まで進めることを承認した

## 3. 完了条件

- PJR-6FRM の設計の段 5（出力と公開）を cli に実装している: `test-docs generate` が `kind: cbt-report` の設定で、`out_dir` に `cbt-report.json`（正）と `cbt-report.md`（JSON だけから描く表示）を書く。JSON の schema を `docs/specdojo/schemas/v1/` に足す。
- 終了コードは、検査に通れば 0（テストの結果に失敗があっても 0）、`--fail-on` の種別に当たる診断か `--check` の差分があれば 1、検査不能は 2 とする。検査不能のときと `--check` のときは何も書かない。`--fail-on` の既定は設計の表のとおりで、`requirement-unlisted` は既定では失敗にしない。
- `out_dir` に同じ名前で本機能の出力でないファイルがあれば、検査不能として上書きしない。出力に生成日時・絶対パス・ケースの具体値・失敗の文面を入れない。
- `--check` は「出力の差分」「検査」「テストの結果」を 3 行に分けて示す。
- 人が行うテストの記録は「記録あり」「記録なし」だけを示し、合否は読んでいないことを出力から読み取れる。
- 小さな見本のリポジトリ（テストの中で作る一時のもの）で、`collect`・テストの実行・`stamp`・`generate` を CI の手順どおりに通すテストがある。2 回生成して差がない。設計の受入の例 E1〜E10 がすべてテストにある。
- 旧形式の設定で `generate` を流したときだけ、標準エラーへ非推奨の案内を出す（外すのは 2 つ以上後のマイナー版。手動ケースは自動で消さない）。出力・診断・終了コードは変えない。旧形式のテストの変更は、この案内の確かめを足すだけとする。
- コマンドリファレンス（`docs/ja/specdojo/references/command-reference.md`）に、新しい設定・`collect`・`stamp`・`generate` の使い方、CI の手順の例、`--forbid-only` が要ること、vitest で要求 tag を設定に宣言すること、`retry` をコマンドの引数で上書きしないこと、CI の成果物の残し方（通常は CI の既定、リリースに使った run だけ配置の記録と同じ場所）、夜間などは run ごとに別のレポートにすることを書いている。
- CBT の型のうち、派生レポートに触れる箇所が今の実装と食い違えば、参照と 1 文の案内だけを直す。型の規則は変えない。直した箇所を対応結果に書く。
- `CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」に、段 1〜5 をまとめた利用者向けの文案（追加と非推奨）を書いている。
- 正本が `_UNDECIDED_` の契約の行は、正本の文書が `documents` になくても `unknown-source` にせず、`undecided-source` だけを示す（段 3 の申し送りへの判断、2026-12-16）。段 3 の実装とテストをこれに合わせて直してよい。
- 段 2（PJR-DZ5Q）と段 3（PJR-ANCB）の対応結果の「残課題と申し送り」のうち、段 5 と書いてあるものを、コマンドリファレンスか出力に反映している。
- 段 4 の申し送りへの判断（2026-12-17、オーケストレーター）を実装し、それぞれに当たる例と当たらない例のテストがある。
  - 同じ CI の run で、後の回の記録があるのに前の回の記録がないときは、新しい種別 `missing-attempt` として示し、既定で失敗にする。
  - ファイルやその中の `beforeAll`・`afterAll` の失敗など、テストに結べない失敗があるファイルのテストを含む行は、`all_passed` にしない。
  - Playwright のレポート全体の `errors` が空でないときは、新しい種別 `run-error` として示し、既定で失敗にする。誤りの文面は出力に入れない。
- 設計（PJR-6FRM の対応結果）と違う形にする必要が出たら、違いと理由を対応結果に書く。決めていないことが要るなら、推測で決めずに止める。
- 旧形式（`kind` のない設定）の出力・診断・終了コードは変えない。旧形式の既存のテストが期待値を変えずに通る。
- 依存と `package.json` は変えない。試行のファイルを作らない。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。

## 4. 作業内容

| No  | 作業                                              | 担当               | 状態 | メモ                                                                                                         |
| --- | ------------------------------------------------- | ------------------ | ---- | ------------------------------------------------------------------------------------------------------------ |
| 1   | 完了条件の機能を実装する                          | DEV                | done | `cbt/generate.ts`・`cbt/report.ts`・`cbt/report-markdown.ts`・`cbt-report.schema.yaml`・コマンドリファレンス |
| 2   | 完了条件のテストを書く                            | DEV                | done | executor は流していない。合否は親の検証で決まる                                                              |
| 3   | 差分を読み、実物の入力で確かめて develop へ入れる | オーケストレーター | done | 確かめて cli の develop へ取り込んだ（`8b8918a`）                                                            |

## 5. 対応結果

### 5.1. 実施内容

変更はすべて cli にあり、コードは `src/test-docs/`、テストは `tests/src/test-docs/` に置いた。

- 出力: `test-docs generate` が、CBT 向けの設定で `cbt-report.json` と、JSON だけから描く `cbt-report.md` を書く。形は `cbt-report.schema.yaml` に足した。
- コマンド: 診断の後に、出力の差分・検査・テストの結果を 1 行ずつ示す。`--check`・`--fail-on`・終了コードは設計のとおり。検査不能のときは、本機能の出力でないファイルを含めて何も変えない。
- 段 3 の申し送り: 正本が未確定の行は、文書がなくても `unknown-source` にしない。
- 段 4 の申し送り: `missing-attempt` と `run-error` を足した。テストに結べない失敗のあるファイルのテストを含む行は `all_passed` を偽にし、`unbound_failure_files` にファイルを示す。
- 旧形式: 生成できたときに、標準エラーへ非推奨の案内を 1 行出す。出力・診断・終了コードは変えていない。既存のテストは、この案内の確かめだけを変えた。
- 受入の例: E1〜E10 がすべてテストにある。収集から生成までの通しは `cbt/generate.integration.test.ts`、コマンドの終了コードは `cbt/generate.test.ts` に足した。
- 文書: コマンドリファレンスの `test-docs` を書き直し、段 2〜4 の申し送りの制約を載せた。

### 5.2. 設計に足したこと

| 足したこと                                                                                                   | 理由                                                                                                  |
| ------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------- |
| vitest の捕まえられなかった誤りも、`uncollected-test` でなく `run-error` とする                              | JUnit XML は誤りの文面をテスト名に書くため、そのまま診断にすると失敗の文面が出力に入る                |
| その誤りのファイルがレポートにあれば（`addFileAttribute`）、そのファイルの行の `all_passed` も偽にする       | ファイルの分かる、テストに結べない失敗に当たる                                                        |
| レポートのテストのファイルが絶対パスなら検査不能とする。`--config` の絶対パスは相対に直して残す              | 出力に絶対パスを入れない決まりを守る                                                                  |
| 文書の commit は、未 commit の変更があるか Git の管理外なら `null` とする                                    | 読んだ内容と違う commit を、文書の版として示さない                                                    |
| 結果の値は `retry-unknown` でなく `retry_unknown` と書く                                                     | 設計の JSON の件数のキーに、テストごとの値もそろえた                                                  |
| 行に `counted`・`unbound_failure_files`、正本に `checked_items`、人が行うテストの記録に `result_read` を持つ | `all_passed` が偽の理由、箇所が未検査であること、合否を読んでいないことを、出力だけで読み取れるように |
| `--check` の差分は、`--fail-on` の値と文書の commit の違いでも出る                                           | どちらも出力に残る値のため。コマンドリファレンスに書いた                                              |

### 5.3. 型と案内の見直し

- CBT の rulebook・recipe・sample・template で派生レポートに触れる箇所は、今の実装と食い違わないため変えていない。
- 成果物リファレンスの「実装中で、今の版ではまだ生成できません」という 1 か所を、`kind: cbt-report` の設定の案内に直した。

### 5.4. CHANGELOG に書く事項

追加:

- `specdojo test-docs`（experimental）で、Contract-Based Testing の派生レポートを作れるようにしました。契約一覧（`cbt-contracts`）と導通テストの道筋（`cbt-smoke`）・要求を、テストの収集一覧・実行レポートと突き合わせ、契約のテスト漏れ、表にないテスト、要求の tag の誤りなどを示します。`test-docs collect` が vitest と Playwright のテストの一覧を集め、`test-docs stamp` がレポートごとに環境・commit・CI の run を記録し、`kind: cbt-report` の設定の `test-docs generate` が `cbt-report.json` と `cbt-report.md` を書きます。再実行や CI のやり直しで通ったテストは合格に数えず、`flaky` と示します。終了コードは、検査に通れば 0（テストの失敗は変えません）、診断か `--check` の差分があれば 1、検査できなければ 2 です。設定と CI の手順の例は、コマンドリファレンスの `test-docs` にあります（PJR-M6VJ・PJR-DZ5Q・PJR-ANCB・PJR-FSSB・PJR-XJ16）。

非推奨:

- `kind` のない設定の `specdojo test-docs generate`（工程別の試験の文書と `trc-requirements-to-tests` の生成）を非推奨にしました。生成のたびに標準エラーへ案内を出します。出力・診断・終了コードは変わりません。0.21.0 以降の版で外す予定です。`kind: cbt-report` の設定へ切り替えてください。生成した文書に手で書いたケースと対応方針は、自動で移しも消しもしません（PJR-XJ16）。

### 5.5. 残課題と申し送り

- 未確認: executor の環境では CLI とテストを流せなかった。整形と Markdown の検査だけを流している。実物の vitest を使う通しのテストも、親の検証で初めて流れる。
- 未確認: コマンドリファレンスの GitHub Actions の例は、実際の CI で流していない。
- テスト名は収集一覧のまま出力に載る。表駆動のテストの名前に具体値を書けば、出力にも入る。道具の側で見分けられないため、コマンドリファレンスに注意を書いた。
- `run-error` は、ファイルが分からなければどの行の `all_passed` も変えない。既定では検査が失敗になる。`--fail-on` で外したときは、診断も読む必要がある。
- `missing-attempt` は、1 回目に始まらなかったジョブを 2 回目で初めて流したときにも出る。記録だけでは、記録の紛失と見分けられない。
- 案内の版（0.21.0 以降）は、段 5 を 0.19.0 で出す前提で書いた。出す版が変われば、`command.ts` の案内・コマンドリファレンス・上の文案を直す。

### 5.6. オーケストレーターの確認（2026-12-17）

- executor が流せなかった型検査・eslint・関係するテスト 840 件・通しのテスト 27 件・文書サイトの組み立てが、すべて通った。
- 小さな見本のリポジトリで、ビルドしたコマンドの `collect`・テストの実行・`stamp`・`generate` を手で流した。2 回目の `--check` は差がなく、終了コード 0 になった。別物のファイルがあるときは終了コード 2 で止まり、上書きしなかった。出力に絶対パスはなかった。
- 1 回目の run は、流せなかった手動の実行を検証の欄に書いたため止まった。報告を直して再開した。

## 6. 関連ドキュメント

- 設計: [[prj-0001:pjr-6frm-test-docs-cbt-report-design|PJR-6FRM]]
- 先行: [[prj-0001:pjr-m6vj-test-docs-cbt-stage1|PJR-M6VJ（段 1）]]、[[prj-0001:pjr-dz5q-test-docs-cbt-stage2-collect|PJR-DZ5Q（段 2）]]、[[prj-0001:pjr-ancb-test-docs-cbt-stage3-match|PJR-ANCB（段 3）]]、[[prj-0001:pjr-fssb-test-docs-cbt-stage4-results|PJR-FSSB（段 4）]]
- 使い方: [[specdojo:command-reference|コマンドリファレンス]]
