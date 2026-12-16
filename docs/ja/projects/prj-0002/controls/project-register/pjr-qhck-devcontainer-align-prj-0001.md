---
specdojo:
  id: prj-0002:pjr-qhck-devcontainer-align-prj-0001
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-15T23:05:45Z"
  completed_at: "2026-12-16T13:11:59Z"
  conclusion: prj-0002 の .devcontainer を prj-0001 と同じ内容に直した（packages のマウント 3 つを外し、D2 の拡張を d2lang.d2lang に替えた）
  derived_from:
    - prj-0001:PJR-DAD0
---

# PJR-QHCK dev container の設定を prj-0001 に合わせ、packages のマウントを外す

## 1. 概要

リポジトリの分割で無くなった packages への node_modules のマウント 3 つと、古い D2 拡張の ID が prj-0002 の .devcontainer に残る。prj-0002 から開いて作り直すと packages の大量の差分が再び出るため、prj-0001 の develop と同じ形に直す

## 2. 入力

- 直す点は 2 つ。devcontainer.json の mounts と prepare-workspace-volumes.sh の `PACKAGE_DIRS` から specdojo-prj-0002/packages の docs-site・docs-lint・vscode-specdojo を外す。VS Code の拡張 terrastruct.d2 を d2lang.d2lang に替える
- 手本は prj-0001 の統合ブランチ project/prj-0001/develop の .devcontainer。2026-12-16 の時点で、prj-0002 との差はこの 2 点だけ（マウントを外した commit は 859ed0a20）
- .devcontainer は保護された設定のため、変更の前に利用者の承認を得る。この起票は登録簿の変化の通知（orchestrator attach）の実地の確かめを兼ねる

## 3. 完了条件

- `.devcontainer` の内容が `project/prj-0001/develop` と一致し、`git diff` で差が出ない。
- `.devcontainer` に `specdojo-prj-0002/packages` と `terrastruct.d2` の記述が残っていない。
- `devcontainer.json` を JSONC として読み込め、`prepare-workspace-volumes.sh` が `bash -n` の構文の検査を通る。
- 同じ内容の prj-0001 の設定で動いているコンテナに、`specdojo-prj-0002/packages` へのマウントが無く、`packages/` も `git status` の差分も出ない。

## 4. 作業内容

| No  | 作業                                                                 | 担当                  | 状態 | メモ                                                             |
| --- | -------------------------------------------------------------------- | --------------------- | ---- | ---------------------------------------------------------------- |
| 1   | `.devcontainer` の 2 ファイルを prj-0001 の develop に合わせる       | specdojo-orchestrator | done | 保護された設定。利用者の承認済み（2026-12-16）。999138917 で反映 |
| 2   | 動いているコンテナで `packages` のマウントと差分が無いことを確かめる | specdojo-orchestrator | done | 対応結果に記載                                                   |

## 5. 対応結果

オーケストレーターが利用者の承認のもとで直接直した（executor は使っていない）。

- 変更（999138917、取り込みは c2d44a3c9）: `devcontainer.json` の mounts と `prepare-workspace-volumes.sh` の `PACKAGE_DIRS` から `specdojo-prj-0002/packages` の 3 つを外し、D2 の拡張を `d2lang.d2lang` に替えた。
- 確かめ（2026-12-16）: `.devcontainer` は `project/prj-0001/develop` と差が無い。古い記述は残っていない。`devcontainer.json` は JSONC として読み込め、`bash -n` も通る。
- コンテナの確かめ（2026-12-16）: 今のコンテナは、prj-0001 がマウントを外した commit（859ed0a20、06:59）の後の 07:37 に起動した。prj-0002 のマウントは `node_modules` だけで、`packages/` も git の差分も無い。
- 完了条件の 4 つ目は、初めは「prj-0002 から作り直して確かめる」としていた。普段は `specdojo-specdojo` から開くため、同じ内容の設定で動いているコンテナでの確かめに替えた（利用者の承認、2026-12-16）。

別の PC で prj-0002 を主に編集するときの使い方（起動は未確認。問題が出たら新しい項目で扱う）:

- `specdojo-specdojo` のディレクトリで `project/prj-0002/develop` を checkout し、そこから dev container を開く。`workspaceFolder` がこのディレクトリに固定されている。隣に `specdojo-cli` の clone が要る。このとき、この項目で直した prj-0002 のブランチの `.devcontainer` が使われる。
- `current_project` はブランチの共有の設定で prj-0002 になる。`.specdojo/specdojo.local.config.json` には `current_project` を書けない（specdojo 0.18.0 で `unknown key` のエラー）。
- prj-0001 へ起票する場合は、prj-0001 を別のディレクトリに用意し、その場所をローカル設定の `external_projects.prj-0001.path` に書く。共有の設定の `../specdojo-specdojo` は自分自身を指すためである。

## 6. 関連ドキュメント

- [[prj-0001:pjr-dad0-attach-e2e-check|PJR-DAD0]]（起票の元）
