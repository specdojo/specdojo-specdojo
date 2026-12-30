---
specdojo:
  id: prj-0002:pjr-66sz-upgrade-specdojo-0-20-0
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: DEV
  registered_at: "2026-12-24T13:04:33Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-25T15:07:54Z"
  conclusion: specdojo を 0.20.0、docs-lint を 0.9.0 に上げ、承認を得た配布の写し 24 件を取り込んだ。devcontainer.json は prj-0001 とそろえるため残した
---

# PJR-66SZ prj-0002 の specdojo を 0.20.0 に上げる

## 1. 概要

prj-0002 が使う specdojo は 0.19.1 である。0.20.0 の移行の注意を確かめて版を上げ、配布の写しの差分を取り込む

## 2. 入力

- 2026-12-24 の時点で package.json は specdojo ^0.19.1・@specdojo/docs-lint ^0.7.2。npm の最新は specdojo 0.20.0 で、変更履歴は docs-lint を 0.9.0 としている

## 3. 完了条件

- prj-0002 のリポジトリの `specdojo` が 0.20.0、`@specdojo/docs-lint` が 0.9.0 になり、`npx specdojo --version` が 0.20.0 を示す。
- 0.20.0 の変更履歴の「移行の注意」を 1 件ずつ、prj-0002 に当たるかを確かめ、結果と対応を個票の対応結果に書く。
- `npx specdojo update --files-only` の差分を利用者に示し、承認を得たものだけを取り込む。prj-0002 で手を入れたファイルを黙って上書きしない。
- 言語の設定（`output_locale`・`kata_locale`）は足さず、日本語のままにする。
- `npx specdojo doctor`・`npx specdojo exec validate --project prj-0002`・`npm run lint:md` が、更新の前と比べて新しいエラーを出さない。
- `package.json` は executor が変えられないため、orchestrator が `feature/prj-0002/<topic>` で直し、利用者の承認を得て commit する。

## 4. 作業内容

| No  | 作業                                 | 担当                  | 状態 | メモ                               |
| --- | ------------------------------------ | --------------------- | ---- | ---------------------------------- |
| 1   | 移行の注意と配布の写しの差分を調べる | specdojo-orchestrator | done | 移行の注意 12 件と差分 25 件を確認 |
| 2   | 版を上げ、承認を得た写しを取り込む   | specdojo-orchestrator | done | 24 件を取り込み、1 件を残した      |
| 3   | 検査を流して確かめる                 | specdojo-orchestrator | done | 取り込みの後も成功                 |

## 5. 対応結果

2026-12-26、`feature/prj-0002/specdojo-0-20-0`（321eea909）で更新し、利用者の承認を得て `project/prj-0002/develop` へ取り込んだ（e02ae3f10）。push はしていない。

- 版: `specdojo` は 0.20.0、`@specdojo/docs-lint` は 0.9.0。lock で変わったのもこの 2 つだけ。
- 配布の写し: 差分 25 件を利用者に示し、承認を得た 24 件を 0.20.0 の版にした。`.devcontainer/kill-stale-vscode.sh` は「残す」としていたが、prj-0001 が 0.20.0 の版になったため合わせた。
- 残した写し: `.devcontainer/devcontainer.json`。prj-0001 と同じ開発環境に保つ決定のため、理由を `.specdojo/distributed-files.json` に記録した。
- 言語の設定（`output_locale`・`kata_locale`）は足していない。
- 検査: 更新の前と取り込みの後に `doctor`・`exec validate`・`lint:md`・`lint:fm` を流し、どれも成功した。`update --files-only` は「見直しは不要」、`notice apply --dry-run` は「起票するものは無い」を示した。

移行の注意 12 件の確認結果:

| 注意                                                      | 当たるか   | 理由・対応                   |
| --------------------------------------------------------- | ---------- | ---------------------------- |
| カタログの規模の変更                                      | 当たらない | カタログを使っていない       |
| `schedule build` の依存のエラー                           | 当たらない | schedule を使っていない      |
| `yaml-schema --modeline`・`history-links` の 0 件のエラー | 当たらない | script で使っていない        |
| `trace`・`grade` の読めないカタログ                       | 当たらない | カタログを使っていない       |
| 旧形式の `test-docs generate`                             | 当たらない | 使っていない                 |
| 予約の列の `--if-busy skip`                               | 当たらない | 予約の列を使っていない       |
| `doctor` の起動の CLI の確認                              | 対応不要   | 使う CLI がすべてある        |
| `repos` の project の git 2.38 以上                       | 対応不要   | git は 2.53                  |
| `init` の画面の言語                                       | 当たらない | 導入済みで `init` を流さない |
| `.gitattributes` の `*` の行                              | 対応不要   | `*` の行はすでに先頭にある   |
| Windows の codex・antigravity の script                   | 当たらない | Windows で使っていない       |
| 配布の本文・skill・スクリプトの変更                       | 当たる     | 上の写しの取り込みで対応した |

残課題: `orch:agy`・`orch:sol` が読む `.agents/specdojo-orchestrator.agent.md` は更新の対象外で古い。prj-0001 の PJR-AJ6A で両方をそろえる。

追記（2026-12-26）: `.devcontainer/devcontainer.json` の雛形には作業フォルダのパスが入るため、一時の worktree で記録した「残す」は主 checkout で一致せず、見直しの注意が残った。主 checkout で記録し直して解消した。雛形そのものは 0.19.1 から変わっておらず、このファイルが差分に出たのは worktree で調べたためだった。

## 6. 関連ドキュメント

- prj-0001 の PJR-AJ6A（指示書を配布の版にそろえる）
- `package.json`、`.specdojo/distributed-files.json`
