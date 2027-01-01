---
specdojo:
  id: prj-0001:xer-pjr-nm7a-20270101t125044z-27e5ae55
  type: exec-result
  task_id: PJR-NM7A
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-NM7A/20270101T125044Z-27e5ae55/plan.md
  started_at: "2027-01-01T12:50:52.555Z"
  completed_at: "2027-01-01T13:06:00.414Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 失敗した agent の出力のうち、stdout / stderr それぞれの末尾 10 行にある CLI 自身の通知の形の行だけで、利用制限と接続の失敗を判定するようにした。記録にある実物の通知と引用だけの失敗の両方をテストに足した。テストは executor では実行しておらず、親の検証で確かめる。

## 2. 変更ファイル

- `cli:CHANGELOG.md`: 変更
- `cli:docs/en/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/ja/product/020-external-interface-specs/ifx-cmd-ai-provider-cli.yaml`: 変更
- `cli:docs/ja/product/070-system-acceptance-criteria/sac-reliability.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/specdojo/schemas/v1/exec-defaults.schema.yaml`: 変更
- `cli:src/exec/executor-outcome-checks.ts`: 変更
- `cli:src/exec/run/agent.ts`: 変更
- `cli:src/exec/run/shared.ts`: 変更
- `cli:src/exec/trial-commands.ts`: 変更
- `cli:tests/src/exec/run/run.test.ts`: 変更
- `cli:src/exec/agent-error-notice.ts`: 追加
- `cli:tests/src/exec/agent-error-notice.test.ts`: 追加

## 3. 申し送り

- 新しいテスト `cli:tests/src/exec/agent-error-notice.test.ts` と変更後の既存テストは executor では実行していない。親の検証（`cli:test-unit`・`cli:test-integration`・`cli:typecheck`・`cli:lint-ts`）の結果で合否を確かめる。
- 実行の生ログが worktree に無く、antigravity と opencode の通知の後ろに続く行数は未確認。通知の後ろに 10 行以上続く CLI があると、ふつうの失敗として扱われる。その場合は生ログを見て `cli:src/exec/agent-error-notice.ts` の `NOTICE_TAIL_LINES` を見直す。
- 末尾の 10 行に、通知と同じ形の行が囲みや引用の印なしで貼られた場合は、今も利用制限・接続の失敗に数えられる。
- copilot の利用制限の実物は記録に無く、実物での検出は確かめていない。
- 別の項目にする案: `cli:src/exec/limit.ts` の `limitKind` と再開の時刻の読み取りは、今も出力の全体を見る。本物の制限で止まったとき、引用された別の種類の文言で種類を取り違えうる。
- `cli:docs/ja/product/070-system-acceptance-criteria/sac-reliability.md` から、この問題を示す `_TODO_` の行を外した。`SAC-REL-03` の合否の判定は行っていない。
- 作業用の `tmp/edit.mjs` は、実行も削除も許可されず残っている。`tmp/` は commit の対象外。編集は編集ツールで行った。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-NM7A` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch            | exec branch                              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ----------------------------- | ---------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-NM7A` | `cli`      | `feature/exec-recovery-fixes` | `feature/limit-detection-by-quoted-text` | merged    | not applicable | `d1cf074b2b2abb8b4f268f42c33f3ed089f6a95b` | 2027-01-01T13:06:31.786Z |
| `prj-0001:PJR-NM7A` | `vscode`   | `develop`                     | `feature/limit-detection-by-quoted-text` | unchanged | not applicable | not applicable (no changes)                | 2027-01-01T13:06:31.786Z |

<!-- markdownlint-enable MD013 -->
