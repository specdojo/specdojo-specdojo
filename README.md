# specdojo-specdojo

SpecDojo 自身を SpecDojo で開発・運用する project（prj-0001）の登録簿・実行の記録・設定です。
CLI と型（kata）の文書は specdojo-cli、VS Code の拡張は specdojo-vscode にあります。

## 1. 置き方

3 つのリポジトリを同じ親のディレクトリに並べて clone します。`.specdojo/specdojo.config.json` の `repos` が隣のリポジトリを `../specdojo-cli`・`../specdojo-vscode` で指します。

```text
specdojo-workspace/
  specdojo-specdojo/   この リポジトリ（project の記録）
  specdojo-cli/        CLI・型の文書・docs-lint・docs-site
  specdojo-vscode/     VS Code の拡張
```

## 2. 前提

- Node.js 22.17 以上と Git。Windows では `git config --global core.longpaths true` か WSL を使います（昔の実行記録に長いパスがあるため）。
- 図の検査には d2 の CLI が要ります（版は specdojo-cli の `packages/docs-site/README.md`）。
- ダッシュボードなどを projects.specdojo.org と同じ設定で手元に表示するには、`npm run docs:dev` を実行し、`http://localhost:5173/` を開きます（一覧を作り直すため数分かかります）。設定は `tools/projects-site.env` にあります。
- `exec run`・`grade run` には agent の CLI（Claude Code・Codex など）が要ります。

## 3. 使い始める

```sh
npm ci
npx specdojo register build --project prj-0001
npx specdojo exec status --project prj-0001
```

登録簿の同期ブランチが remote に無いときは、`npx specdojo register branch-push --project prj-0001 --sync register` と `--sync exec-events` で作ります。
CLI を手元で直しながら使うときは、`specdojo-cli` で `npm run build` の後、このリポジトリで `npm link ../specdojo-cli` を流します。
