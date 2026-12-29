---
specdojo:
  id: prj-0001:xer-pjr-tp6w-20261229t161918z-d9970f9f
  type: exec-result
  task_id: PJR-TP6W
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-TP6W/20261229T161918Z-d9970f9f/plan.md
  started_at: "2026-12-29T16:22:55.074Z"
  completed_at: "2026-12-29T16:37:47.648Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 予約の列の記録の版を上げる条件を決め、日英のガイド・コマンドリファレンスと CLI に反映した。CLI は知らない版の記録を、記録が新しいことと CLI を上げる案内のエラーで拒む。版 1 の記録の扱いと版の値は変えていない。足したテストは executor では実行しておらず、親の検証で確かめる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/record-event-versioning-guide.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-exec.md`: 変更
- `cli:docs/ja/specdojo/guides/record-event-versioning-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-exec.md`: 変更
- `cli:src/exec/queue-command.ts`: 変更
- `cli:src/exec/queue.ts`: 変更
- `cli:tests/src/exec/queue-version.test.ts`: 追加

## 3. 申し送り

- CHANGELOG に書く事項（区分: Changed）: `exec queue` は、CLI より新しい版の予約の記録を読んだとき、記録が新しいことと CLI を上げる案内を示して止まる。知らない値のある記録でも、その値と案内を示す。`exec status` は、読めない予約を標準エラーの警告で示す。予約の記録の版を上げる条件を「記録のイベントの版と移行ガイド」に書いた。
- 判断: 値の追加では版を上げない。古い CLI はその値のある記録だけを拒んで流さず、危険にならないため。古い CLI が無視すると危険になる制約の追加は、任意のキーでも PJR-CD9K の「意味の変更」に当たるとして版を上げる。
- 残課題: 公開済みの 0.23.0 までの CLI には案内を足せず、新しい版の記録を読むと案内のない `Invalid queue record` になる。
- 範囲外: `cli:src/orchestrator/handoff.ts` の引き継ぎは、読めない列を今も省く。直すかどうかは別に判断が要る。
- 個票の作業 2（差分と動きを確かめる）は PM の受け持ちのため open のまま残した。
- 作業用の `tmp/edit-docs.mjs` は、`rm` が許可されず worktree に残っている。commit の対象外で、削除してよい。
- 適用外の検証: `npm run validate:history-links`（project の `package.json` に `validate:history-links` script が無い（実行して Missing script を確認））

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-TP6W` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch                            | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | -------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-TP6W` | `cli`      | `hotfix/0.23.1`    | `feature/queue-record-versioning-rule` | merged    | not applicable | `e8c79fb504f2c6dfabbe4d7829cca194bad8708a` | 2026-12-29T16:38:37.174Z |
| `prj-0001:PJR-TP6W` | `vscode`   | `develop`          | `feature/queue-record-versioning-rule` | unchanged | not applicable | not applicable (no changes)                | 2026-12-29T16:38:37.174Z |

<!-- markdownlint-enable MD013 -->
