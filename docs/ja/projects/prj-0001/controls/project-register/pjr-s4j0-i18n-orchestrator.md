---
specdojo:
  id: prj-0001:pjr-s4j0-i18n-orchestrator
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-21T23:52:59Z"
  due_on: "2026-12-26"
  completed_at: "2026-12-22T00:10:05Z"
  conclusion: orchestrator と devcontainer の画面の表示・朝報告・引き継ぎの文を output_locale で英語でも作れるようにし、2 つのフォルダを検査の対象に入れた。
  derived_from:
    - PJR-C0HH
---

# PJR-S4J0 オーケストレーターの表示を英語でも作れるようにする

## 1. 概要

orchestrator と devcontainer の画面の表示・注意の文を言語ごとの表へ分け、設定で英語を選べるようにする（agent への合図と指示は日本語のまま）

## 2. 入力

- 言語の設定の名前は PJR-E83H で確認中。決まるまでは今の `output_locale` を使う
- 英語版の第 1 段（PJR-C0HH）の子項目。PJR-W0V1・PJR-91DS・PJR-ZPRW と同じ進め方とする

## 3. 完了条件

- 対象: `cli:src/orchestrator/` と `cli:src/devcontainer/`。利用者に見える日本語の固定の文（画面の表示とエラー、`orchestrator brief` の注意の文、`orchestrator handoff` が起票する項目に CLI が付ける文、生成する設定や文書の見出し）を、土台の項目（PJR-W0V1）で作った表へ移し、英語の表を作る。
- agent への指示の文は範囲の外とし、日本語のまま残す（PJR-BRCG の決定）。`orchestrator attach` が会話に入れる合図（`[specdojo]` で始まる行）や、起動時に agent へ渡す指示もこれに当たる。どれを外したかを対応結果に書く。
- `orchestrator brief --format json` の項目名と値の形（`stage`・`cautions` の `kind` など）は変えない。人が読む説明の文だけを対象にする。
- 英語の設定で `orchestrator brief`・`orchestrator handoff --dry-run` などを代表して流し、画面の表示に日本語の固定の文が残らないことをテストで固定する。日本語の出力は、変える前の実装で作った期待値と変わらないことをテストで確かめる。
- 移し終えたフォルダを、日本語の固定の文の検査の対象に入れる。範囲が 1 日の run に収まらないと分かったら、移し終えたフォルダだけを検査の対象に入れ、残りを申し送りに書いて完了としてよい。
- typecheck・lint（ESLint は、新しく足したテストのファイルも含めて流す。型にしか使わない import は `import type` にする）・関係する単体テストを流す。全件のテストは親の検証で確かめるので、流せないことだけを理由に incomplete にしない。報告の validations では、全件のテストを `not_applicable` とし、理由に「親の検証が流す」と書く（`not_run` は runner が失敗と扱う）。

## 4. 作業内容

| No  | 作業                                                         | 担当 | 状態 | メモ                                                                                               |
| --- | ------------------------------------------------------------ | ---- | ---- | -------------------------------------------------------------------------------------------------- |
| 1   | 変える前の実装で、日本語の出力の期待値を作る                 | DEV  | done | `cli:tests/fixtures/orchestrator-locale/ja.snap`、`cli:tests/fixtures/devcontainer-locale/ja.snap` |
| 2   | `cli:src/orchestrator/` の固定の文を表へ移し、英語の表を作る | DEV  | done | `cli:src/orchestrator/messages/`                                                                   |
| 3   | `cli:src/devcontainer/` の固定の文を表へ移し、英語の表を作る | DEV  | done | `cli:src/devcontainer/messages/`。`init` と `update` の比較にも言語を渡す                          |
| 4   | 章の名前と承認待ちの題を、どちらの言語でも読めるようにする   | DEV  | done | `cli:src/register/ticket-headings.ts`、`cli:src/orchestrator/night.ts`                             |
| 5   | 2 つのフォルダを日本語の固定の文の検査の対象に入れる         | DEV  | done | `cli:tools/check-japanese-literals.mjs`                                                            |
| 6   | 設定とコマンドの説明を直す                                   | DEV  | done | 設定リファレンス、コマンドリファレンス（オーケストレーター）                                       |

## 5. 対応結果

- 設定の `output_locale` を `en` にすると、次の文が英語になる。
  - `orchestrator handoff` が起票する項目の題と、「進行中」・「判断待ち」の章の中身。
  - `orchestrator night` の朝報告と、起票する承認待ちの題・説明。
  - `orchestrator integration-tests` の朝報告。
  - `orchestrator inbox-triage` が案を拒否した理由。
  - `devcontainer scaffold` と `init` が書く `ssh-config.sample` のコメント。
- `orchestrator brief` の文は、もともとどの設定でも英語だったため変えていない。`--format json` の項目名と値の形も変わらない。英語の設定で流して日本語が出ないことだけをテストで固定した。ほかの画面の表示とエラーも、もともと英語である。
- 日本語の出力は、変える前の実装で作った期待値と変わらないことをテストで確かめた。承認待ちの題と説明だけは、変える前のコードに書かれていた文をテストに写して比べた。
- `orchestrator handoff --dry-run` は、`register add` に渡す引数と章のファイルをテストの中で `register add` に流して確かめた。個票の雛形にある行のほかに日本語は出ない。
- 読み戻し: `register` は「進行中」と `In progress`、「判断待ち」と `Awaiting decisions` を同じ章とみなす。`orchestrator night` は、承認待ちの項目がすでにあるかを両方の言語の題で見るため、設定を切り替えても二重に起票しない。
- `update` が配った写しを比べるときも同じ言語で描くため、英語で作った `ssh-config.sample` は差分に出ない。

### 5.1. 日本語のまま外した文

いずれもコードに `i18n-exempt` のコメントで理由を書いた。

| 場所                                    | 文                                                       | 理由                           |
| --------------------------------------- | -------------------------------------------------------- | ------------------------------ |
| `cli:src/orchestrator/attach.ts`        | 版の更新を知らせる `[specdojo]` の行                     | agent への合図                 |
| `cli:src/orchestrator/attach-limit.ts`  | 利用上限のリセットの後の再開の合図                       | agent への合図                 |
| `cli:src/orchestrator/attach-notify.ts` | register の変化と依頼を知らせる `[specdojo]` の行        | agent への合図                 |
| `cli:src/orchestrator/inbox-triage.ts`  | 仕分けの agent に渡す指示                                | agent への指示                 |
| `cli:src/orchestrator/night.ts`         | 失敗の理由から承認が要るかを見分ける語（`範囲`・`承認`） | 読み取りだけに使い、出力しない |

### 5.2. 申し送り

- `handoff` の個票の章の見出しと、手で書く章の案内は、英語の設定でも日本語で出る。個票を日本語の雛形だけから作るためで、`register add` と同じ扱い。
- `cli:templates/devcontainer/` の雛形（`kill-stale-vscode.sh`、`remote-host/` の `specdojo-tmux.sh.sample` と `devcontainer-tmux.sh`）のコメントは日本語のまま残した。`cli:src/` の外で、文の表ではなくファイルの言語の版が要る。英語にするかは別の項目で決める。
- 仕分けの agent への指示は、理由（`note`）を日本語で書くよう求める。英語の設定でも、`register triage` が個票に書く理由は日本語になる。
- 見張りの朝報告（`orchestrator watch-scan`）の文は `cli:src/exec/` にあり、この項目の範囲の外。
- 設定の名前は PJR-E83H の結論が出るまで `output_locale` のまま使った。名前が変わるときは `getOutputLocale` を通す所はそのままでよく、テストの設定と説明の文書を直す。

### 5.3. CHANGELOG に書く事項

- 区分: 追加
- 文案: 設定の `output_locale` を `en` にすると、`specdojo orchestrator handoff` が起票する引き継ぎ、`orchestrator night` と `orchestrator integration-tests` の朝報告、`orchestrator inbox-triage` の拒否の理由、`devcontainer scaffold` が書く `ssh-config.sample` のコメントも英語で書きます。設定していない場合の出力は変わりません（PJR-S4J0）。

## 6. 関連ドキュメント

- [[prj-0001:pjr-c0hh-i18n-cli-messages|PJR-C0HH]]（epic）
- [[prj-0001:pjr-w0v1-i18n-message-catalog-dashboard|PJR-W0V1]]（文の表と言語の選び方の土台）
- [[prj-0001:pjr-brcg-english-edition-approach|PJR-BRCG]]（agent への指示の文を対象から外す根拠）
- [[prj-0001:pjr-e83h-output-locale-name|PJR-E83H]]（設定の名前の確認）
- [[specdojo:specdojo-config-reference|SpecDojo設定リファレンス]]（`output_locale` の説明）
- [[specdojo:command-reference-orchestrator|CLIコマンドリファレンス（オーケストレーター）]]（`orchestrator` の説明）
