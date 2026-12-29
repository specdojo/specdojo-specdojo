---
specdojo:
  id: prj-0001:xer-pjr-xse3-20261229t073001z-4e0041e7
  type: exec-result
  task_id: PJR-XSE3
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-XSE3/20261229T073001Z-4e0041e7/plan.md
  started_at: "2026-12-29T07:30:42.019Z"
  completed_at: "2026-12-29T07:52:19.864Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- worktree で流す job の親が commit する前に、Git の設定の比べ直し・commit の範囲・ready への昇格を確かめる実装とテストを足し、要件・仕様・設計・exec設定ガイド（日英）を合わせた。個票の完了条件に従い、検査とテストは流しておらず、親の検証で確かめる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/ja/product/010-business-specs/050-system-functions/sf-execution-guard.md`: 変更
- `cli:docs/ja/product/040-system-design/sysd-execution-security.md`: 変更
- `cli:docs/ja/product/060-non-functional-requirements/nfr-security-safety.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`: 変更
- `cli:src/exec/run/job.ts`: 変更
- `cli:src/exec/worktree-ops-commit.ts`: 変更
- `cli:src/exec/worktree-ops.ts`: 変更
- `cli:src/exec/run/job-commit-guards.ts`: 追加
- `cli:tests/src/exec/run/job-commit-guards.integration.test.ts`: 追加

## 3. 申し送り

- 決めきれなかった範囲 1: `command`・`edit` の job で、追跡済みのファイルの変更を範囲で絞るか。今回は絞っていない（登録簿の edit と同じ除外リスト）。`task.paths`・`targets` を許可リストにすると、prj-0001 の採点・登録簿の夜間の実行・棚卸し・週報の job が、宣言を書き直すまで止まる。`task.paths` は調べる対象も指すため、Job 定義に書いてよい場所を表す欄を別に足す設計が先に要る。PO と ARC の判断を待つ。
- 決めきれなかった範囲 2: `review` の mode の agent の job は prj-0001 に実例が無い。要件 `nfr-sec-010`（すべての review は許可リスト）に合わせ、その run の実行記録だけを範囲の中にした。review の job が成果物を書く運用の project では、その job が止まる。
- 決めきれなかった範囲 3: job の commit は今も `tmp/` の下の変更を commit に含める（今回は commit の対象を変えていない）。worktree の commit は `tmp/` を含めない。そろえるかは別に決める。
- 変更履歴に書く文案は個票の対応結果の「変更履歴に書く文案」にある（「移行の注意」と「変更」の 2 件）。`CHANGELOG.md` は変えていない。
- 個票の作業内容に無い変更: exec設定ガイド（日英）の「job の commit は比べない」という記述が実装と合わなくなるため、commit の範囲と比べ直す時点の記述を合わせて直した。
- 新しいテスト `cli:tests/src/exec/run/job-commit-guards.integration.test.ts` は executor では流していない。親の検証（`cli:test-integration`）で初めて実行される。
- 完了条件「prj-0001 にある job の正常な動きを再現したテスト」は、job の出力の形（採点の結果、登録簿の run の記録と個票、棚卸しの個票と一覧、週報）を作業ツリーに作り、親が commit の前に流す確かめを通す形で再現した。実際の Job 定義を CLI で起動するテストではない。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-XSE3` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                 | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | --------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-XSE3` | `cli`      | `feature/next-0230` | `feature/job-commit-guards` | merged    | not applicable | `da2aa61b341cd30d3213fbca3f0704a7006d26d2` | 2026-12-29T07:52:49.762Z |
| `prj-0001:PJR-XSE3` | `vscode`   | `develop`           | `feature/job-commit-guards` | unchanged | not applicable | not applicable (no changes)                | 2026-12-29T07:52:49.762Z |

<!-- markdownlint-enable MD013 -->
