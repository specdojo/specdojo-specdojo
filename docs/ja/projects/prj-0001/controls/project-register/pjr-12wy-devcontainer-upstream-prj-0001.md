---
specdojo:
  id: prj-0001:pjr-12wy-devcontainer-upstream-prj-0001
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-20T09:01:04Z"
---

# PJR-12WY devcontainer の雛形に、prj-0001 の起動と接続の工夫を取り込む

## 1. 概要

prj-0001 の devcontainer で重ねてきた起動・接続の工夫のうち、利用者にも効くものを、devcontainer scaffold の雛形に取り込む。

## 2. 入力

- - indie の判断（2026-12-20）: prj-0001 の devcontainer は高速化と安定のための工夫を重ねているので、配布の原本（`devcontainer scaffold` が書く雛形）の方を、利用者にも効くものについて prj-0001 に合わせる。0.19.1 に含める。
  - 原本にすでに入っているもの: agent の CLI を公式の手順で入れる、作成時に認証の置き場の持ち主を直す、worktree と `node_modules` を named volume に置く。
  - 取り込むもの（オーケストレーターの差分の調べ）: 起動のたびの置き場の準備（prj-0001 の `.devcontainer/post-start.sh`・`prepare-agent-dirs.sh`）、接続のたびの cron の確かめ（`ensure-cron.sh`）、古い VS Code Server の残骸の停止（`kill-stale-vscode.sh`）、文書サイトのポートの固定の公開（`appPort` の 5173。`npm run docs:dev` の既定のポート）、ホストへの接続（`runArgs` の `--add-host=host.docker.internal:host-gateway`）。
  - 取り込まないもの: 複数のリポジトリを並べる構成と各リポジトリの `node_modules` の volume、自前の Dockerfile、ComfyUI・LP のポート・prj-0001 固有の拡張、`hostRequirements`（利用者の文書は小さく、12GB の宣言は小さなマシンで警告になる）、post-start の VS Code の拡張（specdojo-vscode の vsix）の入れ方。
  - 参照する prj-0001 のファイル: specdojo-specdojo の `.devcontainer/` 配下（cli の作業ツリーからは `../specdojo-specdojo/.devcontainer/`）。

## 3. 完了条件

- `devcontainer scaffold` が書くファイル（`src/devcontainer/scaffold.ts` と `templates/devcontainer/`）に、次が入る。prj-0001 の `.devcontainer/` の同名のスクリプトを元に、prj-0001 固有の部分（specdojo-vscode の vsix、ComfyUI、決め打ちのリポジトリ名、日本語のコメントの prj-0001 の事情）を外し、利用者のリポジトリで動く形にする。
  - `postStartCommand` で毎回の起動時に、agent と git の設定の置き場（scaffold が volume にする置き場と同じ一覧）の作成・持ち主・権限を整え、`GIT_CONFIG_GLOBAL` のファイルの用意と、Dev Containers が写したホストの `~/.gitconfig` の include を行う（`prepare-agent-dirs.sh` 相当）。`post-create.sh` の同じ処理はこれを呼ぶ形にして重複させない。
  - `postAttachCommand` を、cron が動いていなければ起動する確かめ（`ensure-cron.sh` 相当）にする。cron を入れない設定では何もしない。
  - 古い VS Code Server の残骸を一覧・停止するスクリプト（`kill-stale-vscode.sh` 相当、`--dry-run`・`--list` 付き）を置き、`postAttachCommand` から呼ぶ。稼働中の接続は落とさない。
  - 文書サイトの閲覧用に `appPort` で 5173 を公開し、`portsAttributes` にラベルを付ける。`extractPublishedPorts` と SSH の設定の見本（`generateSshConfigSample`）が、このポートを扱えることを確かめる。
  - `runArgs` に `--add-host=host.docker.internal:host-gateway` を足す（既存の `--security-opt=seccomp=unconfined` は保つ）。
- 足したスクリプトは、`--preset`・`--provider`・`--editor` の組み合わせで必要なものだけが書かれ、`.specdojo/distributed-files.json` の記録と `update --files-only` の比較の対象になる。
- テスト（`tests/src/devcontainer/`）で、生成される devcontainer.json の `postStartCommand`・`postAttachCommand`・`appPort`・`runArgs` と、スクリプトが書かれることを確かめる。生成されたシェルが `bash -n` と shellcheck（入っていれば）を通る。
- devcontainer の説明の文書（`devcontainer scaffold` を説明するコマンドリファレンスとガイド）に、足した動き（起動・接続のたびに行うこと、公開するポート）を書く。
- 確かめは、足したテストと関係するテストを流す。typecheck・全体のテストは親の検証で通す。`CHANGELOG.md`・`package.json` と保護された設定は変えない。specdojo-specdojo の `.devcontainer/` は読むだけで変えない。対応結果の「CHANGELOG に書く事項」に区分と文案を書く。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ |
| --- | -------------------------------------- | ---- | ---- | ---- |
| 1   | 雛形・scaffold・テスト・文書に取り込む | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
