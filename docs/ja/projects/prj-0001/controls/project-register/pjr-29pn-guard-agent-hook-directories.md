---
specdojo:
  id: prj-0001:pjr-29pn-guard-agent-hook-directories
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-27T19:34:49Z"
  due_on: null
  completed_at: "2026-12-27T19:58:20Z"
  conclusion: 5 つの agent が hook・許可・起動するコマンドを読む場所を公式の文書で調べ、足りなかった場所を保護に加えた。配布する許可の設定への追加は案まで
  derived_from:
    - PJR-H0DQ
  commit_type: fix
  commit_scope: exec
---

# PJR-29PN agent が読む hook の置き場を、保護の対象にそろえる

## 1. 概要

Copilot CLI が読む .github/hooks/ が保護の対象に無い。5 つの agent の読む場所を調べてそろえる。

## 2. 入力

- 由来: PJR-H0DQ の対応結果の「残る注意」。Copilot CLI は `.github/hooks/` の hook も読むが、保護の対象に無い
- 根拠の文書: <https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-config-dir-reference>
- 入れる版: 0.23.0

## 3. 完了条件

- agent が `.github/hooks/` の下のファイルを作る・変える・消すと、統合と次の agent の起動の前に止まる。`.github/hooks` をリンクに替えた場合も止まる。
- 5 つの agent（claude・codex・opencode・copilot・antigravity）が、リポジトリの中から hook・許可・起動するコマンドを読む場所を公式の文書で調べ、保護の対象に無いものを一覧にする。足すものと足さない理由を対応結果に書く。
- 人が前から置いたファイルが変わらないだけなら止めない。
- テストで確かめてある。日英の実行の設定ガイドの保護の対象の説明を合わせる。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。配布する許可の設定への追加は、差分の案を対応結果に書く。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ                                                                                                                                                |
| --- | -------------------------------------- | ---- | ---- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 由来の項目の対応結果を読み、再現を試す | DEV  | done | 直す前のコードを読み、`.github/hooks/` などが一覧に無いことを確かめた。実行での再現はせず、同じ条件をテストに足した                                 |
| 2   | 直してテストを足す                     | DEV  | done | `cli:src/exec/agent-protected-config.ts`・`cli:src/exec/antigravity-session.ts` とテスト 3 件、exec設定ガイド（日英）。テストの実行は親の検証で行う |
| 3   | 対応結果にまとめる                     | DEV  | done | 下の対応結果                                                                                                                                        |

## 5. 対応結果

agent の起動の前後の比較と、統合の直前の再検査が使う保護の一覧（`cli:src/exec/agent-protected-config.ts`）を、次のとおり直した。

- `.github/hooks/` と、下の表で「足した」とした場所を保護の対象にした。作る・変える・消すと、ignore 済みでも `agent-config-write:` で止まる。人が前から置いて変わらないファイルでは止まらない。
- 保護するディレクトリと、その親（`.github`・`.agents`・`.gitlab`）をリンクかファイルに替えた場合も止める。リンク先が無いリンクも見つける。`node_modules` は、依存を共有するために人がリンクにするため除いた。
- 単独のファイルの設定（`.agents/hooks.json` など）は、親のディレクトリが前からリンクでも、リンク先の変化を見つける。
- Antigravity の実行時の許可の設定（`cli:src/exec/antigravity-session.ts`）は、保護の一覧から書き込みの拒否を組み立てるため、足した場所も拒否する。実際のディレクトリの `.github` や `.agents` の全体までは拒否しないようにした。
- exec設定ガイド（日英）の保護の対象の説明を合わせた。
- 確認: 作る・変える・消す・前からある・リンクへの差し替え・隣の対象外のファイルを、単体テストに足した。変えたファイルは Prettier で整形した。テスト・型検査・lint は executor では流しておらず、親の検証で確かめる。

### 5.1. 5 つの agent が読む場所の調べ

確かめた日は 2026-12-28。前から保護の対象だった場所は「対象」とした。

| agent       | 場所                                                                                       | 書けるもの                                                         | 扱い                                                     |
| ----------- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------ | -------------------------------------------------------- |
| claude      | `.claude/**`                                                                               | hook・許可・起動するコマンド                                       | 対象                                                     |
| claude      | `.mcp.json`                                                                                | MCP サーバーの起動。`claude -p` は確認なしで起動する               | 足した                                                   |
| claude      | 下の階層の `.claude/skills/**`                                                             | skill の `hooks` と `allowed-tools`                                | 足した                                                   |
| claude      | `.worktreeinclude`・`CLAUDE.local.md`                                                      | worktree へ写すファイルの一覧と、指示だけ                          | 足さない。hook・許可・コマンドを書けない                 |
| codex       | `.codex/**`                                                                                | `config.toml`・`hooks.json`・rules                                 | 対象                                                     |
| codex       | `.agents/plugins/marketplace.json`                                                         | plugin の入手元                                                    | 足した（`.agents/plugins/**`）                           |
| codex       | `.claude-plugin/marketplace.json`                                                          | plugin の入手元（互換の場所）                                      | 足さない。人が導入するまで動かない                       |
| opencode    | `opencode.json`・`.opencode/**`・`.claude/skills`・`.agents/skills`                        | MCP・formatter・plugin・許可                                       | 対象                                                     |
| opencode    | `opencode.jsonc`                                                                           | `opencode.json` と同じ                                             | 足した                                                   |
| opencode    | `tui.json`・`tui.jsonc`                                                                    | 対話の画面の設定                                                   | 足さない。runner は対話の画面を使わない                  |
| copilot     | `.github/copilot/**`・`.github/agents/**`・`.claude/**`・`.agents/skills/**`               | hook・agent・skill・command                                        | 対象                                                     |
| copilot     | `.github/hooks/**`                                                                         | hook                                                               | 足した                                                   |
| copilot     | `.github/mcp.json`・`.mcp.json`                                                            | MCP サーバーの起動                                                 | 足した                                                   |
| copilot     | `.github/lsp.json`                                                                         | 言語サーバーの起動                                                 | 足した                                                   |
| copilot     | `.github/extensions/**`                                                                    | Node.js で直接動く拡張（試験の機能）                               | 足した                                                   |
| copilot     | `.github/skills/**`                                                                        | skill                                                              | 足した                                                   |
| copilot     | `.vscode/mcp.json`                                                                         | VS Code の MCP の設定                                              | 足さない。CLI は読まないと文書に明記がある               |
| antigravity | `.agents/rules/**`・`.agents/skills/**`                                                    | 規則・skill                                                        | 対象                                                     |
| antigravity | `.agents/hooks.json`・`.agents/mcp_config.json`                                            | hook・MCP サーバーの起動                                           | 足した                                                   |
| antigravity | `.agents/plugins/**`・`.agents/agents/**`・`.agents/sidecars/**`                           | plugin（hook と MCP を同梱できる）・custom agent・背後のスクリプト | 足した                                                   |
| antigravity | `.agents/` の `plugins.json`・`agents.json`・`skills.json`・`rules.json`・`workflows.json` | 読む置き場の追加                                                   | 足した                                                   |
| antigravity | `.agent/**`・`_agents/**`・`_agent/**`                                                     | `.agents/` と同じ                                                  | 足した                                                   |
| antigravity | `.gemini/config.json`                                                                      | 個人用の `.agents/` の置き場の指定                                 | 足した（`.gemini/**`）                                   |
| antigravity | `.agents/` のほかのファイル                                                                | -                                                                  | 足さない。リポジトリ自身の文書（agent の正本など）を置く |

根拠にした公式の文書は次のとおり。

- claude: <https://code.claude.com/docs/en/claude-directory>、<https://code.claude.com/docs/en/mcp>、<https://code.claude.com/docs/en/skills>
- codex: <https://learn.chatgpt.com/docs/config-file/config-advanced.md>、<https://developers.openai.com/plugins/build/plugins.md>
- opencode: <https://opencode.ai/docs/config/>、<https://opencode.ai/v1/docs/config.md>、<https://opencode.ai/docs/plugins/>、<https://opencode.ai/docs/skills/>
- copilot: <https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-config-dir-reference>、<https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference>、<https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/add-lsp-servers>、<https://docs.github.com/en/copilot/tutorials/create-an-extension>
- antigravity: <https://antigravity.google/docs/hooks>、<https://antigravity.google/docs/customization-discovery/>、<https://antigravity.google/docs/cheatsheet/>

_ASSUMPTION_: 次の 2 つは文書の明記が弱く、安全な側に倒して足した。

- `.agents/sidecars/` は、cheatsheet が「`.agents/` か `~/.gemini/config/` の下」とまとめて書くだけで、作業ツリーで読むとは名指ししていない。
- `.agents/workflows.json` は、一覧のファイルのパスの扱いの説明に名前が出るだけである。

### 5.2. 配布する許可の設定の変更の案

今回は変えていない。runner の比較だけで止まる状態で、agent の側でも書き込みを拒むなら、次を足す。

`cli:templates/claude/settings.edit.json` と、導入済みのリポジトリの `.specdojo/claude/settings.edit.json` の `permissions.deny`:

```diff
       "Edit(.devcontainer/**)",
+      "Edit(.github/hooks/**)",
+      "Edit(.github/extensions/**)",
+      "Edit(.github/skills/**)",
+      "Edit(.agents/plugins/**)",
+      "Edit(.agents/agents/**)",
+      "Edit(.agents/sidecars/**)",
+      "Edit(.agent/**)",
+      "Edit(_agents/**)",
+      "Edit(_agent/**)",
+      "Edit(.gemini/**)",
       "Edit(./package.json)",
```

```diff
       "Edit(./tools/install-lefthook.mjs)",
+      "Edit(./.mcp.json)",
+      "Edit(./.github/mcp.json)",
+      "Edit(./.github/lsp.json)",
+      "Edit(./opencode.jsonc)",
+      "Edit(./.agents/hooks.json)",
+      "Edit(./.agents/mcp_config.json)",
+      "Edit(./.agents/plugins.json)",
+      "Edit(./.agents/agents.json)",
+      "Edit(./.agents/skills.json)",
+      "Edit(./.agents/rules.json)",
+      "Edit(./.agents/workflows.json)",
       "Edit(./tools/specdojo-*.mjs)",
```

足したら、`cli:tests/src/shared/provider-scaffold.test.ts` の `runnerOnly` と `runnerOnlyDirectories` から同じ名前を消す。`.github/copilot/` の案は PJR-H0DQ の対応結果にある。

`cli:templates/antigravity/settings.edit.json` は、実行時に同じ拒否が入るため、足さなくても働く。

### 5.3. CHANGELOG に書く事項

- 区分: 修正
- 文案: agent が、次に起動する agent の hook・許可・起動するコマンドを書ける場所を変えると、`agent-config-write:` で止めるようにしました。足したのは、`.github/` の `hooks/`・`extensions/`・`skills/`・`mcp.json`・`lsp.json`、`.mcp.json`、`opencode.jsonc`、`.agents/` の `plugins/`・`agents/`・`sidecars/` と `hooks.json`・`mcp_config.json` などの設定、`.agent/`・`_agents/`・`_agent/`・`.gemini/`、下の階層の `.claude/skills/` です。保護するディレクトリやその親をリンクに替えた場合も止めます。人が前から置いたファイルが変わらなければ止まりません。これらの場所を agent に編集させていたリポジトリでは、人が変更を適用する必要があります（PJR-29PN）。

### 5.4. 残る注意

- 保護するディレクトリが前からリンクのとき、リンクの差し替えは見つけるが、その下のファイルをリンク先で変えても見つけないことがある（`.claude` など、今までの対象も同じ）。
- `AGENTS.override.md`（codex）・`CLAUDE.local.md`（claude）と、下の階層の `AGENTS.md`・`CLAUDE.md` は、指示だけを書くファイルで、この項目の範囲（hook・許可・コマンド）の外のため足していない。`AGENTS.md` と同じに守るかは別に決める。
- `.mcp.json` などの差分は、止めた記録に残る。認証情報の既知の形は伏せるが、独自の名前の `env` の値は伏せない（`opencode.json` と同じ）。

## 6. 関連ドキュメント

- [[specdojo:exec-config-guide|exec設定ガイド]]
- [[prj-0001:pjr-h0dq-guard-ignored-agent-local-settings|PJR-H0DQ]]
