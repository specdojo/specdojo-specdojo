# specdojo-specdojo

SpecDojo の各 project の登録簿・実行の記録・設定を管理するリポジトリです。
CLI と型（kata）の文書は specdojo-cli、VS Code の拡張は specdojo-vscode にあります。

## 1. ブランチ

`main` には、どの project でも使う設定だけを置きます。project の文書と登録簿は、project ごとのブランチにあります。

| ブランチ                   | 中身                                           |
| -------------------------- | ---------------------------------------------- |
| `main`                     | 共通の設定（agent の定義・検査・開発環境など） |
| `project/prj-0000/develop` | プログラムの統括                               |
| `project/prj-0001/develop` | SpecDojo 本体（CLI・型・拡張）の開発           |
| `project/prj-0002/develop` | 紹介サイト                                     |
| `project/prj-0003/develop` | プレゼンテーション資料                         |
| `project/prj-0004/develop` | ローカル LLM のベンチ                          |
| `project/prj-0005/develop` | 競合・普及・開発の履歴の調査                   |

- 新しい project は `main` から切ります。`git switch -c project/<project-id>/develop main` の後に `npx specdojo config init --project <project-id>` を流します。
- 共通の設定は `main` から切ったブランチで直し、`main` へ取り込んだ後、各 project の `develop` へ merge します。
- project の `develop` を `main` へ取り込みません。project の文書が、ほかの project へ広がるためです。

## 2. 置き方

プロダクトのリポジトリと、project ごとの作業ツリーを、同じ親のディレクトリに並べます。`.specdojo/specdojo.config.json` の `repos` が、隣のリポジトリを相対パスで指します。

## 3. 前提

- Node.js 22.17 以上と Git。Windows では `git config --global core.longpaths true` か WSL を使います。
- 図の検査には d2 の CLI が要ります（版は specdojo-cli の `packages/docs-site/README.md`）。
- `exec run`・`grade run` には agent の CLI（Claude Code・Codex など）が要ります。

## 4. 使い始める

```sh
git switch project/<project-id>/develop
npm ci
npx specdojo register build --project <project-id>
npx specdojo exec status --project <project-id>
```

CLI を手元で直しながら使うときは、`specdojo-cli` で `npm run build` の後、このリポジトリで `npm link ../specdojo-cli` を流します。
