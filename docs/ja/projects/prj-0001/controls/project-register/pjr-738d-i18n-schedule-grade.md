---
specdojo:
  id: prj-0001:pjr-738d-i18n-schedule-grade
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
  registered_at: "2026-12-21T22:50:42Z"
  due_on: "2026-12-26"
  completed_at: "2026-12-21T23:23:55Z"
  conclusion: Schedule と採点が作る文書と画面の表示を、設定の output_locale で英語でも作れるようにした。
  derived_from:
    - PJR-C0HH
---

# PJR-738D Schedule と採点の表示を英語でも作れるようにする

## 1. 概要

schedule と grade が作る文書と画面の固定の文を言語ごとの表へ分け、設定で英語を選べるようにする

## 2. 入力

- 言語の設定の名前は PJR-E83H で確認中。決まるまでは今の `output_locale` を使う
- 英語版の第 1 段（PJR-C0HH）の子項目。PJR-W0V1・PJR-91DS・PJR-ZPRW と同じ進め方とする

## 3. 完了条件

- `cli:src/schedule/` と `cli:src/grade/` の、利用者に見える日本語の固定の文（生成する文書の見出し・表の列・説明、画面の表示とエラー）を、土台の項目（PJR-W0V1）で作った表へ移し、英語の表を作る。
- agent への指示の文（採点者や executor に渡す prompt・plan の本文、strategy の既定の指示文など）は範囲の外とし、日本語のまま残す（PJR-BRCG の決定）。どれを外したかを対応結果に書く。
- 採点の記録（`grade/results` などの YAML）の項目名と値の形は変えない。記録の中の、人が読む説明の文だけを対象にする。
- 英語の設定で `schedule build`・`grade` の表示や文書を作るコマンドを流し、作った文書と画面の表示に日本語の固定の文が残らない（成果物や採点のデータの日本語は残ってよい）。
- 移し終えたフォルダを、日本語の固定の文の検査の対象に入れる。
- 日本語での出力は、変える前と 1 文字も変わらない。既定の言語は日本語のままとし、言語を設定していない利用者の動きを変えない。
- 英語は、用語集の `englishName` とすでにある英語の文書（`cli:docs/en`）の訳語にそろえる。ID・設定のキー・コマンド名・機械が読む目印は訳さない。
- 生成した文書を CLI が読み戻す所（見出しや表の列の名前で探す所）は、どちらの言語でも読める。片方の言語で作った文書を、もう片方の設定で読んでも壊れない。
- 作業の対象は統合ブランチ `feature/v0.20.0-i18n` とする。範囲の外のファイルの整理や、英語化に要らない書き換えはしない（`develop` の 0.19.x の直しとの衝突を避けるため）。
- 関係する説明の文書を直す。`CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」を書く。
- typecheck・lint・関係する単体テストを流す。全件のテストは親の検証で確かめるので、流せないことだけを理由に incomplete にしない。報告の validations では、全件のテストを `not_applicable` とし、理由に「親の検証が流す」と書く（`not_run` は runner が失敗と扱う）。

## 4. 作業内容

| No  | 作業                                                              | 担当 | 状態 | メモ                                                                                                                              |
| --- | ----------------------------------------------------------------- | ---- | ---- | --------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 変える前の実装で、日本語の出力の期待値を作る                      | DEV  | done | `cli:tests/fixtures/schedule-locale/ja-*.snap`、`cli:tests/fixtures/grade-locale/ja-*.snap`                                       |
| 2   | `cli:src/schedule/` の固定の文を表へ移し、英語の表を作る          | DEV  | done | `cli:src/schedule/messages/`                                                                                                      |
| 3   | `cli:src/grade/` の固定の文を表へ移し、英語の表を作る             | DEV  | done | `cli:src/grade/messages/`                                                                                                         |
| 4   | 設定の `output_locale` を各コマンドの入口で読み、文を作る所へ渡す | DEV  | done | `cli:src/schedule/schedule.ts`・`cli:src/schedule/strategy-generate.ts`・`cli:src/grade/run.ts`・`cli:src/grade/command-apply.ts` |
| 5   | 生成した文書と採点の記録を、どちらの言語でも読み戻せるようにする  | DEV  | done | カタログの題名、大きさの指標の指摘、完了済みの task の名前                                                                        |
| 6   | 2 つのフォルダを日本語の固定の文の検査の対象に入れる              | DEV  | done | `cli:tools/check-japanese-literals.mjs`                                                                                           |
| 7   | 英語の出力と読み戻しのテストを足す                                | DEV  | done | `cli:tests/src/schedule/schedule-locale.test.ts`・`cli:tests/src/grade/grade-locale.test.ts`                                      |
| 8   | 設定とコマンドの説明を直す                                        | DEV  | done | 設定リファレンス、コマンドリファレンス（成果物と計画、grade）                                                                     |
| 9   | 親の検証で見つかった ESLint の誤り 1 件を直す                     | DEV  | done | `cli:tests/src/schedule/schedule-locale.test.ts`                                                                                  |

## 5. 対応結果

- 設定の `output_locale` を `en` にすると、`schedule strategy generate` が作る strategy の題名・段や節目の名前・注記と画面のエラー・警告、`build --only schedule` が作る track の題名と完了済みの task の名前が英語になる。
- 同じ設定で、`grade run`・`grade apply` が記録に付ける機械の検査と大きさの指標の指摘の文、`grade run --kata` の結果の一覧が英語になる。採点の記録の項目名と値の形は変えていない。
- 日本語の出力は、変える前の実装で作った期待値（schedule 8 件、grade 4 件）と 1 文字も変わらないことをテストで確かめた。
- 読み戻し: 成果物カタログの題名は日本語と英語のどちらの形でも読む。大きさの指標の指摘は、どちらの言語の記録でも前回の結果として読む。strategy の既定の題名と注記は、どちらの言語で作ったものも、作り直すと今の設定の言語になる。手で書いた題名と注記は残す。
- 再開後の直し: 親の検証の `cli:lint-ts` が、型にしか使わない `collectApproachFacts` の読み込みで失敗したため、`import type` に直した。新しく足したファイルを含めて ESLint を流し、エラーが 0 件になったことを確かめた。

### 5.1. 範囲の外とし、日本語のまま残したもの

agent への指示の文（PJR-BRCG）:

- strategy の段の `description`（標準の段の組、型の手直しの段、成果物をまたぐ重複の整理の段）。`cli:src/schedule/strategy-profiles.ts`・`cli:src/schedule/strategy-generate-document.ts`。
- 採点者と reporter に渡す plan の本文（大きさの指標・完了条件・対象文書の埋め込みの説明を含む）。`cli:src/grade/plan.ts`。
- 指摘を日本語へ翻訳する plan の本文。`cli:src/grade/command-apply.ts`。

読み取りだけに使い、画面にも文書にも出さないもの:

- カタログの題名、文書の見出し、agent の出力の句読点・囲みの記号を読む形と、旧い kata の記録を見分ける文。

### 5.2. 申し送り

- 言語の設定の名前は、PJR-E83H の確認が終わるまで `output_locale` のままとした。
- 2 つのフォルダの外では `cli:src/exec/schedule/schedule.ts` だけを変えた。track が手で直されたかの判定で、完了済みの task の名前の言語の違いを手直しとみなさないため。
- 英語の設定では、CLI が付ける指摘に訳文がないため、記録の `message_ja` にも英語の文が入る。訳文がないときに `message` を写す今までの動きのままで、項目の形は変わらない。
- 採点者への plan は日本語の指示のままのため、英語の設定でも採点者が書く指摘の言語は変わらない。
- `cli:src/init/init.ts` は成果物カタログの題名を日本語の形でだけ読む。範囲の外のため変えていない。

### 5.3. CHANGELOG に書く事項

- 区分: 追加
- 文案: 設定の `output_locale` を `en` にすると、`specdojo schedule strategy generate` と `specdojo build --only schedule` が作る題名・段や節目の名前・注記と画面のエラー・警告、`specdojo grade run`・`grade apply` が付ける機械の検査と大きさの指標の指摘の文を英語で書きます。agent への指示（段の `description`、採点の plan）は日本語のままです。設定していない場合の出力は変わりません（PJR-738D）。

## 6. 関連ドキュメント

- [[prj-0001:pjr-c0hh-i18n-cli-messages|PJR-C0HH]]（epic）
- [[prj-0001:pjr-w0v1-i18n-message-catalog-dashboard|PJR-W0V1]]（文の表と言語の選び方の土台）
- [[prj-0001:pjr-brcg-english-edition-approach|PJR-BRCG]]（agent への指示を日本語のまま残す決定）
- [[prj-0001:pjr-e83h-output-locale-name|PJR-E83H]]（言語の設定の名前の確認）
- [[specdojo:specdojo-config-reference|SpecDojo設定リファレンス]]（`output_locale` の説明）
- [[specdojo:command-reference-deliverables|CLIコマンドリファレンス（成果物と計画）]]（`schedule` の説明）
- [[specdojo:command-reference-grade|CLIコマンドリファレンス（grade）]]（`grade` の説明）
