---
specdojo:
  id: prj-0001:xer-pjr-cman-20261226t145853z-1a1bbd33
  type: exec-result
  task_id: PJR-CMAN
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-CMAN/20261226T145853Z-1a1bbd33/plan.md
  started_at: "2026-12-26T14:59:05.906Z"
  completed_at: "2026-12-26T15:15:50.651Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- cli の v0.21.0..cf87386f の差分（src 99 ファイル・templates 2・tools 4・検査の設定 2）を読み、問題 10 件（高 1・中 3・低 6）と版の判定（マイナー 0.22.0）、起票の候補を個票の対応結果に書いた。直しと起票はしていない。動かして確かめたのは 1 件で、残りはコードを読んだ結果と見込みである。

## 2. 変更ファイル

- なし

## 3. 申し送り

- 版の判定はマイナー（0.22.0）。新しいオプション・設定（`exec complete --allow-owner-mismatch`、`run.grade_same_agent`、`editor_match`、`run_state`）と、移行の注意 10 件があるため、パッチにはできない。
- No.1（高・見込み）: `cli:src/exec/agent-git-state.ts` の global の Git 設定の比較は出力全体のハッシュの完全一致で、除外が無い。Dev Container で VS Code が再接続のたびに `credential.helper` を書き直すなら、走行中の run が `global-config` で止まる。公開の前に Dev Container で、run の間にウィンドウを再読み込みして確かめる必要がある。
- No.2（中・動かした）: この run で素の `git -C ../cli log` は claude の権限で拒まれ、導入済み 0.21.0 の `npx specdojo git -- -C ../cli log` だけが通った。先端の版は agent の環境で `-C` を一律に拒む（`cli:src/git/git.ts` の `agentGitRefusal`）ため、claude の executor がプロダクトの worktree で読み取りの Git を流す道が無くなる。
- No.3（中・読んだ）: `exec run --plan` の、schedule に無い review の plan でも、verdict が `incomplete` だと blocked になる（`cli:src/exec/run/in-place.ts`、`cli:src/exec/finalize-gate.ts`）。CHANGELOG は schedule の review だけを挙げている。
- No.4（中・見込み）: `cli:src/exec/repo-integration.ts` の `productWasIntegrated` は、統合先が別ブランチへ fast-forward されると、exec ブランチの昔の先端を「統合済み」と誤る経路がある。一時のリポジトリでの再現はしていない。
- 起票の候補（重い順、起票はしていない）: (1) global の Git 設定の比較の絞り込みと実測、(2) プロダクトの worktree での読み取りの Git を agent の環境で通す、(3) schedule に無い review の plan の `incomplete` の扱い、(4) `productWasIntegrated` の判定と再現のテスト、(5) 新しい認証情報の検査を既存の実行記録に流して誤検出の件数を確かめる、(6) 低の 5 件（確定判断の前方一致、`next.bootstrap` の空白、askpass の移行の注意の例、claude の処理中の型、比較と採点の読み込みの時間）をまとめて直す。
- 確かめられなかった所: executor の権限では `node` と対象を絞った vitest を起動できず、正規表現と一時のリポジトリでの再現は行っていない。No.1・No.4・No.7・No.8・No.9・No.10 は見込みである。
- 後片付け: 比較のために cli の worktree で `npm run build` を流し、Git の管理外の `dist` を作った。作業用の差分は project の `tmp/pjr-cman/` に残っている（`rm` は権限の一覧に無く、消していない）。どちらも commit の対象にならない。cli の worktree に、追跡対象の変更は無い。
- 適用外の検証: `npm run validate:history-links`（project の package.json に validate:history-links の script が無い。個票に Markdown リンクは書いていない）
- 適用外の検証: `npx specdojo catalog validate`（対象の project prj-0001 の設定に `catalog_path` が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-CMAN` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch    | exec branch              | state     | PR             | commit snapshot             | recorded at              |
| ------------------- | ---------- | --------------------- | ------------------------ | --------- | -------------- | --------------------------- | ------------------------ |
| `prj-0001:PJR-CMAN` | `cli`      | `feature/review-1227` | `exec/prj-0001-PJR-CMAN` | unchanged | not applicable | not applicable (no changes) | 2026-12-26T15:16:29.725Z |
| `prj-0001:PJR-CMAN` | `vscode`   | `develop`             | `exec/prj-0001-PJR-CMAN` | unchanged | not applicable | not applicable (no changes) | 2026-12-26T15:16:29.725Z |

<!-- markdownlint-enable MD013 -->
