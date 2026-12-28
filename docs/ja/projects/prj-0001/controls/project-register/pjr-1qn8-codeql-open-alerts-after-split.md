---
specdojo:
  id: prj-0001:pjr-1qn8-codeql-open-alerts-after-split
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: low
  owner: DEV
  registered_at: "2026-12-28T04:01:26Z"
  completed_at: "2026-12-28T17:11:59Z"
  conclusion: 開いている CodeQL の 24 件を、直す 1 件・誤検知 12 件・想定どおり 11 件に分けた。直す 1 件は 0.23.0 に入れた。GitHub で閉じる操作は、indie の承認の後に行う。
  derived_from:
    - PJR-FY4Q
---

# PJR-1QN8 CodeQL の開いている 24 件を、直すものと閉じるものに分ける

## 1. 概要

リポジトリを分けた後の specdojo-cli で、CodeQL の指摘が 24 件開いている（高 7・中 17）。0.22.1 の PR でも、テストのコードの 1 件（#28）で CodeQL の検査が失敗の印になった。src の高 3 件は、オーケストレーターの確認では誤検知に見える。指摘が残っていると、新しい本物の指摘を見落とす。

## 2. 入力

- 指摘の一覧は、オーケストレーターが 2026-12-28 に読み取った番号・場所を使う。#28 worktree-base-access.test.ts:10、#27 source-scans.ts:57、#26 kill-stale-vscode.integration.test.ts:257、#25 orchestrator/launch.ts:268、#24 markdownlint-rule-no-unbalanced-html-tags.cjs:39、#23 attach.test.ts:1726、#22 generated-drift.test.ts:126、#20 grade-records.test.ts:545、#17・#9 external-project.ts:532・434、#16 project-docs-boundary.test.ts:39、#15 orchestrator/launch.ts:127、#14 agent-read-roots.ts:40、#13 grade-per-document.test.ts:875、#12 update/system.ts:10、#10 dist-freshness.ts:168、#8 nightly-integration-tests.ts:244、#7 job.ts:305、#6 worktree-ops-commit.ts:803、#5 worktree-process.ts:55、#4 parent-validation.ts:649、#3 doctor.ts:100、#2・#1 job-worktree.integration.test.ts:170・166（いずれも main の行）

## 3. 完了条件

- `main` で開いている CodeQL の 24 件（#1〜#28 のうち開いているもの）を、直す・誤検知・想定どおりに分け、理由を対応結果の表に書いてある。PJR-FY4Q・PJR-NJJY の判断と同じ箇所は、その判断を引き継ぐ
- 直すと決めたものを直してある。少なくとも `cli:tests/src/shared/worktree-base-access.test.ts` の 10 行（最初の引用符だけを置き換える。#28）は、`replaceAll` にする
- 閉じる理由の文案（英語）を、番号ごとに書いてある。GitHub で閉じる操作は人が行う
- 警告を消すためだけに、動きや読みやすさを損なう書き換えをしない
- 保護された設定・`CHANGELOG.md`・文書の `status` は変えない。全件のテストと lint は親の検証で確かめる

## 4. 作業内容

| No  | 作業                                                         | 担当     | 状態 | メモ                                                                                                       |
| --- | ------------------------------------------------------------ | -------- | ---- | ---------------------------------------------------------------------------------------------------------- |
| 1   | 24 件の箇所と呼び出し元を読み、分類する                      | executor | done | 直す 1 件・誤検知 12 件・想定どおり 11 件                                                                  |
| 2   | #28 を直す                                                   | executor | done | `cli:tests/src/shared/worktree-base-access.test.ts` の 10 行を `replaceAll` にした                         |
| 3   | 閉じる理由の英語の文案を書く                                 | executor | done | 対応結果の「閉じる理由の文案」                                                                             |
| 4   | GitHub で #28 以外の 23 件を閉じ、#28 が消えたことを確かめる | 人       | open | GitHub の操作は人が行うため、executor では実行できない。#28 の確認は、直しが `main` に入った後の解析で行う |

## 5. 対応結果

### 5.1. 分類と理由

直すのは #28 の 1 件で、誤検知が 12 件、想定どおりが 11 件である。箇所は入力の一覧のとおりで、いずれも `cli` のファイルである。

_ASSUMPTION_: 規則は、箇所のコードと過去の判断から推定した。GitHub の警告の画面と検出の経路は executor から見ていない。S は `js/incomplete-sanitization`、E は `js/shell-command-injection-from-environment`、C は `js/bad-code-sanitization`、T は `js/bad-tag-filter` を指す。閉じる前に画面の規則と照らし、違うものは閉じずに見直す。

| 番号 | 規則 | 箇所                                               | 判断       | 理由                                                                                                                                                                                                    |
| ---- | ---- | -------------------------------------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| #28  | S    | `worktree-base-access.test.ts:10`                  | 直す       | 期待値が最初の引用符だけを置き換え、製品の `shellQuote`（すべて置き換える）と食い違う。今の固定値は引用符が 1 つなので結果は同じだが、値を変えると誤る                                                  |
| #27  | S    | `source-scans.ts:57`                               | 誤検知     | 渡る名前は、正規表現が拾った識別子（英数字・`_`・`$`）だけ。正規表現で意味を持つ文字は `$` しかなく、それをすべて逃がしている。`\` は入らない                                                           |
| #26  | C    | `kill-stale-vscode.integration.test.ts:257`        | 誤検知     | `mkdtempSync` で作った一時パスを、`node` で動かす一時ファイルの文字列リテラルにする。HTML の script には埋め込まない。#20 と同じ形                                                                      |
| #25  | E    | `orchestrator/launch.ts:268`                       | 想定どおり | 利用者が選んだ agent の CLI を、引数の配列で起動する。PJR-FY4Q の #11〜#19 と同じ `platformSpawn` の経路                                                                                                |
| #24  | T    | `markdownlint-rule-no-unbalanced-html-tags.cjs:39` | 誤検知     | HTML を無害化するフィルターではなく、文書サイトの読み方を写した検査。Vue のコンパイラーは `-->` だけでコメントを閉じ、本番ではコメントを出力しない。`--!>` で閉じるようにすると、サイトの読み方とずれる |
| #23  | C    | `attach.test.ts:1726`                              | 誤検知     | テストの一時パスを、一時的な CommonJS のファイルへ書く。#20 と同じ形                                                                                                                                    |
| #22  | S    | `generated-drift.test.ts:126`                      | 誤検知     | 逃がす処理ではない。JSON の最初の `{` の直後にだけコメントを差し込むので、1 回の置換が正しい                                                                                                            |
| #20  | C    | `grade-records.test.ts:545`                        | 誤検知     | PJR-NJJY の判断を引き継ぐ。固定データを一時モジュールへ書く処理で、HTML へは埋め込まない                                                                                                                |
| #17  | E    | `external-project.ts:532`                          | 想定どおり | PJR-FY4Q の #16 の判断を引き継ぐ（`register add` の委譲）                                                                                                                                               |
| #16  | S    | `project-docs-boundary.test.ts:39`                 | 誤検知     | 渡る値は、`[A-Za-z_$][\w$]*` で拾った変数名だけ。#27 と同じ理由                                                                                                                                         |
| #15  | S    | `orchestrator/launch.ts:127`                       | 誤検知     | PJR-FY4Q の #20 の判断を引き継ぐ。先に `\` をすべて `/` に変えるので、逃がす文字を打ち消す `\` が残らない                                                                                               |
| #14  | S    | `agent-read-roots.ts:40`                           | 誤検知     | #15 と同じ順で処理する                                                                                                                                                                                  |
| #13  | E    | `grade-per-document.test.ts:875`                   | 誤検知     | `bash -c` に渡す文字列は固定。パスは位置引数で渡し、`"$1"`・`"$2"` と引用符で囲んで使うので、コマンドとして解釈されない                                                                                 |
| #12  | E    | `update/system.ts:10`                              | 想定どおり | PJR-FY4Q の #18・#19 の判断を引き継ぐ。今は `npx --yes @specdojo/update@latest` と利用者の引数を配列で起動する                                                                                          |
| #10  | E    | `dist-freshness.ts:168`                            | 想定どおり | PJR-FY4Q の #17 の判断を引き継ぐ                                                                                                                                                                        |
| #9   | E    | `external-project.ts:434`                          | 想定どおり | #17 と同じ経路（`register update` の委譲）                                                                                                                                                              |
| #8   | E    | `nightly-integration-tests.ts:244`                 | 想定どおり | PJR-FY4Q の #12 の判断を引き継ぐ                                                                                                                                                                        |
| #7   | E    | `job.ts:305`                                       | 想定どおり | job の `command` を shell で動かすことが機能そのもの。表の下の「信頼の範囲（#7）」を参照                                                                                                                |
| #6   | E    | `worktree-ops-commit.ts:803`                       | 想定どおり | PJR-FY4Q の #14 の判断を引き継ぐ                                                                                                                                                                        |
| #5   | E    | `worktree-process.ts:55`                           | 想定どおり | PJR-FY4Q の #15 の判断を引き継ぐ                                                                                                                                                                        |
| #4   | E    | `parent-validation.ts:649`                         | 想定どおり | PJR-FY4Q の #13 の判断を引き継ぐ                                                                                                                                                                        |
| #3   | E    | `doctor.ts:100`                                    | 想定どおり | PJR-FY4Q の #11 の判断を引き継ぐ                                                                                                                                                                        |
| #2   | C    | `job-worktree.integration.test.ts:170`             | 誤検知     | テストが渡す固定の判定を、`node` で動かす一時的な `.mjs` に書く。#20 と同じ形                                                                                                                           |
| #1   | C    | `job-worktree.integration.test.ts:166`             | 誤検知     | テスト内で組んだ固定の報告を、`node` で動かす一時的な `.mjs` に書く。#20 と同じ形                                                                                                                       |

信頼の範囲（#7）: `{{inputs.*}}` などの値は、引用符を足さずに `command` へ差し込まれる。job の定義を書く人と、入力を渡して起動する人を信頼する前提である。信頼できない値を入力に渡す使い方は、この判断の範囲に含めない。

E の想定どおりの 11 件は、利用者が選んだ実行環境（PATH・`ComSpec`・リポジトリ・導入済みの依存）を信頼する。環境に依存しないとは言えないため、誤検知にはしない（PJR-FY4Q と同じ）。

### 5.2. 閉じる理由の文案

GitHub のコメント欄に貼れるよう、1 件を 280 文字以内にした。#28 は閉じる操作をせず、直しが `main` に入った後の解析で消えるのを待つ。#28 の文案は、手で閉じる必要が出たときだけ使う。

| 番号 | GitHub の理由  | 文案                                                                                                                                                                                                                            |
| ---- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| #28  | （修正済み）   | `Fixed: the expected value now escapes every single quote with replaceAll, matching the production shellQuote.`                                                                                                                 |
| #27  | False positive | `The name is an identifier captured by a regular expression ([A-Za-z0-9_$] only). The only regex metacharacter it can contain is $, and every $ is escaped. A backslash cannot occur.`                                          |
| #26  | False positive | `Test code. JSON.stringify turns a path created by mkdtempSync into a string literal in a temporary script run by Node.js. It is not embedded in HTML and takes no external input.`                                             |
| #25  | Won't fix      | `Launches the agent CLI chosen by the user, with arguments passed as an array. Windows shims go through the shared cmd.exe escaping. PATH and ComSpec belong to the user's trusted environment.`                                |
| #24  | False positive | `This linter mirrors how the docs site parses Markdown; it is not an HTML sanitizer. The Vue compiler ends comments only at "-->" and drops them in production. Accepting "--!>" would make the linter disagree with the site.` |
| #23  | False positive | `Test code. JSON.stringify turns temporary paths into string literals in a CommonJS file run by Node.js. It is not embedded in HTML and takes no external input.`                                                               |
| #22  | False positive | `This is not escaping. The test inserts one comment after the first opening brace of a JSON file, so replacing only the first occurrence is intended.`                                                                          |
| #20  | False positive | `Test code. JSON.stringify writes a fixed local file URL and a fixed test object into temporary modules. It is not embedded in HTML or a script tag and takes no external input.`                                               |
| #17  | Won't fix      | `Delegates "register add" to the SpecDojo CLI installed in a repository the user configured. Arguments are passed as an array; Windows shims go through the shared cmd.exe escaping.`                                           |
| #16  | False positive | `Test code. The value is a variable name captured by a regular expression ([A-Za-z0-9_$] only). The only regex metacharacter it can contain is $, and every $ is escaped. A backslash cannot occur.`                            |
| #15  | False positive | `Every backslash is converted to a slash before the glob characters are escaped, so no backslash remains that could cancel an escape. The result is passed as one argument in an array.`                                        |
| #14  | False positive | `Every backslash is converted to a slash before the glob characters are escaped, so no backslash remains that could cancel an escape.`                                                                                          |
| #13  | False positive | `Test code. The script passed to "bash -c" is a constant string. The paths are positional parameters used only as quoted "$1" and "$2", so they are never parsed as shell code.`                                                |
| #12  | Won't fix      | `Runs npx with a fixed package name and the user's own arguments, passed as an array. Windows shims go through the shared cmd.exe escaping. PATH and ComSpec belong to the user's trusted environment.`                         |
| #10  | Won't fix      | `Runs the fixed command "npm run build". The package root is used only as the working directory, not as part of the command. PATH and ComSpec belong to the user's trusted environment.`                                        |
| #9   | Won't fix      | `Delegates "register update" to the SpecDojo CLI installed in a repository the user configured. Arguments are passed as an array; Windows shims go through the shared cmd.exe escaping.`                                        |
| #8   | Won't fix      | `Runs the npm integration tests. The temporary output path is a separate argument, and Windows shims go through the shared cmd.exe escaping. PATH and ComSpec belong to the user's trusted environment.`                        |
| #7   | Won't fix      | `Running the shell command written in a job definition is the purpose of this feature. The authors of job definitions and the users who start jobs with inputs are trusted, as with npm scripts.`                               |
| #6   | Won't fix      | `Runs the markdownlint installed in the user's own repository or in this package. The result path is a separate argument, and Windows shims go through the shared cmd.exe escaping.`                                            |
| #5   | Won't fix      | `Runs npm, SpecDojo or Node.js for a repository the user chose, with arguments passed as an array and shell set to false. Windows shims go through the shared cmd.exe escaping.`                                                |
| #4   | Won't fix      | `Runs npm scripts from a fixed allowlist, with arguments passed as an array and shell set to false. The working directory is not part of the command. PATH and ComSpec belong to the user's trusted environment.`               |
| #3   | Won't fix      | `The doctor command checks the versions of tools on the user's own PATH, using fixed names and arguments. Windows shims go through the shared cmd.exe escaping.`                                                                |
| #2   | False positive | `Test code. JSON.stringify writes a fixed verdict into a temporary script run by Node.js. It is not embedded in HTML and takes no external input.`                                                                              |
| #1   | False positive | `Test code. JSON.stringify writes a fixed report built in the test into a temporary script run by Node.js. It is not embedded in HTML and takes no external input.`                                                             |

### 5.3. 検証と残ること

- 読んだのは統合先から切った作業ツリーのコードである。手元にある `origin/main`（`75558be9`）と違うのは `doctor.ts`・`worktree-ops-commit.ts`・`external-project.ts`・`grade-records.test.ts` の 4 件で、差分は警告の箇所の処理を変えておらず、判断は `main` にも当てはまる。
- 全件のテストと lint は親の検証で確かめる。
- 保護された設定・`CHANGELOG.md`・文書の `status` は変えていない。

### 5.4. CHANGELOG に書く事項

なし（変えたのはテストのコードだけ）。

## 6. 関連ドキュメント

- [[prj-0001:pjr-fy4q-codeql-open-alerts|PJR-FY4Q]]（起動の経路と glob の判断の元）
- [[prj-0001:pjr-njjy-codeql-alerts-20-21|PJR-NJJY]]（#20 の判断の元）
- [[prj-0001:pm-orchestrator-playbook|運用メモ]]（CodeQL の扱い）
