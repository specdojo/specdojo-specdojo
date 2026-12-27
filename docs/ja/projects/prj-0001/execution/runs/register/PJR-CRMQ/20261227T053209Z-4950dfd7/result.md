---
specdojo:
  id: prj-0001:xer-pjr-crmq-20261227t053209z-4950dfd7
  type: exec-result
  task_id: PJR-CRMQ
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-CRMQ/20261227T053209Z-4950dfd7/plan.md
  started_at: "2026-12-27T05:32:18.664Z"
  completed_at: "2026-12-27T05:57:35.182Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- sync ブランチの取り込みの merge を減らした。項目ごとの worktree の作成前は、その項目か依存先の記帳が増えたときだけ取り込み、merge でファイルが変わらないときは commit を作らない。題名に取り込んだ項目を載せ、取り込み忘れは登録簿のビューの作り直しと統合ブランチの guarded-push が警告する。代表の流れ（3 項目を並行に実行して close するまで）の取り込みの merge は 7 件から 5 件になった。一方向の取り込み・祖先関係・register branch-guard は変えていない。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/register-operation-guide.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-register.md`: 変更
- `cli:docs/ja/specdojo/guides/register-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-register.md`: 変更
- `cli:src/exec/run/register-worktree.ts`: 変更
- `cli:src/exec/run/sync-intake.ts`: 変更
- `cli:src/exec/smoke.ts`: 変更
- `cli:src/git/guarded-push.ts`: 変更
- `cli:src/register/branch-commands.ts`: 変更
- `cli:src/register/maintenance-commands.ts`: 変更
- `cli:src/shared/register-merge.ts`: 変更
- `cli:tests/src/exec/pipeline-e2e.integration.test.ts`: 変更
- `cli:tests/src/exec/register-pipeline-e2e.integration.test.ts`: 変更
- `cli:tests/src/exec/run/sync-intake.integration.test.ts`: 変更
- `cli:tests/src/register/register-branch-merge.integration.test.ts`: 変更

## 3. 申し送り

- 完了条件の「run が sync のブランチの個票を直接読むなら取り込みをやめる」は採らなかった。plan の生成・依存の判定・worktree の個票・統合の 3 方向の合わせ・派生ビューが develop の作業ツリーの個票を読むためで、後段の「まとめる条件を決める」で対応した。判定の一覧と理由は個票の対応結果「取り込みを起こす操作と判定」「まとめる条件」にある。
- 件数（変更前 7 件、変更後 5 件）は、一時のリポジトリで各段の取り込みと記帳を順に流して数えた（`cli:tests/src/register/register-branch-merge.integration.test.ts` の「counts the intake merges of a parallel run」）。runner を通した並列の実行（`exec run --register A B C --worktree --parallel 3`）そのものは流していない。統合の後に、実際の並列の run で `left ... for a later intake` の表示と取り込みの件数を確かめてほしい。
- 取り込み忘れの警告は、`guarded-push` と `register build` の呼び出し側に専用のテストを足していない。警告を作る関数（`pendingSyncIntakeWarnings`）のテストと、既存の `guarded-push`・`build` のテストが通ることは確かめた。統合の後に、未取り込みの記帳がある状態で `guarded-push --dry-run` と `build --only register` を流し、警告が出ることを確かめてほしい。
- CHANGELOG に書く事項（個票の対応結果「CHANGELOG に書く事項」に同じ文案）: Changed「sync ブランチの取り込みの merge commit の題名に、取り込んだ記帳の項目を載せるようにした」、Changed「`exec run --register --worktree` は、項目ごとの worktree の作成前に、その項目か依存先の記帳が増えたときだけ sync ブランチを取り込むようにした」、Changed「sync ブランチが進んでいても merge でファイルが変わらないときは、取り込みの merge commit を作らないようにした」、Added「統合ブランチに取り込んでいない記帳が手元の sync ブランチにあるとき、登録簿のビューの作り直しと統合ブランチの `guarded-push` が警告するようにした」。
- 移行の注意（個票の対応結果「移行の注意」に同じ）: 取り込みの題名を完全一致で見分ける script や CI は先頭一致に直す。`register branch-merge` の出力に `Sync branch brings no file change; no merge commit made.` が加わる。`register branch-refresh` の直後の `register branch-merge` は、記帳の差が無ければ merge commit を作らない。設定の変更とデータの移行は要らない。
- 残課題: 成功した統合の後の取り込み（残る 5 件のうち 3 件）を exec の統合の commit に含める案は、代表の流れを 2 件にできるが、統合の commit を 1 件で fast-forward する処理（PJR-797D）と post-review の差分の範囲の見直しが要る。別の個票で設計から行うことを提案する。
- 残課題: 直近 7 日の計測（sync の取り込み 779 件）への効き目は、並列の実行と `register branch-refresh` の頻度による。取り込んだ後に同じ計測で確かめる。
- 取り込み忘れの警告は fetch をしないため、ほかの利用者が公開したばかりの記帳は対象外である。昇格のコマンドは無いので、文書に「昇格の前にも `register branch-merge` を実行する」と書いた。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に validate:history-links の script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-CRMQ` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch         | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | -------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-CRMQ` | `cli`      | `feature/commit-tidy-1227` | `exec/prj-0001-PJR-CRMQ` | merged    | not applicable | `87b34332296a60655c0c2261197c1ee247026192` | 2026-12-27T05:58:15.531Z |
| `prj-0001:PJR-CRMQ` | `vscode`   | `develop`                  | `exec/prj-0001-PJR-CRMQ` | unchanged | not applicable | not applicable (no changes)                | 2026-12-27T05:58:15.531Z |

<!-- markdownlint-enable MD013 -->
