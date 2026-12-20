---
specdojo:
  id: prj-0001:pjr-12wy-devcontainer-upstream-prj-0001
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-20T09:01:04Z"
---

# PJR-12WY devcontainer の雛形に、prj-0001 の起動と接続の工夫を取り込む

## 1. 概要

devcontainer scaffold の雛形に、起動ごとの置き場の準備・cron の確かめ・古い VS Code Server の停止・文書サイトのポート・host-gateway を、prj-0001 の .devcontainer から取り込む（0.19.1）。

## 2. 入力

- - indie の判断（2026-12-20）: prj-0001 の devcontainer は高速化と安定のための工夫を重ねているので、配布の原本（`devcontainer scaffold` が書く雛形）の方を、利用者にも効くものについて prj-0001 に合わせる。0.19.1 に含める。
  - 原本にすでに入っているもの: agent の CLI を公式の手順で入れる、作成時に認証の置き場の持ち主を直す、worktree と `node_modules` を named volume に置く。
  - 取り込むもの（オーケストレーターの差分の調べ）: 起動のたびの置き場の準備（prj-0001 の `.devcontainer/post-start.sh`・`prepare-agent-dirs.sh`）、接続のたびの cron の確かめ（`ensure-cron.sh`）、古い VS Code Server の残骸の停止（`kill-stale-vscode.sh`）、文書サイトのポートの固定の公開（`appPort` の 5173。`npm run docs:dev` の既定のポート）、ホストへの接続（`runArgs` の `--add-host=host.docker.internal:host-gateway`）。
  - 取り込まないもの: 複数のリポジトリを並べる構成と各リポジトリの `node_modules` の volume、自前の Dockerfile、ComfyUI・LP のポート・prj-0001 固有の拡張、`hostRequirements`（利用者の文書は小さく、12GB の宣言は小さなマシンで警告になる）、post-start の VS Code の拡張（specdojo-vscode の vsix）の入れ方。
  - 参照する prj-0001 のファイル: specdojo-specdojo の `.devcontainer/` 配下（cli の作業ツリーからは `../specdojo-specdojo/.devcontainer/`）。

## 3. 完了条件

- _TODO_: 完了と判断できる具体的な条件を記載する。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
