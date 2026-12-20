---
specdojo:
  id: prj-0001:xer-pjr-7w4a-20261220t033512z-3e0abc6f
  type: exec-result
  task_id: PJR-7W4A
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-7W4A/20261220T033512Z-3e0abc6f/plan.md
  started_at: "2026-12-20T03:36:21.275Z"
  completed_at: "2026-12-20T04:27:47.143Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- ready の rulebook が ready でない型を引く組を警告する検査を check:kata-column（index kata-column）に足した。実装・テスト・文書・個票の対応結果は揃っていることを確かめ、足したテスト 5 件が通った。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/references/command-reference-deliverables.md`: 変更
- `cli:src/docs/index-command.ts`: 変更
- `cli:src/docs/kata-maturity.ts`: 追加
- `cli:tests/src/docs/kata-maturity.test.ts`: 追加

## 3. 申し送り

- 置き場所の決定: 既存の `check:kata-column`（`specdojo index kata-column --check`、`cli:src/docs/index-command.ts`）に足し、判定は `cli:src/docs/kata-maturity.ts` に分けた。理由は個票の対応結果に記載。
- 警告にした理由と失敗への切り替え案: 今 4 組（ifx-file・pm-members・tsd・tsd-index）が該当するため警告にした（終了コードは変えない）。該当が 0 件になった時点で終了コード 1 にする（`--strict` を足す形も可）。先に切り替えるなら残る組を許可リストに載せる。
- 文書の場所: `cli:docs/ja/specdojo/references/command-reference-deliverables.md` の `index` の表と `build --only index` の節。
- CHANGELOG に書く事項: 区分 Added。文案「`specdojo index kata-column` が、ready の rulebook の recipe・sample・template が ready でない型を指す組を標準エラーへ警告するようになりました（終了コードは変わりません）。」
- 実際の出力の 5 行（tsd は recipe と sample の 2 件）は前回の試行の記録で、今回は流し直していない（コマンドの起動に承認が要った）。
- 該当 4 組の型を ready にするかは、型の grade と人の承認で決める（本件の範囲外）。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に validate:history-links の script が存在しない（Missing script））

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-7W4A` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | -------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-7W4A` | `cli`      | `feature/prj-0001/kata-maturity-check` | `exec/prj-0001-PJR-7W4A` | merged    | not applicable | `44dc7ec5c408b96e71196bdd8fa37c37eaf3e318` | 2026-12-20T04:36:51.659Z |
| `prj-0001:PJR-7W4A` | `vscode`   | `develop`                              | `exec/prj-0001-PJR-7W4A` | unchanged | not applicable | not applicable (no changes)                | 2026-12-20T04:36:51.659Z |

<!-- markdownlint-enable MD013 -->
