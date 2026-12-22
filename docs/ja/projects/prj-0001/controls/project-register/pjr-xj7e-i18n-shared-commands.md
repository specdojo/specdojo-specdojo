---
specdojo:
  id: prj-0001:pjr-xj7e-i18n-shared-commands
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
  registered_at: "2026-12-22T02:34:58Z"
  due_on: "2026-12-26"
  completed_at: "2026-12-22T02:49:45Z"
  conclusion: shared に残っていた利用者に見える文を output_locale で英語でも作れるようにし、日本語の固定の文の検査の対象を src 全体にした。
  derived_from:
    - PJR-C0HH
---

# PJR-XJ7E 共通の処理とコマンドの入口の表示を英語でも作れるようにする

## 1. 概要

shared・commands・migrations に残る利用者に見える固定の文を言語ごとの表へ分け、src 全体を日本語の固定の文の検査の対象に入れる

## 2. 入力

- 言語の設定の名前は PJR-E83H で確認中。決まるまでは今の `output_locale` を使う
- 英語版の第 1 段（PJR-C0HH）の子項目。PJR-W0V1・PJR-91DS・PJR-ZPRW と同じ進め方とする

## 3. 完了条件

- 対象: `cli:src/shared/`・`cli:src/commands/`・`cli:src/migrations/` と、ほかに検査の対象に入っていない `cli:src/` の直下のファイル。利用者に見える日本語の固定の文（画面の表示とエラー、コマンドの説明、作る文書の見出し・表の列・説明）を、土台の項目（PJR-W0V1）で作った表へ移し、英語の表を作る。土台の言語の表そのもの（日本語の表）は対象外。
- agent への指示の文（plan・prompt の本文、共通の規約、agent へ渡す文）は範囲の外とし、日本語のまま残す（PJR-BRCG の決定）。読み取りだけに使う語と記号も、理由を付けて外す。どれを外したかを対応結果に書く。
- `--help` の説明の言語をどうするか（今の英語のままか、設定で切り替えるか）は、今の実装を確かめて対応結果に書く。切り替えない場合は、変えない。
- 英語の設定で代表のコマンドを流し、画面の表示と作る文書に日本語の固定の文が残らないことをテストで固定する。日本語の出力は、変える前の実装で作った期待値と変わらないことをテストで確かめる。
- 移し終えたフォルダを日本語の固定の文の検査の対象に入れ、`cli:src/` の全体が検査の対象になることを確かめる。1 日の run に収まらないと分かったら、移し終えたものを対応結果に書いて完了としてよい。
- typecheck・lint（ESLint は、新しく足したテストのファイルも含めて流す。型にしか使わない import は `import type` にする）・関係する単体テストを流す。全件のテストは親の検証で確かめるので、流せないことだけを理由に incomplete にしない。全件のテストは報告の validations に載せない（`not_run` も、決まった理由のない `not_applicable` も、runner が失敗と扱う）。

## 4. 作業内容

| No  | 作業                                                           | 担当 | 状態 | メモ                                                                                       |
| --- | -------------------------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------------ |
| 1   | 変える前の実装で、日本語の出力の期待値を作る                   | DEV  | done | `cli:tests/src/shared/shared-locale.test.ts`、`cli:tests/fixtures/shared-locale/ja-*.snap` |
| 2   | `cli:src/shared/` の固定の文を表へ移し、英語の表を作る         | DEV  | done | `cli:src/shared/messages/`                                                                 |
| 3   | 設定の `output_locale` を、文を出す入口から渡す                | DEV  | done | `cli:src/specdojo.ts`、`cli:src/commands/cli-program.ts`、`routine`・`init`・`config`      |
| 4   | 範囲の外の文と読み取りだけの語を、理由を付けて検査から外す     | DEV  | done | 対応結果の「検査から外したもの」                                                           |
| 5   | `cli:src/` の全体を日本語の固定の文の検査の対象に入れる        | DEV  | done | `cli:tools/check-japanese-literals.mjs`                                                    |
| 6   | 英語の出力と `--help` に日本語が残らないことをテストで固定する | DEV  | done | `cli:tests/src/shared/shared-locale.test.ts`、`cli:tests/src/init/init-locale.test.ts`     |
| 7   | 設定の説明と、開発者向けの手順を直す                           | DEV  | done | 設定リファレンス、`cli:CONTRIBUTING.md`                                                    |

## 5. 対応結果

- 日本語の固定の文が残っていたのは `cli:src/shared/` だけで、`cli:src/commands/` と `cli:src/migrations/` にはなかった。設定の `output_locale` を `en` にすると、次の文が英語になる。
  - `dist` の build が古いときの警告・中断と、`routine` などが作り直すときの表示
  - `init`・`config init` が `.gitignore`・`.gitattributes` に足す見出しのコメント
  - `config scaffold --viewpoints` が書くレビュー観点の `title`
  - 廃止した `register_sync` が残っているときの手順の案内と、CLI の版を読めないときのエラー
- 日本語の出力は、変える前の実装で作った期待値と 1 文字も変わらないことをテストで確かめた。言語を設定していない場合と `ja` を設定した場合の両方を比べている。
- 検査の対象（`MIGRATED_PATHS`）は `src` の 1 行にした。`cli:src/` の全体が対象になり、後から足すフォルダも自動で入る。
- `.gitignore`・`.gitattributes` は、言語を切り替えてもう一度 `config init` を流しても、同じ設定を足し直さない。

### 5.1. `--help` の言語

今の実装では、コマンドの説明はどの設定でも英語で、`output_locale` では切り替わらない。切り替えの仕組みがないため変えていない。`register update` の説明にだけ、個票の章と列の名前（「完了条件」「作業内容」など）が日本語で出る。個票を日本語の雛形から作るため、そのまま残した。全コマンドの `--help` にこれ以外の日本語がないことをテストで固定した。

### 5.2. 検査から外したもの

| 対象                                                                   | 理由                                                                |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------- |
| `cli:src/shared/plan-templates.ts` の規約の見出しと案内の文            | plan に入る、agent への指示の文（PJR-BRCG）                         |
| `cli:src/shared/package-paths.ts` の「参照先の本文」の見出しと案内の文 | agent・reporter に渡す文面（PJR-BRCG）                              |
| `cli:src/shared/plan-conventions.ts` の `共通規約 sha256:`             | plan に書き、CLI が読み戻す目印。変えると前に作った plan を読めない |
| `cli:src/shared/git.ts` の引用符と日本語の git のメッセージ            | git の出力の読み取りだけに使う                                      |
| `cli:src/shared/text.ts` の全角の括弧と句読点                          | 文章の中の URL の終わりを見分けるためだけに使う                     |

### 5.3. 申し送り

- `register_sync` の移行の手順を書いたガイドは日本語版だけのため、英語の案内は「日本語で書かれた節」と断って同じ URL を示す。英語版のガイドができたら、案内を直す。
- `cli:templates/` から写すファイル（hook のスクリプト、provider の設定の説明など）のコメントは、`cli:src/` の外のため日本語のまま残した。
- 設定の名前は PJR-E83H の結論を待つ。変わる場合は、設定を読む所と説明の文書を直す。この項目の文の表は変えなくてよい。

### 5.4. CHANGELOG に書く事項

- 区分: 追加
- 文案: 設定の `output_locale` を `en` にすると、`dist` の build が古いときの表示、`init`・`config init` が `.gitignore`・`.gitattributes` に足すコメント、`config scaffold --viewpoints` が書く題名、廃止した `register_sync` のエラーの案内も英語で書きます。設定していない場合の出力は変わりません（PJR-XJ7E）。

## 6. 関連ドキュメント

- [[prj-0001:pjr-c0hh-i18n-cli-messages|PJR-C0HH]]（epic）
- [[prj-0001:pjr-w0v1-i18n-message-catalog-dashboard|PJR-W0V1]]（文の表と言語の選び方の土台）
- [[prj-0001:pjr-brcg-english-edition-approach|PJR-BRCG]]（agent への指示の文を対象から外す根拠）
- [[prj-0001:pjr-e83h-output-locale-name|PJR-E83H]]（設定の名前の確認）
- [[specdojo:specdojo-config-reference|SpecDojo設定リファレンス]]（`output_locale` の説明）
