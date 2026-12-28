---
specdojo:
  id: prj-0001:xer-pjr-2fqz-20261228t041639z-8e85ed9f
  type: exec-result
  task_id: PJR-2FQZ
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-2FQZ/20261228T041639Z-8e85ed9f/plan.md
  started_at: "2026-12-28T04:16:52.168Z"
  completed_at: "2026-12-28T05:14:42.019Z"
  agent: sol-executor
  block_reason: "parent validation failed: cli:lint-ts, cli:test-integration, cli:test-unit"
---

# Edit Result

## 1. 実施内容

- `exec queue` に、列ごとの agent・統合先の既定値、列の並列実行、実行中の `append` と `remove`、列の失敗方針（`--on-lane-failure`）を足した。列や並列数の指定が無い既存の予約ファイルは、これまでどおり一列で順に流れる。
- 再開後の実行では完了条件と照合し、不足していた 3 点を直した。受け付けない段には既定値を渡さない、統合先の既定値を持つ register の段には `--worktree` を補う、空いた列へ足した段はすぐ始める、の 3 点である。あわせてテスト 2 件、日英のコマンドリファレンス、個票を更新した。
- 親 runner の検証では `npm run lint:ts`（エラー 1 件、警告 62 件）、`npm run test:integration`、`npm run test:unit` が失敗した。いずれも cli リポジトリの検査で、executor が完了と報告した後の結果である。
- 親 runner の検証のうち、cli の `npm run typecheck`、`npm run validate:schema`、`npm run test:docs`、`npm run lint:mermaid`、`npm run lint:d2`、project と cli の変更分の Markdown と frontmatter の検査は成功した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference-exec.md`: 英語版の `exec` コマンドリファレンスを、`exec queue` の拡張と今回直した動作に合わせて更新した。
- `cli:docs/ja/product/010-business-specs/040-user-interface-model/clis-exec-commands.md`: `exec` コマンドの仕様の文書を更新した。変更箇所の詳細は evidence に記載がない。
- `cli:docs/ja/specdojo/references/command-reference-exec.md`: 日本語版の `exec` コマンドリファレンスを、`exec queue` の拡張と今回直した動作に合わせて更新した。
- `cli:src/exec/queue-command.ts`: `exec queue` のコマンドを拡張した。`--lane`、`--parallel`、`--on-lane-failure` と、`append`、`remove` を足した対応の一部である。
- `cli:src/exec/queue.ts`: 列ごとの既定値、並列実行、実行中の追加と削除に対応した。再開後に、受け付けない段へ既定値を渡さないこと、統合先の既定値を持つ register の段に `--worktree` を補うこと、空いた列へ足した段をすぐ始めることの 3 点を直した。
- `cli:src/exec/run/register-resume.ts`: `exec run --register --resume` で記録と違う `--integration-branch` を指定した場合に、登録簿の取り込みや worktree の同期より前に、両方の名前を示して拒否するようにした。
- `cli:tests/src/exec/register-resume-from-integration-repos.integration.test.ts`: 再開に関する結合テストを更新した。変更した検証内容の詳細は evidence に記載がない。
- `cli:tests/src/exec/queue-command.integration.test.ts`: `exec queue` コマンドの結合テストを新規に追加した。
- `cli:tests/src/exec/queue-lanes.test.ts`: 列の実行を対象とするテストを新規に追加した。再開後に直した 3 点を確かめる 2 件を含む。

## 3. 申し送り

- 親 runner の `npm run lint:ts`、`npm run test:integration`、`npm run test:unit` の失敗は未解消である。evidence の要約は途中で省略されており、失敗の原因と今回の変更との関係は分からない。run ディレクトリの `parent-validation-attempt-1-cli_lint-ts.log`、`parent-validation-attempt-1-cli_test-integration.log`、`parent-validation-attempt-1-cli_test-unit.log` で確認する必要がある。
- executor は、再開後に直した 3 点の確認を親の `npm run test:unit` に委ねていた。この検査は失敗したため、3 点の動作は確認できたと扱えない。
- 実 agent を使う `exec queue` の通しの確認は未実施で、人の対応が要る。
- CHANGELOG に書く事項は個票の「CHANGELOG に書く事項」に記載した（Added: `exec queue` の列ごとの既定値・並列実行・実行中の追加削除・失敗方針。Fixed: 再開時に記録と異なる統合先を早期に拒否）。`CHANGELOG.md` は変更していない。
- 使い捨てリポジトリでの確認（18 項目）は、再開後に `cli:src/exec/queue.ts` の 3 点を直すより前の結果である。直した後は `node` の直接実行に承認が要り、再確認していない。3 点は `cli:tests/src/exec/queue-lanes.test.ts` に足した 2 件を親の `npm run test:unit` で確かめる。
- 名前の決定: 新しいコマンドは作らず、既存の `exec queue` に `--lane`・`--parallel`・`--on-lane-failure` と `append` / `remove` を足した。段の許可リストと、既存の run slot・provider の上限をそのまま使うため。
- worktree の `tmp/p.py`（空の作業用ファイル）は、削除に承認が要るため残っている。commit の対象外である。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に `validate:history-links` script が無い（Missing script））
- 人の確認が必要: `specdojo exec queue add / run / append / remove in a disposable repository with real agents`（実 agent を使う CLI の通しの確認。sandbox では実 agent を起動できず、`node` の直接実行にも承認が要る。列を 2 本並べた予約で、並列実行、実行中の追加、停止後の再開を確かめる）

## 4. 進め方

新しいコマンドや別の runner は作らず、既存の `exec queue` を拡張した。段の許可リストと、既存の run slot・provider の上限をそのまま使い、制御を二重に持たないためである。再開後は前の担当の変更を作り直さず、完了条件と照合して不足分だけを直した。
