---
specdojo:
  id: prj-0001:pjr-g8nx-i18n-small-commands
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
  registered_at: "2026-12-21T23:24:13Z"
  due_on: "2026-12-26"
  completed_at: "2026-12-21T23:52:26Z"
  conclusion: coordinator・notice・review・job・init の表示を output_locale で英語でも作れるようにし、対象の 15 フォルダを検査の対象に入れた。
  derived_from:
    - PJR-C0HH
---

# PJR-G8NX 小さなコマンド群の表示を英語でも作れるようにする

## 1. 概要

coordinator・update・notice・routine・build・kata・review・job・doctor・init など小さなフォルダの固定の文を言語ごとの表へ分け、設定で英語を選べるようにする

## 2. 入力

- 言語の設定の名前は PJR-E83H で確認中。決まるまでは今の `output_locale` を使う
- 英語版の第 1 段（PJR-C0HH）の子項目。PJR-W0V1・PJR-91DS・PJR-ZPRW と同じ進め方とする

## 3. 完了条件

- 対象: `cli:src/` の `coordinator`・`update`・`notice`・`routine`・`build`・`kata`・`review`・`job`・`doctor`・`init`・`git`・`agent`・`watch`・`deliverable`・`project` の各フォルダ（`specdojo.ts` の直下の表示を含む）。利用者に見える日本語の固定の文（生成する文書の見出し・表の列・説明、画面の表示とエラー）を、土台の項目（PJR-W0V1）で作った表へ移し、英語の表を作る。
- agent への指示の文（plan・prompt の本文、reporter や executor へ渡す文）と、移行のお知らせの本文（notice の中身）は範囲の外とし、日本語のまま残す（PJR-BRCG の決定）。どれを外したかを対応結果に書く。
- `cli:src/init/init.ts` が成果物カタログの題名を日本語の形でだけ読む点（PJR-738D の申し送り）を、英語の形でも読むように直す。
- 英語の設定で、対象のフォルダのコマンドを代表して流し、画面の表示と作る文書に日本語の固定の文が残らないことをテストで固定する。日本語の出力は、変える前の実装で作った期待値と変わらないことをテストで確かめる。
- 移し終えたフォルダを、日本語の固定の文の検査の対象に入れる。範囲が 1 日の run に収まらないと分かったら、移し終えたフォルダだけを検査の対象に入れ、残りを対応結果の申し送りに書いて完了としてよい。
- typecheck・lint（ESLint は、新しく足したテストのファイルも含めて流す。型にしか使わない import は `import type` にする）・関係する単体テストを流す。全件のテストは親の検証で確かめるので、流せないことだけを理由に incomplete にしない。報告の validations では、全件のテストを `not_applicable` とし、理由に「親の検証が流す」と書く（`not_run` は runner が失敗と扱う）。

## 4. 作業内容

| No  | 作業                                                                           | 担当 | 状態 | メモ                                                                          |
| --- | ------------------------------------------------------------------------------ | ---- | ---- | ----------------------------------------------------------------------------- |
| 1   | 変える前の実装で、日本語の出力の期待値を作る                                   | DEV  | done | `cli:tests/fixtures/` の `coordinator-locale`・`notice-locale`・`init-locale` |
| 2   | `coordinator`・`notice`・`review`・`init` の固定の文を表へ移し、英語の表を作る | DEV  | done | 各フォルダの `messages/`                                                      |
| 3   | 計画の題・章・表の列を、どちらの言語でも読めるようにする                       | DEV  | done | `cli:src/coordinator/plan.ts`、`cli:src/register/ticket-headings.ts`          |
| 4   | `init` が成果物カタログの題名を英語の形でも読むようにする                      | DEV  | done | `cli:src/init/init.ts` の `catalogDomainName`                                 |
| 5   | 対象の 15 フォルダと `specdojo.ts` を日本語の固定の文の検査の対象に入れる      | DEV  | done | `cli:tools/check-japanese-literals.mjs`                                       |
| 6   | 設定とコマンドの説明を直す                                                     | DEV  | done | 設定リファレンス、コマンドリファレンス（オーケストレーター、導入と設定）      |

## 5. 対応結果

- 対象の 15 フォルダと `specdojo.ts` をすべて検査の対象に入れた。日本語の固定の文が残っていたのは `coordinator`・`notice`・`review`・`job`・`init` の 5 つで、ほかはもともと英語だけだった。
- 設定の `output_locale` を `en` にすると、`coordinator dashboard` の表、`coordinator plan draft` が起票する計画の題・表・入力、`notice apply` が起票する項目に CLI が付ける文、`init` が書くメンバー名簿と成果物カタログの索引の題名・説明、`exec run` が review の前の採点を実行しない理由の表示が英語になる。
- 計画の decision は、題・章・表の列をどちらの言語でも読む。英語で起票した計画を日本語の設定で承認するテストを付けた。承認の要約値は行の値だけから作るため、言語では変わらない。
- `init` は成果物カタログの題名を `成果物カタログ（<名前>）`・`Deliverables Catalog: <名前>`・`Deliverables Catalog (<名前>)` のどの形でも読む。
- `init` は、すでにある設定の `output_locale` に従う。以前は、設定に `en` があっても登録簿の派生ビューを日本語で書いていた。
- 日本語の出力は、変える前の実装で作った期待値と変わらないことをテストで確かめた。

### 5.1. 範囲の外として日本語のまま残した文

- `cli:src/review/grade.ts` の、review plan に載せる評価結果の要約。
- `cli:src/job/job.ts` の、Job の plan と review plan の説明・コマンドの節・名前。
- 移行のお知らせの本文（`cli:templates/notices/`）。英語の設定では、英語の枠の中に日本語の本文が入る。
- `init` の yes/no の質問で受ける `はい`・`いいえ`。入力として受けるだけで、出力しない。

### 5.2. 申し送り

- `init` が書く成果物カタログの索引の領域の表示名は、英語の設定でも日本語になる。`dct-*-template.yaml` が日本語版だけで、その題名から取るため。英語版の template を足し、`init` が言語に応じて読むようにすれば英語になる。
- 新しく `init` を流すときは設定がまだ無いため、文書は日本語になる。英語で始めるには、先に `output_locale` を書いた設定（`projects` は空）を置いて `config init --project` を流す。`init` に言語の指定を足すかは、設定の名前（PJR-E83H）が決まった後に判断する。
- 英語の設定では、日本語の review plan の「実行していない」の理由の部分だけが英語になる。画面と plan が同じ値を使うため。
- 英語で起票した計画は、この変更より前の版の CLI では計画と認識されない。別のリポジトリの project を管理する統括は、相手の CLI も上げてから `en` に切り替える。
- `cli:src/orchestrator`・`cli:src/devcontainer`・`cli:src/exec` などには日本語の固定の文が残る。この項目の対象ではない。

### 5.3. CHANGELOG に書く事項

- 区分: 追加
- 文案: 設定の `output_locale` を `en` にすると、`specdojo coordinator dashboard` の表、`coordinator plan draft` が起票する計画、`notice apply` が起票する項目に CLI が付ける文、`config init` が書く名簿とカタログの索引の題名・説明も英語で書きます。計画はどちらの言語で起票したものも読めます。設定していない場合の出力は変わりません（PJR-G8NX）。

## 6. 関連ドキュメント

- [[prj-0001:pjr-c0hh-i18n-cli-messages|PJR-C0HH]]（epic）
- [[prj-0001:pjr-w0v1-i18n-message-catalog-dashboard|PJR-W0V1]]（文の表と言語の選び方の土台）
- [[prj-0001:pjr-e83h-output-locale-name|PJR-E83H]]（設定の名前の確認）
- [[prj-0001:pjr-brcg-english-edition-approach]]（agent への指示の文を範囲の外とする決定）
- [[specdojo:specdojo-config-reference|SpecDojo設定リファレンス]]（`output_locale` の説明）
- [[specdojo:command-reference-orchestrator|CLIコマンドリファレンス（オーケストレーター）]]（`coordinator` の説明）
