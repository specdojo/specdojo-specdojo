---
specdojo:
  id: prj-0001:xer-pjr-nm1q-20261226t072822z-da52ab7d
  type: exec-result
  task_id: PJR-NM1Q
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-NM1Q/20261226T072822Z-da52ab7d/plan.md
  started_at: "2026-12-26T07:28:33.882Z"
  completed_at: "2026-12-26T07:52:45.464Z"
  agent: opus-executor
  block_reason: "parent validation failed: cli:lint-ts"
---

# Edit Result

## 1. 実施内容

- `exec complete` に担当のロールとの照合を加えました。`--by` の主体が担当のロールを名簿で持たない場合は、`register close` と同じ文で警告し、記録は止めません。
- `execution: human` のタスクを agent または予約 actor の名前で完了にする場合は、`--msg` の理由が必須です。理由が無ければ記録せず、終了コード 1 で止まります。
- 意図した記録では `--allow-owner-mismatch` を付けると、警告を出さず、event に残します。
- テスト、日英の文書、完了の受け入れ基準（BAC-09）、個票を更新しました。
- 親 runner の検証では `npm run lint:ts` が失敗しました。`tests/src/exec/run/spawn-complete.test.ts` の `import()` 型注釈によるエラーが 1 件と、警告が 56 件です。`typecheck`、`test:unit`、`test:integration`、`test:docs`、`validate:schema` は成功しています。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-operation-guide.md`: `exec complete` の担当照合と理由の必須化に合わせて、英語版の運用ガイドを更新しました。
- `cli:docs/en/specdojo/references/command-reference-exec.md`: `exec complete` の変更に合わせて、英語版の exec コマンドリファレンスを更新しました。
- `cli:docs/en/specdojo/standards/exec-human-finalize-standard.md`: `exec complete` の変更に合わせて、人の確定に関する英語版の標準を更新しました。
- `cli:docs/ja/product/010-business-specs/020-data-model/stsd-task-execution.md`: `exec complete` の変更に合わせて、タスク実行の状態に関する設計書を更新しました。
- `cli:docs/ja/product/050-business-acceptance-criteria/bac-task-completion.md`: 決定（案 B）に合わせて、BAC-09 に C-09〜C-11 を追加し、確認状況を「確認済み」にしました。
- `cli:docs/ja/specdojo/guides/exec-operation-guide.md`: `exec complete` の担当照合と理由の必須化に合わせて、日本語版の運用ガイドを更新しました。
- `cli:docs/ja/specdojo/references/command-reference-exec.md`: `exec complete` の変更に合わせて、日本語版の exec コマンドリファレンスを更新しました。
- `cli:docs/ja/specdojo/standards/exec-human-finalize-standard.md`: `exec complete` の変更に合わせて、人の確定に関する日本語版の標準を更新しました。
- `cli:src/exec/commands.ts`: `exec complete` に担当のロールとの照合を加える実装の一部として変更しました。
- `cli:src/exec/core.ts`: `exec complete` に担当のロールとの照合を加える実装の一部として変更しました。
- `cli:src/exec/run/mode-shared.ts`: `exec complete` の担当照合の追加に伴い、exec run の共通処理を変更しました。
- `cli:src/register/owner-mismatch.ts`: `exec complete` でも `register close` と同じ文で警告する対応に伴い、担当不一致の処理を変更しました。
- `cli:tests/src/shared/command-shape.snapshot.json`: 追加したオプション 2 件を反映して、コマンド構成のスナップショットを更新しました。
- `cli:src/exec/completion-owner.ts`: 完了時の担当照合のためのソースファイルを新規に追加しました。
- `cli:tests/src/exec/completion-owner.test.ts`: 警告、停止、理由の記録、変わらない動きを場合分けで確かめるテストを新規に追加しました（19 件成功）。
- `cli:tests/src/exec/run/spawn-complete.test.ts`: runner の自動の記録に内部用の印が付くことを確かめるテストを新規に追加しました。テストは成功していますが、`lint:ts` のエラーが 1 件あります。

## 3. 申し送り

- `npm run lint:ts`（`cli`）の失敗が残っています。`tests/src/exec/run/spawn-complete.test.ts` の 7 行目にある `import()` 型注釈が `@typescript-eslint/consistent-type-imports` に違反しているため、型の import に直して再検証する必要があります。
- CHANGELOG に書く事項（追加）: `exec complete` は、`--by` の主体が担当のロールを名簿で持たないとき、警告を出します。記録は止めません。意図した記録では `--allow-owner-mismatch` を付けると、警告を出さず、event に残します（PJR-NM1Q）。
- CHANGELOG に書く事項（変更）: `execution: human` のタスクを agent または予約 actor の名前で `exec complete` するときは、`--msg` の理由が必須になりました。理由が無ければ記録せずに終了コード 1 で止まります（PJR-NM1Q）。
- 確認してほしい判断: BAC-09 は決定（案 B）に合わせて C-09〜C-11 を足し、確認状況を「確認済み」にした。人が行うタスクの着手（`exec claim`）は決定の範囲に無いため照合していない。
- 保護された設定の変更は不要。
- worktree の `tmp/nm1q-docs.py` は未使用の作業用ファイルで、削除に承認が要るため残した。commit の対象外。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に `validate:history-links` script が無い）

## 4. 進め方

indie の決定（案 B）を前提に、`exec complete` へ担当のロールとの照合を追加しました。担当と合わない完了は警告にとどめ、人のタスクを agent または予約 actor の名前で完了にする場合だけ理由を必須にしました。
