---
specdojo:
  id: prj-0001:pjr-t9d1-default-gitignore-env-local
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: medium
  owner: DEV
  registered_at: "2026-12-27T15:10:21Z"
  completed_at: "2026-12-27T18:22:31Z"
  conclusion: config init と init が .gitignore に、秘密情報と agent の手元の設定の除外も足すようにした。利用者が前から書いた行の効き方は変わらない
---

# PJR-T9D1 config init が作る .gitignore に、秘密情報と手元の設定（.env.local・.claude/settings.local.json など）の除外が入っていない

## 1. 課題内容

config init の既定の除外は SpecDojo の生成物と自身の手元の設定だけで、.env の類や agent の手元の設定を含まない。導入したばかりのリポジトリで、これらを誤って commit・push するおそれがある。

## 2. 入力

- SpecDojo 0.22.0 の `DEFAULT_GITIGNORE_PATTERNS`（dist/shared/specdojo-gitignore.js）は、`node_modules/`、.specdojo/doc-index.json、.specdojo/specdojo.local.config.json、`docs/**/generated/*` などの生成物、/.vitepress/ の生成物だけで、.env の類と agent の手元の設定を含まない。
- 例として挙げる候補は .env.local と .claude/settings.local.json（利用者 naoji の指摘）。
- 起票元の tinyshrine-specdojo では、手元で .env、`.env.*`（!.env.example）、`*.pem`、.claude/settings.local.json、`.DS_Store`、Thumbs.db、.idea/、`*.swp`、`*~`、`npm-debug.log*` を足した。`*.log` は実行の記録の executor.log を外してしまうため使わなかった。
- 除外の対象をどこまで広げるか（ほかの .env の類、Codex・OpenCode・Copilot の手元の設定、OS・エディタのファイルなど）は未定で、本家が判断する。
- 仕分け（2026-12-28、specdojo-orchestrator）: 優先度の案は medium（今は medium）。理由: 受け付けた。秘密情報（.env の類）と agent の手元の設定に絞って除外へ足す。OS とエディタのファイルは足さない。0.23.0 で直す。

- 公式の文書の調べ（オーケストレーター、2026-12-28）
  - Claude Code: `.claude/settings.local.json` は個人用で、手で作ったときは自分で `.gitignore` に足すよう書いてある（<https://code.claude.com/docs/en/settings>）
  - GitHub Copilot CLI: `.github/copilot/settings.local.json` は個人の上書き用で、`.gitignore` に足すよう書いてある（<https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-config-dir-reference>）
  - Codex・OpenCode: 検索の範囲では、commit しない前提の project 内の個人用のファイルは見つからなかった（<https://developers.openai.com/codex/config-basic>、<https://opencode.ai/docs/config/>）。無いと言い切れるほどは調べていない
  - agy（Antigravity）: 調べていない。根拠が見つからなければ足さない
- この結果から、agent の手元の設定として足すのは上の 2 つとする。executor が外部の文書を読めないときは、この調べを根拠に使ってよい

## 3. 影響範囲

| 観点         | 影響                                                                           |
| ------------ | ------------------------------------------------------------------------------ |
| スコープ     | `cli:src/shared/specdojo-gitignore.ts` の既定の除外と、それを説明する文書      |
| スケジュール | 0.23.0 の項目に足す                                                            |
| コスト       | 小さい                                                                         |
| 品質         | 導入した直後のリポジトリで、秘密情報や手元だけの設定を commit するおそれが減る |
| 関係者       | `config init`・`init` を使うすべての利用者                                     |

## 4. 対応方針

| 項目     | 内容                                                                                                                                                                                                          |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 原因     | 既定の除外は、SpecDojo の生成物と SpecDojo 自身の手元の設定だけを対象にしてきた                                                                                                                               |
| 対応策   | 秘密情報と、SpecDojo が扱う agent の手元だけの設定に絞って足す。OS とエディタのファイル（`.DS_Store`・`.idea/` など）は利用者ごとに違うため足さない。`*.log` は実行の記録の `executor.log` を外すため足さない |
| 依存事項 | 0.23.0 で直す（cli の `develop`）。新しく導入する人の `.gitignore` の中身が変わるため、パッチには入れない                                                                                                     |
| 完了条件 | 下の一覧                                                                                                                                                                                                      |

完了条件:

- `config init` と `init` が作る・足す `.gitignore` に、`.env`・`.env.*`・`!.env.example`・`.claude/settings.local.json` が入る。
- Codex・OpenCode・Copilot・agy に、commit しない前提の手元の設定のファイルがあるかを公式の文書で調べ、あるものだけを足す。根拠の URL を対応結果に書く。
- 利用者の `.gitignore` に同じ意味の行や、打ち消す行（`!.env` など）がすでにあるときに、利用者の行の効き方を変えない。
- すでに commit 済みのファイルには効かないことを、導入の説明かコマンドリファレンスに書いてある。日本語版と英語版の両方を直す。
- 空のリポジトリ、既存の `.gitignore` があるリポジトリの両方で、`git check-ignore` で除外されることと、`.env.example`・`executor.log` が除外されないことをテストで確かめてある。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 5. 対応結果

`config init` と `init` が `.gitignore` に `.env`、`.env.*`、`!.env.example`、`.claude/settings.local.json`、`.github/copilot/settings.local.json` を足すようにした（`cli:src/shared/specdojo-gitignore.ts`）。

- この 5 行は、利用者の行より前に置く。git は後の行を優先するため、`!.env` や `.env*` などの利用者の行の効き方は変わらない。生成物の行は、今までどおり末尾に足す。`**/.env` のような同じ意味の行があれば足さない。
- 画面の文言（日英）、テスト、snapshot を直した。commit 済みのファイルに効かないことは、コマンドリファレンスの `config init`（日英）に書いた。設定リファレンス（日英）の既定の行の説明も直した。
- 確認: `specdojo-gitignore`・`specdojo-config-command`・`shared-locale`・`local-config`・`config-setup-guidance` のテスト 85 件が通った。空のリポジトリと既存の `.gitignore` があるリポジトリで `git check-ignore` を使い、`.env.example` と `executor.log` が除外されないことを確かめた。型検査・全件のテスト・lint は親の検証で確かめる。

### 5.1. agent の手元の設定の調べ

| agent              | 結果                                                                                                             | 根拠                                                                                                          |
| ------------------ | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Claude Code        | `.claude/settings.local.json` を足した                                                                           | <https://code.claude.com/docs/en/settings>（起票後の調べ）                                                    |
| GitHub Copilot CLI | `.github/copilot/settings.local.json` を足した                                                                   | <https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-config-dir-reference>（起票後の調べ） |
| Codex              | commit しない前提の project 内のファイルは見つからず、足さない                                                   | <https://developers.openai.com/codex/config-basic>                                                            |
| OpenCode           | 同上                                                                                                             | <https://opencode.ai/docs/config/>                                                                            |
| agy（Antigravity） | project 内の設定は `.agents/` の hooks・MCP・plugin だけで、個人用や commit しないという記載は無いため、足さない | <https://antigravity.google/docs/cli-settings>                                                                |

### 5.2. CHANGELOG に書く事項

- 区分: 変更
- 文案: `config init` と `init` が、`.gitignore` に秘密情報と手元の設定の除外（`.env`、`.env.*`、`!.env.example`、`.claude/settings.local.json`、`.github/copilot/settings.local.json`）も足すようにしました。利用者の行の働きを変えないように、前からある行より前に置きます。導入済みのリポジトリでは `config init` を流し直すと足されます。`.env.production` のような `.env.*` のファイルを commit して共有する場合は、`.gitignore` の末尾に `!<path>` の行を足してください。すでに commit したファイルには効きません（PJR-T9D1）。

### 5.3. 残る注意

- `.claude/settings.local.json` が gitignore の対象になると、実行時の保護（`cli:src/exec/agent-protected-config.ts`）は、agent によるこのファイルの変更を違反にしない。これは ignore 済みのときの既存の動きで、今回は変えていない。
- `!.*` のような広い打ち消しの行が利用者の `.gitignore` にあると、利用者の行が優先されるため、足した行は効かない。

## 6. 関連ドキュメント

- [[specdojo:command-reference-setup|CLIコマンドリファレンス（導入・設定）]]
- [[specdojo:specdojo-config-reference|SpecDojo設定リファレンス]]
