---
specdojo:
  id: prj-0001:pjr-67t3-i18n-catalog-register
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
  registered_at: "2026-12-21T22:08:53Z"
  due_on: "2026-12-26"
  completed_at: "2026-12-21T22:50:07Z"
  conclusion: 成果物カタログと登録簿の文書・画面の表示を、設定の output_locale で英語でも作れるようにした。
  derived_from:
    - PJR-C0HH
---

# PJR-67T3 成果物カタログと登録簿の表示を英語でも作れるようにする

## 1. 概要

catalog と register が作る文書と画面の固定の文を言語ごとの表へ分け、設定で英語を選べるようにする

## 2. 入力

- 言語の設定の名前は PJR-E83H で確認中。決まるまでは今の `output_locale` を使う
- 英語版の第 1 段（PJR-C0HH）の子項目。PJR-W0V1・PJR-91DS・PJR-ZPRW と同じ進め方とする

## 3. 完了条件

- `cli:src/catalog/` と `cli:src/register/` の、利用者に見える日本語の固定の文（生成する文書の見出し・表の列・説明、画面の表示とエラー）を、土台の項目（PJR-W0V1）で作った表へ移し、英語の表を作る。
- agent への指示の文（`cli:src/catalog/plan-prompt.ts` など、agent に渡す prompt や plan の本文）は範囲の外とし、日本語のまま残す（PJR-BRCG の決定）。どれを外したかを対応結果に書く。
- 登録簿の個票と一覧の雛形の言語は、この項目では変えない（文書の型の英語版は PJR-CYHR の範囲）。画面の表示とエラー、`register build` が作る一覧の見出しと列は英語にする。読み戻しに使う見出しや列は、どちらの言語でも読める。
- 英語の設定で `catalog build`・`register build` などを流し、作った文書と画面の表示に日本語の固定の文が残らない（登録簿や成果物のデータの日本語は残ってよい）。
- 移し終えたフォルダを、日本語の固定の文の検査の対象に入れる。
- 日本語での出力は、変える前と 1 文字も変わらない。既定の言語は日本語のままとし、言語を設定していない利用者の動きを変えない。
- 英語は、用語集の `englishName` とすでにある英語の文書（`cli:docs/en`）の訳語にそろえる。ID・設定のキー・コマンド名・機械が読む目印は訳さない。
- 生成した文書を CLI が読み戻す所（見出しや表の列の名前で探す所）は、どちらの言語でも読める。片方の言語で作った文書を、もう片方の設定で読んでも壊れない。
- 作業の対象は統合ブランチ `feature/v0.20.0-i18n` とする。範囲の外のファイルの整理や、英語化に要らない書き換えはしない（`develop` の 0.19.x の直しとの衝突を避けるため）。
- 関係する説明の文書を直す。`CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」を書く。
- typecheck・lint・関係する単体テストを流す。全件のテストは親の検証で確かめるので、流せないことだけを理由に incomplete にしない。

## 4. 作業内容

| No  | 作業                                           | 担当 | 状態 | メモ                                                                |
| --- | ---------------------------------------------- | ---- | ---- | ------------------------------------------------------------------- |
| 1   | 変える前の日本語の出力を期待値として記録する   | DEV  | done | 変更前の実装で書き出した                                            |
| 2   | `catalog` の固定の文を日本語と英語の表へ移す   | DEV  | done | `cli:src/catalog/messages/`                                         |
| 3   | `register` の固定の文を日本語と英語の表へ移す  | DEV  | done | `cli:src/register/messages/`                                        |
| 4   | 一覧・派生ビュー・索引の英語の枠を足す         | DEV  | done | `cli:docs/en/specdojo/templates/` に 6 件。個票の雛形は変えていない |
| 5   | 個票の章と表をどちらの言語でも読めるようにする | DEV  | done | `--section` の章の名前も両方の言語で指定できる                      |
| 6   | 日本語の固定の文の検査の対象に入れる           | DEV  | done | `cli:tools/check-japanese-literals.mjs`                             |
| 7   | 関係する説明の文書を直す                       | DEV  | done | リファレンス 4 件                                                   |
| 8   | 型の検査・lint・関係する単体テストを流す       | DEV  | done | 全件のテストは親の検証で確かめる                                    |

## 5. 対応結果

設定の `output_locale` を `en` にすると、`catalog` と `register` が作る文書と、画面の表示・エラーを英語で書くようにした。既定は日本語のままで、設定していない利用者の出力は変わらない。

- 日本語の出力は、変更前の実装で書き出した期待値と比べ、変わらないことを単体テストで固定した。設定の読み込みで 1 プロセスに 1 回だけ出る警告の行は、テストの順番で出方が変わるため比較から除いた。
- 英語の出力は、固定の文に日本語が残らないことを単体テストで固定した（`cli:tests/src/catalog/catalog-locale.test.ts`、`cli:tests/src/register/register-locale.test.ts`）。
- 個票の章と「作業内容」の表は、設定に関わらず日本語と英語のどちらの名前でも読む。
- `cli:src/catalog/` と `cli:src/register/` を、日本語の固定の文の検査の対象に入れた。

### 5.1. 日本語のまま残したもの

- agent への指示: `cli:src/catalog/plan-prompt.ts` の全体と `catalog plan prompt` に載せる入力の注記、`cli:src/register/input.ts` の `registerInputSection`、`cli:src/register/deliverable-target.ts` の `overview`。
- 読み戻しに使う見出しと列の名前: `cli:src/register/ticket-headings.ts` と `cli:src/register/input.ts` の照合用の語。日本語と英語の両方を持ち、画面や文書には出さない。
- 登録簿の個票の雛形と、個票に差し込む「入力」の章の見出し。

### 5.2. 判断したこと

_ASSUMPTION_: 完了条件は雛形の言語を変えないことと、一覧の見出しを英語にすることの両方を求めている。個票の雛形は変えず、作り直すだけの一覧・派生ビュー・カタログの索引の枠だけを `output_locale` に従わせた。英語の枠がなかった 6 件（`dct-index`・`pjr-inbox`・`pm-risk-register`・`pm-issue-log`・`pm-change-request-log`・`pm-decision-log` の template）を `draft` で足した。PJR-CYHR で訳語を見直すときは、この 6 件も対象になる。

### 5.3. CHANGELOG に書く事項

- 区分: 追加
- 文案: 設定の `output_locale` を `en` にすると、成果物カタログと登録簿の文書（`build --only catalog`・`build --only register`）と、`catalog`・`register` の画面の表示とエラーも英語になります。`register update --section` の章の名前は、日本語と英語のどちらでも指定できます。設定していない場合の出力は変わりません（PJR-67T3）。

## 6. 関連ドキュメント

- [[prj-0001:pjr-c0hh-i18n-cli-messages|PJR-C0HH]]: 親の項目
- [[prj-0001:pjr-w0v1-i18n-message-catalog-dashboard|PJR-W0V1]]: 言語ごとの表の仕組み
- [[prj-0001:pjr-brcg-english-edition-approach|PJR-BRCG]]: agent への指示を日本語のまま残す決定
- [[prj-0001:pjr-cyhr-i18n-docs-and-kata|PJR-CYHR]]: 文書の型の英語版
- [[specdojo:specdojo-config-reference|SpecDojo設定リファレンス]]: `output_locale` の範囲
- [[specdojo:command-reference-deliverables|CLIコマンドリファレンス（成果物と計画）]]: `catalog` の言語
- [[specdojo:command-reference-register|CLIコマンドリファレンス（register）]]: `register` の言語
- [[specdojo:command-reference-setup|CLIコマンドリファレンス（導入と設定）]]: 登録簿の template の言語
