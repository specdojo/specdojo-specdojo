---
specdojo:
  id: prj-0001:xer-pjr-4srv-20261217t153559z-e9c99e90
  type: exec-result
  task_id: PJR-4SRV
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-4SRV/20261217T153559Z-e9c99e90/plan.md
  started_at: "2026-12-17T15:36:06.779Z"
  completed_at: "2026-12-17T15:55:57.833Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- command-reference と register-operation-guide の採点の指摘を実装と正本に照らして直し、exec-operation-guide の reopen の後の run の説明を 1 段落直した。command-stability.ts から実在しない night-orchestrator を除き、表の名前が CLI に実在することを確かめるテストを足した（executor では未実行）。個票の作業内容・対応結果・関連ドキュメントを埋めた。採点のやり直しはオーケストレーターが流すため open のまま残した。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/register-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference.md`: 変更
- `cli:src/shared/command-stability.ts`: 変更
- `cli:tests/src/shared/command-stability.test.ts`: 変更

## 3. 申し送り

- 判断が要る指摘: register-operation-guide の F006（major）。「止まった実行を見張る」から「判断が要る止まりの診断案」までの 4 節を「実行の見張りガイド」へ分けるか、今の置き場を保つか。分ける場合はカタログへの文書の追加と、`command-reference`・`routine-operation-guide`・`exec-config-guide` の参照の更新が要る。
- 判断が要る指摘: command-reference の F007（minor）。`tools/grade/run-per-document.sh` の節を本体の開発者向けの文書へ分けるか、今の置き場を保つか。分ける場合はカタログへの文書の追加が要る。
- 対象外で見つけた誤り（未修正）: `exec-operation-guide` の「走っている自動実行を区切りで止める」は `grade run` が評価中の文書を終えてから抜けると書くが、実装は評価中の agent を中断する。
- 対象外で見つけた誤り（未修正）: `plan-result-lifecycle-guide` に、`reopen` の後に次の `exec plan` が新しい run を作るという記述が残る。
- command-reference の F019（未解決の目印）は誤った指摘。該当箇所はインラインコードの中の記法の説明で、今の grade の検査は数えない。
- 採点のやり直しはオーケストレーターが流す。CHANGELOG の文案は個票の「CHANGELOG に書く事項」にある。
- 後始末: project の worktree の `tmp/cmdref.py` が空のまま残っている。`rm` に承認が要り、executor では消せなかった。git の管理外で commit には入らない。
- 適用外の検証: `npm run validate:history-links`（project の package.json にこの script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-4SRV` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                       | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-4SRV` | `cli`      | `feature/prj-0001/docs-round2-reference` | `exec/prj-0001-PJR-4SRV` | merged    | not applicable | `b475e96995b32c81031e0956d1b6935ccf71ff75` | 2026-12-17T16:03:48.782Z |
| `prj-0001:PJR-4SRV` | `vscode`   | `develop`                                | `exec/prj-0001-PJR-4SRV` | unchanged | not applicable | not applicable (no changes)                | 2026-12-17T16:03:48.782Z |

<!-- markdownlint-enable MD013 -->
