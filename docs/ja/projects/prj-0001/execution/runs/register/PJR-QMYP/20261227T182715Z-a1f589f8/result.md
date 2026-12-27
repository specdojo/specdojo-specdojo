---
specdojo:
  id: prj-0001:xer-pjr-qmyp-20261227t182715z-a1f589f8
  type: exec-result
  task_id: PJR-QMYP
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-QMYP/20261227T182715Z-a1f589f8/plan.md
  started_at: "2026-12-27T18:27:28.501Z"
  completed_at: "2026-12-27T19:05:10.253Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 親の検証で落ちたテストを、流す人の global の Git の除外設定に左右されない形に直した（`cli:tests/src/exec/agent-protected-config.test.ts`）。除外の対象のファイル（commit の有無の両方）と、commit の無いリポジトリの stage 済みのファイルで、値が記録に出ないことのテストを足した。実際の動きはコードの経路を読んで確かめ、変えていない。個票の対応結果に原因と直し方を書いた。検査の道具の設定を守る範囲、記録の値の伏せ方、`_TODO_` を含む申し送りの扱い、日英の文書と設計書は前回の変更のまま。テスト・型・lint は executor では流しておらず、親の検証で確かめる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-exec.md`: 変更
- `cli:docs/ja/product/040-system-design/sysd-cross-cutting-policy.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-exec.md`: 変更
- `cli:src/exec/agent-protected-config.ts`: 変更
- `cli:src/exec/handoff.ts`: 変更
- `cli:src/exec/messages/en.ts`: 変更
- `cli:src/exec/messages/ja.ts`: 変更
- `cli:src/exec/protection-handoff.ts`: 変更
- `cli:src/exec/worktree-ops-commit.ts`: 変更
- `cli:tests/src/exec/agent-protected-config.test.ts`: 変更
- `cli:tests/src/exec/handoff.test.ts`: 変更
- `cli:tests/src/exec/protection-handoff.test.ts`: 変更
- `cli:tests/src/shared/document-headings.test.ts`: 変更
- `cli:tests/src/shared/provider-scaffold.test.ts`: 変更
- `cli:src/exec/protected-diff-redaction.ts`: 追加

## 3. 申し送り

- 保護された設定の変更の案（未反映）: `cli:templates/claude/settings.edit.json` と `.specdojo/claude/settings.edit.json` の `deny` で、`Edit(.devcontainer/**)` の次に `Edit(.husky/**)`、`Edit(.github/actions/**)`、`Edit(**/.remarkrc*)`、`Edit(**/.prettierrc*)`、`Edit(**/prettier.config.*)`、`Edit(**/.markdownlint-cli2.*)`、`Edit(**/.markdownlint.js)`、`Edit(**/.markdownlint.cjs)`、`Edit(**/.markdownlint.mjs)`、`Edit(**/.gitattributes)` を足す。反映しなくても runner の前後の比較で止まる。
- 保護された設定の変更の案（未反映）: `cli:templates/antigravity/settings.edit.json` と `.specdojo/antigravity/settings.edit.json` の `deny` に `write_file(.husky/)` と `write_file(.github/actions/)` を足す。実行時は runner がこの 2 つを自動で足す。
- 雛形に反映するときは、`cli:tests/src/shared/provider-scaffold.test.ts` の `runnerOnlyDirectories` の除外を消して期待値を足し、実行の設定ガイドの日英の該当の文と英語版の `source_hash` も直す。
- CHANGELOG に書く事項（区分: 修正）の文案 3 件は、個票の対応結果の「CHANGELOG に書く事項」にある。`CHANGELOG.md` は変えていない。
- 残課題: 既知の形に当たらない認証情報を `.npmrc` と手元用のファイル以外に書いた場合は伏せられない。P-05 の前半（`-C` の範囲がサブモジュールなどを拒む）は完了条件に無いため扱っていない。in-place の run の間に作業ツリーの中へ別の worktree や clone を作ると、その中の設定で止まる。
- 除外の対象と commit の無い場合の動きは、コードの経路を読んで確かめただけで、実行はしていない（確認用スクリプトの実行に承認が得られなかった）。足したテストが親の検証の `npm run test:unit` で通ることで確かめる。
- 確認用の `tmp/qmyp-check.ts` が project の worktree に残っている（削除の承認が得られなかった）。`tmp/` は commit の対象外で、worktree とともに消してよい。
- 適用外の検証: `npm run validate:history-links`（project の `package.json` に `validate:history-links` script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-QMYP` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                         | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ----------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-QMYP` | `cli`      | `feature/next-0230` | `feature/guard-tool-config-aliases` | merged    | not applicable | `892bc0185a3f6a7b18595b5458a6beb07aff65bf` | 2026-12-27T19:05:42.043Z |
| `prj-0001:PJR-QMYP` | `vscode`   | `develop`           | `feature/guard-tool-config-aliases` | unchanged | not applicable | not applicable (no changes)                | 2026-12-27T19:05:42.043Z |

<!-- markdownlint-enable MD013 -->
