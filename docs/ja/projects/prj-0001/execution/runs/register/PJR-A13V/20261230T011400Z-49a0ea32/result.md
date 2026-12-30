---
specdojo:
  id: prj-0001:xer-pjr-a13v-20261230t011400z-49a0ea32
  type: exec-result
  task_id: PJR-A13V
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-A13V/20261230T011400Z-49a0ea32/plan.md
  started_at: "2026-12-30T01:14:25.129Z"
  completed_at: "2026-12-30T01:30:15.226Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 親の検証の結果ごとに開始時刻・所要時間・枠を待った時間を、失敗した検証には伏せ字にした出力の末尾（`stdout`・`stderr` それぞれ 4KiB まで）を証跡へ残すようにした。再開で置き換わる以前の失敗は `superseded_failures` に残す。schema は任意の項目として足し、これまでの証跡 3,613 件が検査を通った。テスト、日英のガイド、業務データ辞書、個票も更新した。自動テストは未実行で、親の検証で確かめる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/en/specdojo/guides/exec-outcome-guide.md`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/bdd-exec-evidence.yaml`: 変更
- `cli:docs/ja/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-outcome-guide.md`: 変更
- `cli:docs/specdojo/schemas/v1/exec-evidence.schema.yaml`: 変更
- `cli:src/exec/evidence.ts`: 変更
- `cli:src/exec/parent-validation.ts`: 変更
- `cli:src/exec/reporter.ts`: 変更
- `cli:src/exec/test-code-scan-gate.ts`: 変更
- `cli:src/exec/validation-metrics.ts`: 変更
- `cli:src/exec/worktree-yaml-pages.ts`: 変更
- `cli:tests/src/exec/parent-validation.test.ts`: 変更
- `cli:tests/src/exec/pipeline-e2e-resume-merged.integration.test.ts`: 変更
- `cli:tests/src/exec/pipeline-e2e.integration.test.ts`: 変更
- `cli:tests/src/exec/worktree-yaml-pages.test.ts`: 変更
- `cli:src/exec/validation-evidence.ts`: 追加
- `cli:tests/src/exec/validation-evidence.test.ts`: 追加

## 3. 申し送り

- CHANGELOG は変えていない。「追加」に載せる文案: 実行の証跡（`evidence.json`）に、親の検証ごとの開始時刻・所要時間・枠を待った時間と、失敗した検証の出力の末尾（伏せ字にして `stdout`・`stderr` それぞれ 4KiB まで）を残すようにしました。再開で検証を流し直しても、以前の失敗は `superseded_failures` に残ります。これまでの証跡はそのまま使えます（PJR-A13V）。
- 既存の `summary` と失敗ログは、伏せ字の前に端末の制御コードを除いていない。色付きの出力で制御コードの直後に鍵が続くと、伏せ字の規則に当たらないことがある。今回の範囲の外なので直していない。直すかの判断が要る。
- ログを Git に入れなくする変更では、ガイドの「evidence ディレクトリは Git の管理対象」などの記述も直す必要がある。
- 追加・変更した自動テストは executor では流していない。確認用のスクリプトの実行も権限で断られたため、伏せ字・再開・時間の動きは親の検証の結果で確かめる。
- 確認用の `tmp/a13v-check.ts` と `tmp/a13v-new.json` は、削除が権限で断られたため worktree に残っている。`tmp/` は commit の対象外。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に `validate:history-links` の script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-A13V` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch            | exec branch                          | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ----------------------------- | ------------------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-A13V` | `cli`      | `feature/lighten-run-records` | `feature/evidence-validation-timing` | merged    | not applicable | `ddc3671e042eacf8825f5f8bb38fce25da338fd3` | 2026-12-30T01:30:49.931Z |
| `prj-0001:PJR-A13V` | `vscode`   | `develop`                     | `feature/evidence-validation-timing` | unchanged | not applicable | not applicable (no changes)                | 2026-12-30T01:30:49.931Z |

<!-- markdownlint-enable MD013 -->
