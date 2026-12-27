---
specdojo:
  id: prj-0001:xer-pjr-h0dq-20261227t191247z-31d0b14b
  type: exec-result
  task_id: PJR-H0DQ
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-H0DQ/20261227T191247Z-31d0b14b/plan.md
  started_at: "2026-12-27T19:15:17.564Z"
  completed_at: "2026-12-27T19:28:44.477Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- ignore 済みの手元の設定（.claude/settings.local.json、.github/copilot/ の設定）と .opencode/package.json の設定として働く部分を、agent の起動の前後の比較の対象にした。テスト・exec設定ガイド（日英）・個票の対応結果を更新した。OpenCode が書く package.json の形は実物で未確認。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`: 変更
- `cli:src/exec/agent-protected-config.ts`: 変更
- `cli:tests/src/exec/agent-protected-config.test.ts`: 変更
- `cli:tests/src/shared/provider-scaffold.test.ts`: 変更

## 3. 申し送り

- 確認が要る（`_ASSUMPTION_`）: OpenCode が起動時に書く `.opencode/package.json` は `dependencies` の `@opencode-ai/plugin` と版だけ、という形を前提にした。公式の文書に明記が無く、この環境から OpenCode を起動できないため実物で確かめていない。形が違えば OpenCode の run がすべて `agent-config-write:` で止まるため、取り込みの前に OpenCode の agent を 1 回流して止まらないことを確かめる。
- 配布する許可の設定の変更の案（今回は変えていない）: `cli:templates/claude/settings.edit.json` と、導入済みのリポジトリの `.specdojo/claude/settings.edit.json` の `permissions.deny` の、ディレクトリの行の並びに `"Edit(.github/copilot/**)"` を足す。足したら `cli:tests/src/shared/provider-scaffold.test.ts` の `runnerOnlyDirectories` から `.github/copilot/` を消す。
- 配布する許可の設定の変更の案（今回は変えていない）: `cli:templates/antigravity/settings.edit.json` の `permissions.deny` に `"write_file(.github/copilot/)"` を足す。実行時に組み立てる設定には、`PROTECTED_DIRECTORY_PREFIXES` 経由でもう入る。
- CHANGELOG に書く事項（区分: 修正）: agent が手元の設定（`.claude/settings.local.json`、`.github/copilot/settings.local.json`）に hook や許可を書くと、`.gitignore` の対象でも `agent-config-write:` で止めるようにしました。`.github/copilot/` の設定と、opencode が起動時に導入に使う `.opencode/package.json` の `scripts`・ほかの依存なども同じに止めます。人が前から置いたファイルが変わらなければ止まりません。in-place の実行の間に、同じ作業ツリーの対話の Claude Code で「今後は聞かない」を選ぶと、このファイルが変わるため止まります（PJR-H0DQ）。
- 残る注意: Copilot CLI は `.github/hooks/` の hook も読む（<https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-config-dir-reference>）。このディレクトリは保護の対象に無く、今回の範囲の外のため足していない。別の項目で足すかを決める。
- 残る注意: Claude Code 2.1.211 以降は、worktree の中で起動すると元の checkout の `.claude/settings.local.json` を読み書きする（<https://code.claude.com/docs/en/settings>）。task worktree の外のこのファイルは前後の比較の対象に無く、provider の許可と sandbox で防ぐ前提になる。
- 残る注意: `.opencode/` の lock ファイルと `node_modules/**` は比べない。人が置いた plugin や tool が読み込む package を agent が差し替えても検知しない。
- 残る注意: in-place の実行の間に、人が同じ作業ツリーで手元の設定を変えると止まる。原因を確かめて `--resume` で再開する。
- provider が書く内容の根拠: Claude Code が `.claude/settings.local.json` を書くのは、許可の確認で「今後は聞かない」を選んだときと `/config` の出力の形式だけで、どちらも対話の操作かつ設定そのもの（公式の文書）。この run（task worktree での `claude -p`）でも project と cli の worktree にこのファイルは作られていない。Copilot CLI の文書には、CLI が `.github/copilot/settings.local.json` を自動で書く場面の記載が無い。直す前のコードでの再現は実行しておらず、同じ条件のテストに置き換えた。
- 適用外の検証: `npm run validate:history-links`（project の `package.json` に `validate:history-links` の script が無い）
- 人の確認が必要: `opencode の agent を 1 回起動し、'.opencode/package.json' が書かれても 'agent-config-write:' で止まらないことを確かめる`（実物の agent CLI の起動が要るため、agent の sandbox からは流せない。取り込みの前に人かオーケストレーターが確かめる）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-H0DQ` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                                  | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | -------------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-H0DQ` | `cli`      | `feature/next-0230` | `feature/guard-ignored-agent-local-settings` | merged    | not applicable | `3d8115ef722abd65be59cb094f4b50a58f493ddb` | 2026-12-27T19:29:14.832Z |
| `prj-0001:PJR-H0DQ` | `vscode`   | `develop`           | `feature/guard-ignored-agent-local-settings` | unchanged | not applicable | not applicable (no changes)                | 2026-12-27T19:29:14.832Z |

<!-- markdownlint-enable MD013 -->
