---
specdojo:
  id: prj-0001:xer-pjr-j834-20261228t122758z-1bfa9a93
  type: exec-result
  task_id: PJR-J834
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-J834/20261228T122758Z-1bfa9a93/plan.md
  started_at: "2026-12-28T12:43:33.402Z"
  completed_at: "2026-12-28T13:19:36.861Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- 統合先との衝突が翻訳元の版（`source_hash`）の行だけのとき、runner が統合先を exec branch へ取り込み、合わさった原文から計算し直して親の検証をやり直してから統合するようにした。register と schedule の統合の段と、再開の前の取り込みの両方に入れ、テスト・ガイド・リファレンス（日本語と英語）・個票を更新した。新しいテストと型検査・lint は sandbox で実行できておらず、親の検証で確かめる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/en/specdojo/guides/exec-worktree-guide.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-exec.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-worktree-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-exec.md`: 変更
- `cli:src/docs/translation-staleness.ts`: 変更
- `cli:src/exec/repo-integration-sync.ts`: 変更
- `cli:src/exec/repo-integration.ts`: 変更
- `cli:src/exec/run/register-finalize.ts`: 変更
- `cli:src/exec/run/register-resume.ts`: 変更
- `cli:src/exec/run/schedule-integrate.ts`: 変更
- `cli:src/exec/run/schedule-task.ts`: 変更
- `cli:src/exec/run/integration-translation-sources.ts`: 追加
- `cli:src/exec/translation-source-conflict.ts`: 追加
- `cli:tests/src/exec/translation-source-conflict.integration.test.ts`: 追加

## 3. 申し送り

- CHANGELOG に書く事項（追加、0.23.0）: `exec run` と `exec resume` は、統合先との衝突が翻訳元の版（訳の `translated_from.source_hash` と `docs/&lt;locale&gt;/translated-from.yaml` の値）の行だけのとき、統合先を exec branch へ取り込み、合わさった原文から版を計算し直して、親の検証をやり直してから統合する。両側で訳が原文に合っていたときだけ計算し直す。解いたファイルは、統合の commit の本文と `integrate.log` に残る。
- CHANGELOG に書く事項（変更、0.23.0）: 統合の事前検査が衝突で止まるときの理由に、統合先を取り込む worktree と続け方を足した。
- 未実行の確認: 新しいテスト `cli:tests/src/exec/translation-source-conflict.integration.test.ts` と、変更したコードの型検査・lint は、executor の sandbox で一度も実行できていない（`node` の実行が拒否された）。親の検証（`cli:test-integration`・`cli:typecheck`・`cli:lint-ts` など）の結果が最初の実行になる。失敗した場合は `--resume-from executor` で直す。
- 残課題: 解いた後の親の検証の間に統合先がさらに進み、同じ訳で再び衝突した場合は、統合の事前検査で止まる。`--resume` の取り込みで同じ規則により解ける。
- 設計の判断: 解いたファイルは `pipeline-state.json` の項目として記録していない。`pipeline-state.schema.yaml` の `repoIntegration` が追加の項目を許さず、古い版の schema で検査する project の検証を落とすためである。記録は commit の本文（統合の commit は exec branch の履歴から組み立てる）と `integrate.log` に置いた。state にも残す場合は schema の変更を含む別項目にする。
- 設計の判断: 手動の `exec worktree merge` には入れていない。入れたのは、runner の統合の段（register・schedule）と、再開の前の統合先の取り込みである。
- 片付けの残り: `cli` の worktree の `tmp/j834-smoke.ts` は sandbox から削除できなかったため、中身を空にして残した（`tmp/` は Git の無視対象で commit に入らない）。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に validate:history-links の script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-J834` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ---------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-J834` | `cli`      | `feature/next-0230` | `feature/integrate-source-hash-conflict` | merged    | not applicable | `e85424a10a1e1bbea9480f80f0c59fdd1954531a` | 2026-12-28T13:20:12.265Z |
| `prj-0001:PJR-J834` | `vscode`   | `develop`           | `feature/integrate-source-hash-conflict` | unchanged | not applicable | not applicable (no changes)                | 2026-12-28T13:20:12.265Z |

<!-- markdownlint-enable MD013 -->
