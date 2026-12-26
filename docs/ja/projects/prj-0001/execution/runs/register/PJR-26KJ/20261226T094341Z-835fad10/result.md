---
specdojo:
  id: prj-0001:xer-pjr-26kj-20261226t094341z-835fad10
  type: exec-result
  task_id: PJR-26KJ
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-26KJ/20261226T094341Z-835fad10/plan.md
  started_at: "2026-12-26T09:43:49.823Z"
  completed_at: "2026-12-26T09:52:38.571Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- fd・fzf・yq・shellcheck・shfmt と fd のリンクを recommended に入れ、full は Slidev の拡張・Ollama 接続・cron を足す構成にした。update の preset の判定は shellcheck に頼らず、gh の volume と、Slidev・Ollama・cron の 3 つがそろうかで行う。テスト、日英のコマンドリファレンス、個票を更新した。単体テスト・型検査・lint は executor では未実行で、親の検証で確かめる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference-setup.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-setup.md`: 変更
- `cli:src/devcontainer/scaffold.ts`: 変更
- `cli:src/update/generated-drift.ts`: 変更
- `cli:tests/src/devcontainer/scaffold.test.ts`: 変更
- `cli:tests/src/update/generated-drift.test.ts`: 変更

## 3. 申し送り

- CHANGELOG に書く事項（変更）: Dev Container の `recommended` の preset に fd・fzf・yq・shellcheck・shfmt を足しました。`full` は `recommended` に Slidev の拡張・Ollama 接続・cron を足す構成になります。`minimal` と `full` の生成物は変わりません。`update` は、`full` かどうかを shellcheck の有無ではなく、Slidev の拡張・Ollama 接続・cron がそろっているかで判定します（PJR-26KJ）。
- CHANGELOG に書く事項（移行の注意）: `recommended` の Dev Container を使っている場合は、`npx specdojo update --files-only` で `.devcontainer/devcontainer.json`（apt の package の一覧）と `.devcontainer/post-create.sh`（`fd` のリンク）に差分が出ます。取り込むときは両方を `y` で更新し、コンテナを作り直してください。約 50 MB 増えます。手で直した箇所があるファイルは、差分を見て必要な行だけを足してください。要らない場合は `k` で残す理由を記録できます（PJR-26KJ）。
- 判定の制約: `full` から Ollama か cron を外した写しは `recommended` とみなし、Slidev の拡張を外す差分が出る。0.4.3〜0.4.5 の `full` は Slidev の拡張を持たないため、`recommended` に Ollama と cron を足したものとみなす（ほかの構成は保つ）。
- 人の確認: `recommended` でコンテナを作り、`fd --version` が動くことを確かめる。
- 保護された設定の変更: なし。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に validate:history-links の script が無い）
- 人の確認が必要: `recommended の Dev Container を作成し、コンテナ内で fd --version を実行する`（コンテナの作成はホスト側の操作のため、人が 5 つの道具の導入と fd の起動を確かめる）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-26KJ` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch         | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | -------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-26KJ` | `cli`      | `feature/completion-rules` | `exec/prj-0001-PJR-26KJ` | merged    | not applicable | `d9cabeb8abf6f8b6667bd2ba868e441fd3813b60` | 2026-12-26T09:53:16.408Z |
| `prj-0001:PJR-26KJ` | `vscode`   | `develop`                  | `exec/prj-0001-PJR-26KJ` | unchanged | not applicable | not applicable (no changes)                | 2026-12-26T09:53:16.408Z |

<!-- markdownlint-enable MD013 -->
