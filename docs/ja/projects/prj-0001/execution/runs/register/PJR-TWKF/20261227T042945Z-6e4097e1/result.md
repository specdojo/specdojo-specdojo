---
specdojo:
  id: prj-0001:xer-pjr-twkf-20261227t042945z-6e4097e1
  type: exec-result
  task_id: PJR-TWKF
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-TWKF/20261227T042945Z-6e4097e1/plan.md
  started_at: "2026-12-27T04:29:55.587Z"
  completed_at: "2026-12-27T04:40:23.227Z"
  agent: opus-executor
  block_reason: "parent validation failed: cli:lint-ts"
---

# Edit Result

## 1. 実施内容

- `register log` の個票と event の読み取りを、`&lt;commit&gt;:&lt;path&gt;` の指定から blob の ID に変え、ref の間で同じ blob を 1 回だけ読むようにした。
- 読む数が期間内の項目数に比例し、重複が無いことを確かめる統合テストを `cli:tests/src/register/log-volume.integration.test.ts` に置いた。
- 親の検証では `lint:ts` (cli) が失敗した（エラー 1 件、警告 57 件）。エラーは `cli:tests/src/register/log-volume.integration.test.ts` の 13 行 46 列で、`import()` による型注釈を禁じる規則 `@typescript-eslint/consistent-type-imports` の違反である。
- 親の検証の `typecheck`、`test:unit`、`test:integration`（いずれも cli、テストは変更に関連するものに限定）と `validate:schema` は合格した。
- 実リポジトリでの実行時間は未計測。

## 2. 変更ファイル

- `cli:src/register/log.ts`: `register log` の個票と event を blob の ID で読むようにする変更の対象。ref の間で同じ blob は 1 回だけ読む。
- `cli:src/register/ref-snapshot.ts`: 読み取りを `&lt;commit&gt;:&lt;path&gt;` の指定から blob の ID に変える変更の対象。
- `cli:tests/src/register/log-volume.integration.test.ts`: 追加した統合テスト。読む数が期間内の項目数に比例し、重複が無いことを固定する。親の `lint:ts` はこのファイルの型注釈 1 件をエラーにしている。

## 3. 申し送り

- `cli:tests/src/register/log-volume.integration.test.ts` の 13 行 46 列にある `import()` 型注釈を直し、`npm run lint:ts` (cli) を流し直す必要がある。executor が確かめた型検査と整形の結果には、この lint の検査は含まれていない。
- 実リポジトリで `register log --since` の 7 日分の時間（目安は 5 秒以内）を、オーケストレーターが確かめる。直す前後で `--json` の出力が同じことも見る。
- 遅さの原因（`&lt;commit&gt;:&lt;path&gt;` の指定で、Git が 1 件ごとに登録簿の tree をたどる）は、コードと計測値からの推定である。一時のリポジトリで時間を比べるスクリプトの実行は許可されず、確かめていない。目安を超えるときは、`git cat-file` 以外の 3〜7 秒の部分（commit の全履歴の読み取りなど）を調べる。
- `cli:tests/src/register/tmp-perf.integration.test.ts` は消してよい。確かめる内容は `log-volume.integration.test.ts` に移した。executor の環境では移動が許可されなかったため、オーケストレーターが消す。
- 計測用に作って実行できなかった `tmp/twkf-measure.mjs` が task worktree に残っている。`tmp/` は commit の対象外で、消してよい。
- CHANGELOG に書く事項は 1 回目から変わらない（個票の対応結果の小節を参照）。移行の注意は無い。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に validate:history-links の script が無い）

## 4. 進め方

登録簿の読み取りで、ref をまたいで同じ内容を重ねて読まないように blob の ID を使い、読む数と重複の有無を統合テストで固定した。
