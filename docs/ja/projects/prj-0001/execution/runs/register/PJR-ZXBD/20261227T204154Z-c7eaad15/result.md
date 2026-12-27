---
specdojo:
  id: prj-0001:xer-pjr-zxbd-20261227t204154z-c7eaad15
  type: exec-result
  task_id: PJR-ZXBD
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-ZXBD/20261227T204154Z-c7eaad15/plan.md
  started_at: "2026-12-27T20:44:20.240Z"
  completed_at: "2026-12-27T23:16:36.231Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 英語版の grade リファレンスに残っていた日本語の見出しの例を英語の訳に書き直し、既定の見出し語が日本語の見出しと照合されることを英語の文で説明した。例外の一覧には足していない。落ちていた english-docs-japanese のテストが通ることを確かめ、個票の対応結果に追記した。ほかの変更は前回までのまま。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference-grade.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-grade.md`: 変更
- `cli:src/grade/size-metrics.ts`: 変更
- `cli:tests/src/grade/size-metrics.test.ts`: 変更

## 3. 申し送り

- カタログ検査の一時ログ `tmp/zxbd-catalog.log`（project の worktree）は、削除に承認が必要で消せなかった。`tmp/` は commit の対象外で、不要なので消してよい。
- CHANGELOG に書く事項は、個票の対応結果の「CHANGELOG に書く事項」に区分と文案を書いた。`CHANGELOG.md` は変えていない。
- 見出しの文言だけで見分けるため、主題の章でも見出しが「検証」だけなら数え、文書の運用の章でも見出しに別の対象を書けば数えない。
- `exec-outcome-guide` の採点の記録には、大きさの指標のほかの指摘も残っている。判定は次の採点で決まる。
- 適用外の検証: `npm run validate:history-links`（project の package.json に validate:history-links の script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-ZXBD` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                                  | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | -------------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-ZXBD` | `cli`      | `feature/next-0230` | `feature/grade-size-metric-subject-chapters` | merged    | not applicable | `2a670af822f4db48d4240775e6c51e8c7af17e50` | 2026-12-27T23:17:06.626Z |
| `prj-0001:PJR-ZXBD` | `vscode`   | `develop`           | `feature/grade-size-metric-subject-chapters` | unchanged | not applicable | not applicable (no changes)                | 2026-12-27T23:17:06.626Z |

<!-- markdownlint-enable MD013 -->
