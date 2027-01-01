---
specdojo:
  id: prj-0001:xer-pjr-kcv2-20270101t123827z-d22dc39b
  type: exec-result
  task_id: PJR-KCV2
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-KCV2/20270101T123827Z-d22dc39b/plan.md
  started_at: "2027-01-01T12:38:36.528Z"
  completed_at: "2027-01-01T12:48:52.284Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 終了コード 75 で延期した Job は、段が 1 つでも始まっていれば作業場所とブランチを残し、同じ論理実行の再実行で続けられるようにした。始まっていない延期では片付ける。統合テスト 2 件を追加し、`R-07`・`E-03`・Job 実行設計・変更履歴・個票を更新した。追加したテストは executor では実行しておらず、合否は親の検証による。

## 2. 変更ファイル

- `cli:CHANGELOG.md`: 変更
- `cli:docs/ja/product/010-business-specs/030-business-model/bps-routine-register-schedule-cycle.md`: 変更
- `cli:docs/ja/product/010-business-specs/030-business-model/br-routine-action-routing.md`: 変更
- `cli:docs/ja/product/040-system-design/sysd-job-execution.md`: 変更
- `cli:src/exec/run/job.ts`: 変更
- `cli:src/job/noop.ts`: 変更
- `cli:tests/src/exec/job-worktree.integration.test.ts`: 変更

## 3. 申し送り

- 追加した統合テスト 2 件（`cli:tests/src/exec/job-worktree.integration.test.ts`）は executor では実行していない。合否は親の検証 `cli:test-integration` で確かめる。
- `_ASSUMPTION_:` 作業場所を残す条件は、個票の「段が 1 つでも終わっていれば」より広い「段が 1 つでも始まっていれば」とした。1 段目の途中の延期や、段のない Job のコード 75 でも、記録と出力が残るため。定期実行で 1 段目がコード 75 を返し続ける Job は、実行枠ごとに作業場所が残るので、再実行か破棄を人が決める。
- 再実行は、既存の決まりどおり新しい attempt として先頭の段から流す。終わった段を飛ばす動きは加えていない。
- 対象外とした既存の動き: 前の attempt が失敗して出力を exec ブランチへ commit した後、再実行が `noop` になると、ブランチが未統合のため作業場所の撤去でエラーになり得る。コードを読んだだけで、再現はしていない。必要なら別の項目で扱う。
- 再現用の使い捨てスクリプト `tmp/kcv2-repro.mjs` は、実行も削除も許可されず、project の worktree の `tmp/` に残っている。commit の対象外であり、不要なので消してよい。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-KCV2` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch            | exec branch                                 | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ----------------------------- | ------------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-KCV2` | `cli`      | `feature/exec-recovery-fixes` | `feature/job-worktree-deferred-output-lost` | merged    | not applicable | `096a8ca75bb29ce7ba86b2b4f4f4e3c667c609cc` | 2027-01-01T12:49:22.167Z |
| `prj-0001:PJR-KCV2` | `vscode`   | `develop`                     | `feature/job-worktree-deferred-output-lost` | unchanged | not applicable | not applicable (no changes)                | 2027-01-01T12:49:22.167Z |

<!-- markdownlint-enable MD013 -->
