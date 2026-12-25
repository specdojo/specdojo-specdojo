---
specdojo:
  id: prj-0001:xer-pjr-94x6-20261225t230915z-c0031cc9
  type: exec-result
  task_id: PJR-94X6
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-94X6/20261225T230915Z-c0031cc9/plan.md
  started_at: "2026-12-25T23:11:54.821Z"
  completed_at: "2026-12-25T23:29:34.464Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- hook の配布スクリプト（`tools/specdojo-*.mjs`・`tools/install-lefthook.mjs`）、`.github/instructions/`、`.github/copilot-instructions.md`、`opencode.json`、`.npmrc`、`.remarkrc.yaml`、`.gitattributes`、`.devcontainer/` を保護の判定に加え、起動前後の比較に `node_modules/.bin` と `node_modules/@specdojo` を足した（F-05 は直し、F-11 は見送り）。claude の配布テンプレート、antigravity の deny の組み立て、テスト、仕様 `scp-SEC-002`、exec設定ガイド（日英、`source_hash` 更新）、個票の対応結果をそろえた。変更ファイル: cli:src/exec/agent-protected-config.ts, cli:src/exec/antigravity-session.ts, cli:templates/claude/settings.edit.json, cli:tests/src/exec/agent-protected-config.test.ts, cli:tests/src/exec/antigravity-session.test.ts, cli:tests/src/shared/provider-scaffold.test.ts, cli:tests/src/exec/worktree-ops.integration.test.ts, cli:docs/ja/product/040-system-design/sysd-cross-cutting-policy.md, cli:docs/ja/specdojo/guides/exec-config-guide.md, cli:docs/en/specdojo/guides/exec-config-guide.md, docs/ja/projects/prj-0001/controls/project-register/pjr-94x6-agent-protected-paths-gap.md

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/ja/product/040-system-design/sysd-cross-cutting-policy.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`: 変更
- `cli:src/exec/agent-protected-config.ts`: 変更
- `cli:src/exec/antigravity-session.ts`: 変更
- `cli:templates/claude/settings.edit.json`: 変更
- `cli:tests/src/exec/agent-protected-config.test.ts`: 変更
- `cli:tests/src/exec/antigravity-session.test.ts`: 変更
- `cli:tests/src/exec/worktree-ops.integration.test.ts`: 変更
- `cli:tests/src/shared/provider-scaffold.test.ts`: 変更

## 3. 申し送り

- 保護された設定の変更の案（人またはオーケストレーターが適用する）: prj-0001 の `.specdojo/claude/settings.edit.json` の deny に次の 9 件を足す。`Edit(.github/instructions/**)`、`Edit(.devcontainer/**)`、`Edit(./.github/copilot-instructions.md)`、`Edit(./opencode.json)`、`Edit(./.npmrc)`、`Edit(./.remarkrc.yaml)`、`Edit(./.gitattributes)`、`Edit(./tools/install-lefthook.mjs)`、`Edit(./tools/specdojo-*.mjs)`。配布テンプレート `cli:templates/claude/settings.edit.json` には反映済み（定義とテンプレートの一致を unit test が照合しているため、案にとどめずテンプレートを直した）。
- F-05 は直した: 起動前後の比較に `node_modules/.bin` と `node_modules/@specdojo` を足した。task worktree の `node_modules` は worktree ごとの実体で、executor の検証（`npm run`・`npx`・build・test）はこの 2 か所を書き換えないため、誤検知は見込まない。残る穴: `.bin` はリンクそのものを見るため、リンク先の package の中身の書き換えは検知しない。`node_modules` の全体の比較は走査の量が大きいため見送り、仕様 `scp-SEC-002` の文を実装の範囲に合わせた。
- F-11 は見送った: `.claude/settings.local.json` を ignore 済みのときに保護から外しているのは PJR-T84C の誤検知の対処で、内容の変化を block に戻すと正しい run を止めるおそれがある。直す案は「block せず、runner が reporter・再開の起動の前に起動前の内容へ戻す（無かった場合は消す）」で、claude の実機で書き込みの有無を確かめる必要があるため、別の項目での対応を勧める。
- `.agents/specdojo-orchestrator.agent.md`（F-04 に挙がるが個票の入力には無い）は足していない。既存のテストが保護しないことを確かめており、プロダクトのリポジトリでは正本として task が直す対象のため。保護するかは別に判断が要る。
- cli の `lefthook.yml` が呼ぶ `tools/hook-tool.mjs`・`tools/check-evidence-secrets.mjs`・`tools/protect-main-push.mjs` など、および親の検証が読み込む `eslint.config.js`・`vitest.*.config.ts`・`.markdownlint.yaml`・`.prettierrc.yaml` は足していない。完了条件の「`tools/` を正しく直す task を必要以上に止めない」に従い、F-03・F-04 に挙がった名前に限った。
- `cli:templates/agent-skills/specdojo-exec-in-session/SKILL.md` の「主なもの」の列挙は直していない。写しの `.agents/skills/` が保護された設定で、commit の hook が写しを作り直すため。一覧の正本は実装を指しており、内容は誤りにならない。
- この変更の後、cli の `.github/instructions/`・`.devcontainer/`・`.gitattributes`・`.remarkrc.yaml`・`opencode.json`・`.github/copilot-instructions.md`・`tools/install-lefthook.mjs` を直す task は executor では `agent-config-write` で止まり、申し送りを人またはオーケストレーターが適用する運用になる。
- CHANGELOG に書く事項: 区分は Security（specdojo）。文案「agent が書き換えると hook や後の agent の動きが変わるファイルを、保護された設定に加えました。対象は `tools/specdojo-*.mjs`・`tools/install-lefthook.mjs`・`.github/instructions/`・`.github/copilot-instructions.md`・`opencode.json`・`.npmrc`・`.remarkrc.yaml`・`.gitattributes`・`.devcontainer/` です。agent がこれらを変えた run は `agent-config-write` で止まり、統合されません。起動前後の比較は `node_modules/.bin` と `node_modules/@specdojo` も見ます。導入済みのリポジトリは、`.specdojo/claude/settings.edit.json` の deny に同じ場所を足してください。」`specdojo update` でこの deny が反映されるかは確かめていないため、公開の前に確かめて案内の文を決める。
- 適用外の検証: `npm run validate:history-links`（project の package.json に `validate:history-links` の script が無い。個票には Markdown リンクを書いていない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-94X6` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch      | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ----------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-94X6` | `cli`      | `feature/day-1226-code` | `exec/prj-0001-PJR-94X6` | merged    | not applicable | `9420fc66446c38d1e066a9f81a9b4a3717a3c0b4` | 2026-12-25T23:30:20.816Z |
| `prj-0001:PJR-94X6` | `vscode`   | `develop`               | `exec/prj-0001-PJR-94X6` | unchanged | not applicable | not applicable (no changes)                | 2026-12-25T23:30:20.816Z |

<!-- markdownlint-enable MD013 -->
