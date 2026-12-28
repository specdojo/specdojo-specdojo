---
specdojo:
  id: prj-0001:xer-pjr-qtpk-20261228t060230z-95879134
  type: exec-result
  task_id: PJR-QTPK
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-QTPK/20261228T060230Z-95879134/plan.md
  started_at: "2026-12-28T06:04:52.497Z"
  completed_at: "2026-12-28T07:15:35.942Z"
  agent: opus-executor
  block_reason: "executor rate limit reached; rate limit fallback: opus-executor -> fable-executor at 2026-12-28T07:14:37.281Z"
---

# Edit Result

## 1. 実施内容

- `kata confirm` は `kata_locale` の置き場の型も確定できるようにした。日本語の正本が無い文書に限ってその置き場を探し、確定の記録は型のファイルより先に書く。`kata` の各コマンドの誤りは標準エラーに出すようにした。
- `register update --batch` で、引用符の無いキー `no`（`work_rows` の行番号）が拒否される問題を直した。
- `wait-checks` と `guarded-push --wait-checks` の時間切れの扱いと終了コード（検査の失敗は 7、検査を取得できないときは 8）を直した。待機の時間は `30m` のような書き方も受け付け、`--wait-checks` の無い `--checks-*` は拒否する。
- `register` の `--read-only` のヘルプに、併用できない指定を書いた。
- 親の検証では `cli` の `npm run lint:ts` と `npm run test:unit` が失敗している。executor の報告は完了だが、この 2 件は未解消である。型検査、統合テスト、文書テスト、schema 検証など、適用されたほかの親の検証は成功した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference-orchestrator.md`: オーケストレーター向けの英語のコマンドリファレンスを、今回の修正に合わせて更新した。
- `cli:docs/en/specdojo/references/command-reference-register.md`: 登録簿の英語のコマンドリファレンスを、今回の修正に合わせて更新した。
- `cli:docs/en/specdojo/references/command-reference-setup.md`: セットアップの英語のコマンドリファレンスを、今回の修正に合わせて更新した。
- `cli:docs/ja/product/020-external-interface-specs/ifx-cmd-github-cli.yaml`: GitHub CLI のコマンド連携仕様を、今回の修正に合わせて更新した。schema の検証は通っている。
- `cli:docs/ja/specdojo/references/command-reference-orchestrator.md`: オーケストレーター向けの日本語のコマンドリファレンスを、今回の修正に合わせて更新した。
- `cli:docs/ja/specdojo/references/command-reference-register.md`: 登録簿の日本語のコマンドリファレンスを、今回の修正に合わせて更新した。
- `cli:docs/ja/specdojo/references/command-reference-setup.md`: セットアップの日本語のコマンドリファレンスを、今回の修正に合わせて更新した。
- `cli:src/commands/guarded-push.ts`: `guarded-push` の検査待ちの不具合（時間切れ、終了コード、時間の指定）の修正に伴う変更。
- `cli:src/git/github-checks.ts`: 検査待ちの処理を直した。`gh` の 1 回の時間切れでは待機全体を終えず、検査の失敗と取得できない場合を終了コードで分ける。
- `cli:src/git/guarded-push.ts`: 検査待ちの不具合の修正に伴う変更。送信の失敗と検査の失敗を区別できるようにする対応。
- `cli:src/kata/command.ts`: `kata` の各コマンドの誤りを、標準出力ではなく標準エラーに出すようにした。
- `cli:src/kata/confirm.ts`: 日本語の正本が無い文書は `kata_locale` の置き場からも探すようにし、確定の記録を型のファイルより先に書くようにした。
- `cli:src/register/batch.ts`: 読み込みで真偽値になった引用符なしのキー `no` を、行番号のキーへ戻すようにした。
- `cli:src/register/create-commands.ts`: `register` の `--read-only` のヘルプに、併用できない指定を書く対応の変更。
- `cli:src/register/update-command.ts`: `register update` の不具合修正（`--batch` と `--read-only` のヘルプ）に伴う変更。
- `cli:tests/src/git/github-checks.test.ts`: 検査待ちの修正に対するテストを更新した。
- `cli:tests/src/git/guarded-push.integration.test.ts`: `guarded-push` の修正に対する統合テストを更新した。
- `cli:tests/src/git/guarded-push.test.ts`: `guarded-push` の修正に対するテストを更新した。
- `cli:tests/src/kata/confirm.integration.test.ts`: 同梱の型を `eject` して確定する再現テストを足した。親の `lint:ts` は、このファイルの 27 行目で `import()` による型注釈をエラーにしている。
- `cli:tests/src/register/batch.integration.test.ts`: 一括の更新の修正に対するテストを更新した。
- `cli:tests/src/register/read-only.test.ts`: `--read-only` の修正に対するテストを更新した。
- `cli:tests/src/shared/command-shape.snapshot.json`: コマンドの形のスナップショットを更新した。

## 3. 申し送り

- 未解消の親の検証（1）: `cli` の `npm run lint:ts` がエラー 1 件で失敗している。`tests/src/kata/confirm.integration.test.ts` の 27 行 40 列が `@typescript-eslint/consistent-type-imports`（`import()` による型注釈の禁止）に当たるので、直して再実行する。ほかの 62 件は警告である。
- 未解消の親の検証（2）: `cli` の `npm run test:unit` が全件実行で失敗している。出力には `tests/src/register/register-locale.test.ts` の 296 行のファイルスナップショット比較が出ており、executor が流したテストの指定にこのファイルは含まれていない。ログ `parent-validation-attempt-1-cli_test-unit.log` で失敗の内容を確かめて直し、再実行する。
- CHANGELOG に書く事項（追加）: `kata confirm` は `kata_locale` の置き場の型も確定できる。`wait-checks` と `guarded-push --wait-checks` は、検査の失敗を終了コード 7、検査を取得できないときを 8 で返し、時間を `&lt;duration&gt;` でも受け付ける。`--wait-checks` なしの `--checks-*` は拒否する。`--read-only` は `--approach`・`--target` のほか `--target-path`・`--target-rulebook`・`--source` とも併用できない（今の CHANGELOG の文は前の 2 つだけを挙げている）。
- CHANGELOG に書く事項（変更）: `kata` のコマンド（`list`・`show`・`status`・`eject`・`install`）が、誤りを標準出力ではなく標準エラーに出す。終了コードは変わらない。
- 次の作業: 公開の前に、オーケストレーターが実際の commit（検査の成功と失敗）で `wait-checks` を流し、終了コード 0 と 7 で終わることを確かめる。
- 適用外の検証: `npm run validate:history-links`（プロジェクトのリポジトリの package.json に `validate:history-links` の script が無い。個票には Markdown リンクを書いていない）
- 人の確認が必要: `specdojo wait-checks --project prj-0001 --repo cli --commit &lt;sha&gt;`（実際の GitHub の認証と通信が要る。検査が成功した commit で 0、失敗した commit で 7 になることを確かめる）

## 4. 進め方

個票の入力にある 0.23.0 の新しいコマンドの不具合を `cli` のソースコードで直し、テストを足して、日本語と英語のリファレンスと連携仕様を合わせた。
