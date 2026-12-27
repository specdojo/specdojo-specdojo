---
specdojo:
  id: prj-0001:pjr-t9d1-default-gitignore-secrets
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: medium
  registered_at: "2026-12-27T15:10:21Z"
---

# PJR-T9D1 config init が作る .gitignore に、秘密情報と手元の設定（.env.local・.claude/settings.local.json など）の除外が入っていない

## 1. 課題内容

config init の既定の除外は SpecDojo の生成物と自身の手元の設定だけで、.env の類や agent の手元の設定を含まない。導入したばかりのリポジトリで、これらを誤って commit・push するおそれがある。

## 2. 入力

- SpecDojo 0.22.0 の `DEFAULT_GITIGNORE_PATTERNS`（dist/shared/specdojo-gitignore.js）は、`node_modules/`、.specdojo/doc-index.json、.specdojo/specdojo.local.config.json、`docs/**/generated/*` などの生成物、/.vitepress/ の生成物だけで、.env の類と agent の手元の設定を含まない。
- 例として挙げる候補は .env.local と .claude/settings.local.json（利用者 naoji の指摘）。
- 起票元の tinyshrine-specdojo では、手元で .env、`.env.*`（!.env.example）、`*.pem`、.claude/settings.local.json、`.DS_Store`、Thumbs.db、.idea/、`*.swp`、`*~`、`npm-debug.log*` を足した。`*.log` は実行の記録の executor.log を外してしまうため使わなかった。
- 除外の対象をどこまで広げるか（ほかの .env の類、Codex・OpenCode・Copilot の手元の設定、OS・エディタのファイルなど）は未定で、本家が判断する。

## 3. 影響範囲

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 関係者       | _TODO_ |

## 4. 対応方針

| 項目     | 内容   |
| -------- | ------ |
| 原因     | _TODO_ |
| 対応策   | _TODO_ |
| 依存事項 | _TODO_ |
| 完了条件 | _TODO_ |

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
