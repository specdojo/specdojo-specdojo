---
specdojo:
  id: prj-0001:xer-pjr-797d-20261227t040240z-5f59c70a
  type: exec-result
  task_id: PJR-797D
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-797D/20261227T040240Z-5f59c70a/plan.md
  started_at: "2026-12-27T04:02:48.160Z"
  completed_at: "2026-12-27T04:55:47.532Z"
  agent: fable-executor
  block_reason: "parent validation failed: cli:test-docs, cli:test-unit"
---

# Edit Result

## 1. 実施内容

- register 項目の統合を、統合先の先端を親にした 1 件の commit の fast-forward に変え、同じ題名の merge commit を無くした。
- sync が有効な worktree モードでは、対応結果の転記と review への遷移を、専用ブランチの 1 件の commit にまとめた。
- 記帳の commit の題名を、起きたことを書く形に変えた（日英、`output_locale` で選ぶ）。本文には Status・Reason・Register-Event・Refs を入れた。
- 統合済みの判定は `Integrated-Exec-Commit` の行でも行う。以前の題名も読める。
- 日英の文書 6 組と翻訳元のハッシュを更新した。個票には件数の表、start の判断、題名の比較、CHANGELOG に書く事項、移行の注意を書いた。
- executor の検証では、対象を絞った結合テスト、単体テスト、型検査、翻訳の鮮度確認が通過した。親の検証では `test:docs` と `test:unit` が失敗している。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/branch-workflow-guide.md`: 日本語版と対の英語版を更新した。日本語版では、統合先に増える commit の表を直している。
- `cli:docs/en/specdojo/guides/exec-worktree-guide.md`: 日本語版と対の英語版を更新した。日本語版では、自動実行の merge の節に、1 件の統合と merge commit になる場合を書いている。
- `cli:docs/en/specdojo/guides/register-operation-guide.md`: 日本語版と対の英語版を更新した。日本語版では、記帳の commit の題名と本文の説明を足している。
- `cli:docs/en/specdojo/references/command-reference-exec.md`: 日本語版と対の英語版を更新した。日本語版では、`exec run` の commit の内訳を直している。
- `cli:docs/en/specdojo/references/command-reference-register.md`: 日本語版と対の英語版を更新した。日本語版では、状態遷移の既定の件名を直している。
- `cli:docs/en/specdojo/standards/git-branching-standard.md`: 日本語版と対の英語版を更新した。日本語版では、層 1 の統合の形と commit メッセージ規約を直している。
- `cli:docs/ja/specdojo/guides/branch-workflow-guide.md`: 統合先に増える commit の表を直した。
- `cli:docs/ja/specdojo/guides/exec-worktree-guide.md`: 自動実行の merge の節に、1 件の統合と merge commit になる場合を書いた。
- `cli:docs/ja/specdojo/guides/register-operation-guide.md`: 記帳の commit の題名と本文の説明を足した。
- `cli:docs/ja/specdojo/references/command-reference-exec.md`: `exec run` の commit の内訳を直した。
- `cli:docs/ja/specdojo/references/command-reference-register.md`: 状態遷移の既定の件名を直した。
- `cli:docs/ja/specdojo/standards/git-branching-standard.md`: 層 1 の統合の形と commit メッセージ規約を直した。
- `cli:src/docs/doc-history.ts`: 記帳の commit の統合・題名の変更に伴い修正した。このファイル単独の変更内容は evidence に記載がない。
- `cli:src/exec/pipeline-state.ts`: 記帳の commit の統合・題名の変更に伴い修正した。このファイル単独の変更内容は evidence に記載がない。
- `cli:src/exec/post-integration.ts`: 記帳の commit の統合・題名の変更に伴い修正した。このファイル単独の変更内容は evidence に記載がない。
- `cli:src/exec/repo-trace.ts`: 記帳の commit の統合・題名の変更に伴い修正した。このファイル単独の変更内容は evidence に記載がない。
- `cli:src/exec/run/register-finalize.ts`: 記帳の commit の統合・題名の変更に伴い修正した。このファイル単独の変更内容は evidence に記載がない。
- `cli:src/exec/run/register-state.ts`: 記帳の commit の統合・題名の変更に伴い修正した。このファイル単独の変更内容は evidence に記載がない。
- `cli:src/exec/run/register-sync.ts`: 記帳の commit の統合・題名の変更に伴い修正した。このファイル単独の変更内容は evidence に記載がない。
- `cli:src/exec/worktree-command.ts`: 記帳の commit の統合・題名の変更に伴い修正した。このファイル単独の変更内容は evidence に記載がない。
- `cli:src/exec/worktree-ops-lifecycle.ts`: 記帳の commit の統合・題名の変更に伴い修正した。このファイル単独の変更内容は evidence に記載がない。
- `cli:src/exec/worktree-ops-merge.ts`: 記帳の commit の統合・題名の変更に伴い修正した。このファイル単独の変更内容は evidence に記載がない。
- `cli:src/exec/worktree-ops.ts`: 記帳の commit の統合・題名の変更に伴い修正した。このファイル単独の変更内容は evidence に記載がない。
- `cli:src/register/command-types.ts`: 記帳の commit の統合・題名の変更に伴い修正した。このファイル単独の変更内容は evidence に記載がない。
- `cli:src/register/register.ts`: 記帳の commit の統合・題名の変更に伴い修正した。このファイル単独の変更内容は evidence に記載がない。
- `cli:src/register/transition-commands.ts`: 記帳の commit の統合・題名の変更に伴い修正した。このファイル単独の変更内容は evidence に記載がない。
- `cli:tests/src/docs/doc-history.integration.test.ts`: 今回の変更に合わせて結合テストを修正した。個別の変更内容は evidence に記載がない。
- `cli:tests/src/exec/register-pipeline-e2e-recovery.integration.test.ts`: 今回の変更に合わせて、復旧系の E2E 結合テストを修正した。
- `cli:tests/src/exec/register-pipeline-e2e-repos.integration.test.ts`: 今回の変更に合わせて、複数リポジトリの E2E 結合テストを修正した。
- `cli:tests/src/exec/register-pipeline-e2e-runs.integration.test.ts`: 今回の変更に合わせて、実行系の E2E 結合テストを修正した。
- `cli:tests/src/exec/register-pipeline-e2e.integration.test.ts`: 今回の変更に合わせて E2E 結合テストを修正した。runner の遷移を公開するテストでは、専用ブランチが統合先の祖先であることなどを確かめた。
- `cli:tests/src/register/commit-message.test.ts`: 今回の変更に合わせて、commit メッセージの単体テストを修正した。
- `cli:src/register/commit-message.ts`: 新規ファイルを追加した。このファイル単独の内容は evidence に記載がない。
- `cli:src/register/ticket-response.ts`: 新規ファイルを追加した。このファイル単独の内容は evidence に記載がない。
- `cli:tests/src/exec/worktree-linear-integration.integration.test.ts`: 統合の形を確かめる結合テストを新規に追加した。
- `cli:tests/src/register/review-response.integration.test.ts`: review の対応結果に関する結合テストを新規に追加した。

## 3. 申し送り

- 親の検証の `test:docs` が失敗している。出力では `tests/docs/specdojo/english-docs-japanese.test.ts` が、`register-operation-guide.md` の 305 行目にある日本語の題名の記述を指摘している。出力は一部省略されているため、ほかの指摘の有無はログ `parent-validation-attempt-1-cli_test-docs.log` で確認する。
- 親の検証の `test:unit`（関連テストのみ）も失敗している。原因は evidence の要約からは分からないため、ログ `parent-validation-attempt-1-cli_test-unit.log` で確認する。
- 作業用ファイル tmp/pjr797d/edit1.py が project の worktree に残っている（未使用。削除の操作が許可されなかった）。取り込みの前に消す。
- 専用の worktree に記帳を書いた後、commit の前にプロセスが落ちる場合を再現するテストは足していない。既存の復旧手順（登録簿運用ガイドの「同期の失敗から復旧する」）の対象のまま。
- 翻訳元のハッシュは直した後の日本語の内容で更新した。変更前に 6 件の翻訳が最新だったかは確かめていない。
- prettier を直接呼べなかったため、整形は手で合わせて format:check で確かめた。cli の .github/dependabot.yml の整形の指摘は変更前からのもので、触っていない。
- in-place モードは対応結果の転記と review を別の commit にしたまま。まとめる場合は別の項目で扱う。
- 変更前の commit の件数は、以前の文書の記述とテストの期待値から取った。変更前の実装を流して測ってはいない。
- 適用外の検証: `npm run validate:history-links`（project の package.json に validate:history-links が無い。個票には Markdown リンクを書かず、wikilink とインラインコードだけを使った。）

## 4. 進め方

register の実行で残る commit を減らすため、統合を 1 件の commit の fast-forward に変え、sync 有効の worktree モードでは対応結果の転記と review への遷移を 1 件にまとめた。題名は起きたことを書く形にし、詳細は本文の行に記録した。以前の題名も読める形を保ち、日英の文書も合わせて更新した。
