---
specdojo:
  id: prj-0001:xer-pjr-n2q8-20261230t082545z-00eab9c2
  type: exec-result
  task_id: PJR-N2Q8
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-N2Q8/20261230T082545Z-00eab9c2/plan.md
  started_at: "2026-12-30T08:25:58.270Z"
  completed_at: "2026-12-30T08:51:04.406Z"
  agent: opus-executor
  block_reason: "parent validation failed: cli:lint-ts, cli:test-integration, cli:typecheck"
---

# Edit Result

## 1. 実施内容

- `exec records prune` を追加し、閉じてから指定した日数がたった実行記録を人が呼んだときだけ作業ツリーと Git の追跡から外せるようにした。`--dry-run` で対象と残す理由を先に見られる。
- 採点の書き手の根拠になる最新記録、型の改善に使う最新結果、再開できる実行は残し、閉じた時刻や残す条件を確かめられないものや未コミットの変更があるものは理由を示して残す扱いにした。
- 日本語と英語のガイドとコマンドリファレンス、コマンド登録と既存の関連処理、コマンド形のスナップショット、統合テストを更新した。executor ではビルドとヘルプ表示を確認した。
- 親の検証では `lint:ts`、`typecheck`、`test:integration` が失敗した。新規統合テストの 450 行目付近の `id` の扱いが型と期待値の両方で問題になっているため、修正が要る。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/plan-result-lifecycle-guide.md`: 英語の plan/result ライフサイクルガイドで `exec records prune` の対象と残す扱いを説明する部分を追加・更新した。
- `cli:docs/en/specdojo/references/command-reference-exec.md`: 英語の exec コマンドリファレンスに `exec records prune` の書式と `--older-than`、`--project`、`--dry-run` を追加した。
- `cli:docs/en/specdojo/references/command-reference.md`: 英語のコマンドリファレンス全体の索引に `exec records prune` の項目を追加した。
- `cli:docs/ja/product/010-business-specs/040-user-interface-model/clis-exec-commands.md`: 日本語の利用者向け exec コマンド仕様に `exec records prune` を追加した。
- `cli:docs/ja/specdojo/guides/plan-result-lifecycle-guide.md`: 日本語の plan/result ライフサイクルガイドで `exec records prune` の対象と残す扱いを説明する部分を追加・更新した。
- `cli:docs/ja/specdojo/references/command-reference-exec.md`: 日本語の exec コマンドリファレンスに `exec records prune` の書式と `--older-than`、`--project`、`--dry-run` を追加した。
- `cli:docs/ja/specdojo/references/command-reference.md`: 日本語のコマンドリファレンス全体の索引に `exec records prune` の項目を追加した。
- `cli:src/exec/commands.ts`: `exec records prune` を exec コマンドとして登録し、ヘルプに表示される選択肢と接続した。
- `cli:src/exec/plans-condense-findings.ts`: 今回の変更に合わせて、記録の扱いに関わる既存の処理を調整した。
- `cli:src/exec/run-log-expiry.ts`: 対象判定で使う閉じた時刻からの経過の数え方を扱う既存ファイルを変更した。
- `cli:src/grade/editor.ts`: 採点の書き手の根拠として残す記録の扱いに合わせて、採点側の既存処理を調整した。
- `cli:tests/src/shared/command-shape.snapshot.json`: 新規コマンドの登録を反映して、コマンドの形のスナップショットを更新した。
- `cli:src/exec/records-prune.ts`: 新規ファイルとして `exec records prune` の本体を作り、指定した日数以上たった閉じた実行記録を作業ツリーと Git の追跡から外す処理、`--dry-run` での対象と残す理由の表示、残す条件の判定を実装した。
- `cli:tests/src/exec/records-prune.integration.test.ts`: 新規ファイルとして統合テストを追加し、記録を外した後の採点の書き手、記録の検査、ダッシュボード、再開、監視の扱いなどを検証するケースを書いた。

## 3. 申し送り

- 親の検証 `lint:ts`（cli）が失敗した。集計は 1 件の error と 67 件の warning で、要因の特定には親の検証の出力の確認が要る。
- 親の検証 `typecheck`（cli）が失敗した。`tests/src/exec/records-prune.integration.test.ts` の 450 行目で `id` プロパティが `WatchStalledLine` 型に存在しないというエラーが出た。
- 親の検証 `test:integration`（cli）が失敗した。193 ファイル中 1 ファイル、1825 件中 1 件のテストが失敗し、同ファイルの 450 行目で現在の実行の `id` の一覧が `[undefined]` になって `["PJR-BBBB"]` と一致しなかった。
- 上記の失敗を直した後、採点の書き手が変わらないことと記録の検査、ダッシュボード、再開、監視がエラーにならないことを含む統合テストの結果を、修正後の親の検証で改めて確認すること。
- 新しいテスト `tests/src/exec/records-prune.integration.test.ts` は executor では流していない。採点の書き手が変わらないこと、記録の検査・ダッシュボード・再開・監視がエラーにならないことは、このテストを含む親の検証の結果で判断する。
- prj-0001 への `exec records prune --older-than &lt;days&gt; --dry-run` は、`node` の直接実行に許可が要るため流していない。PJR-KFGX で適用する前に流し、対象を示して承認を得る。
- 「今ある文書」に登録簿の個票と実行の記録は数えない。どの run も個票を書くため、数えるとほとんどの項目が残る。どちらも採点しない。この扱いはガイドと個票に書いた。
- CHANGELOG は変えていない。区分 Added と日英の文案を、個票の「CHANGELOG に書く事項」に書いた。
- project に `npm run validate:history-links` はなく、`npx specdojo-docs-lint history-links` は許可が要るため流していない。個票に Markdown リンクがないことは検索で確かめた。
- 作業用の `tmp/hist.mjs` と `tmp/edit.mjs` は、削除に許可が要るため残っている。Git の変更には出ていない。
- 人の確認が必要: `specdojo exec records prune --project prj-0001 --older-than &lt;days&gt; --dry-run`（`node` の直接実行に許可が要るため流していない）
- 人の確認が必要: `npx specdojo-docs-lint history-links --allow-empty`（実行に許可が要るため流していない。個票に Markdown リンクがないことは検索で確かめた）

## 4. 進め方

`exec records prune` の本体を新規ファイルに作り、既存の exec コマンド登録へ接続した。対象は閉じた時刻から `--older-than` で指定した日数がたった記録とし、残す条件と理由の表示を扱う。日本語と英語のガイド・リファレンス、関連する既存の処理、コマンド形のスナップショット、統合テストを更新し、executor ではビルドとヘルプ表示を確認した。新規テストの実行は executor では行わず、親の検証で結果を確かめる前提とした。
