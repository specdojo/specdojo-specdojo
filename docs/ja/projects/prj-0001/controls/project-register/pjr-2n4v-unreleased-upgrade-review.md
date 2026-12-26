---
specdojo:
  id: prj-0001:pjr-2n4v-unreleased-upgrade-review
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: hard
  owner: QA
  registered_at: "2026-12-26T13:50:32Z"
  due_on: "2027-01-05"
  block_reason: "executor reported incomplete: 実物での更新の試行は 1 件もできなかった。executor の sandbox が mkdir・mktemp・git init・作業ツリーの外への cd・npm pack・今の統合先の版の CLI の起動を拒むため。公開版 0.21.0 と cli の build の差分とソースを読み、問題 8 件（中 3・低 5、すべて動かしていない…"
  commit_type: docs
  commit_scope: release
---

# PJR-2N4V 0.21.0 からの更新を、公開の前に実物で試す

## 1. 概要

公開済みの版で作った環境を次の版へ更新し、壊れる所と手で行うことを調べる

## 2. 入力

- indie が 2026-12-26 夜に、朝まで自律的に進めることを任せた。その範囲でオーケストレーターが起票した

## 3. 完了条件

- 公開済みの 0.21.0 で作った環境（日本語・英語、Dev Container の preset の 3 種、`develop` で始めたものと `main` で始めたもの、sync の有無）を、今の統合先の版へ更新したときの動きを試してある。
- `update` の案内と差分、`doctor`、`exec validate`、`register` の記帳、`orchestrator brief` が、更新の前後で壊れないことを確かめてある。
- 利用者が手で行うことの一覧と、変更履歴の「移行の注意」に足りないものを書いてある。
- 忖度なしに評価する。問題は 1 件ずつ、重さ・場所・起きる条件・確かめ方（コードを読んだ、動かした）・直し方のお勧めを表に書く。確かめていない見込みは、そう書く。問題が無い所を無理に挙げない。
- 直しは行わない。個票のほかのファイルは変えない。起票の候補を、重い順に書く（起票はしない）。
- 動かして確かめるときは、一時のリポジトリだけを使う。push・公開・利用者の設定の変更はしない。

## 4. 作業内容

| No  | 作業                             | 担当 | 状態 | メモ |
| --- | -------------------------------- | ---- | ---- | ---- |
| 1   | 差分と根拠を集める               | QA   | done |      |
| 2   | 確かめて、問題を重い順にまとめる | QA   | open |      |
| 3   | 対応結果に書く                   | QA   | open |      |

## 5. 対応結果

### 5.1. 結論

完了条件のうち、実物で試す 2 件（環境の組み合わせでの更新、`update`・`doctor`・`exec validate`・`register` の記帳・`orchestrator brief` の前後の確かめ）は満たしていない。一時のリポジトリを作る操作が executor の sandbox で拒まれ、今の統合先の版の CLI も起動できなかった。下の問題は、すべて「コードを読んだ」だけの結果で、動かして確かめたものは無い。

### 5.2. 行ったこと

- 公開版 0.21.0 は、プロジェクトの `node_modules/specdojo`（`package-lock.json` の取得元が npm の `specdojo-0.21.0.tgz`）を使った。
- 今の統合先の版は、cli の作業ツリーで `npm run build` を流して `dist` を作った（`dist` は Git の管理外）。
- 2 つの `dist` と `templates` を `diff` で比べ、差のあった所のうち更新にかかわるもの（`update`、Dev Container の生成、保護された設定、agent の環境の入口、`orchestrator brief`、hook の道具）のソースを読んだ。
- 0.21.0 の `--help`（`init`・`update`・`config scaffold`）だけを流した。プロジェクトのリポジトリを読み書きするコマンドは流していない。

### 5.3. 試せなかった範囲

| 完了条件の項目                                                                  | 状態   | 理由                                                                                 |
| ------------------------------------------------------------------------------- | ------ | ------------------------------------------------------------------------------------ |
| 日本語・英語、preset 3 種、`develop`・`main` 始まり、sync の有無での更新        | 未実施 | 一時のリポジトリを作れない（`mkdir`・`mktemp`・`git init`・外への `cd` が拒まれる）  |
| `update` の案内と差分                                                           | 未実施 | 上と同じ。`update --to <tarball>` に渡す tarball も作れない（`npm pack` が拒まれる） |
| `doctor`・`exec validate`・`register` の記帳・`orchestrator brief` の前後の比較 | 未実施 | 上と同じ。今の統合先の版の CLI は起動も拒まれる                                      |
| 手で行うことの一覧、「移行の注意」に足りないもの                                | 一部   | コードと変更履歴を読んだ分だけ。実物で出る差分は見ていない                           |

### 5.4. 見つけた問題

確かめ方はすべて「コードを読んだ」で、動かしていない。重さは読んだ範囲での見立てである。

| No  | 重さ | 場所                                                                          | 起きる条件                                                                                                                                                               | 内容                                                                                                                                                                                                                                                                  | 直し方のお勧め                                                                                                                                         |
| --- | ---- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | 中   | `cli:src/orchestrator/brief.ts`（段階 1 の案内）                              | 0.21.0 で `develop` など `main` でないブランチに `init` の結果を commit し、手元に `main` があり、統合ブランチをまだ作っておらず、`integration_branch` の設定が無い      | 案内が `git switch -c <統合ブランチ> main` になる。手元に `main` があるかだけを見て、今のブランチの commit が `main` に入っているかは見ない。`main` に `init` の commit が無ければ、設定の無いブランチへ切り替わる見込み                                              | 今のブランチが `main` のとき、または HEAD が `main` に含まれるときだけ `main` を起点にする。それ以外は今の commit を起点にする                         |
| 2   | 中   | `cli:src/exec/agent-protected-config.ts`、`cli:CHANGELOG.md` の「移行の注意」 | agent に `.github/instructions/`・`.devcontainer/`・`opencode.json`・`.npmrc`・`.remarkrc.yaml`・`.gitattributes`・`tools/specdojo-*.mjs` を直させる task を持つ project | 更新の後、その run は `agent-config-write` で止まる。「移行の注意」は claude の設定の更新だけを書き、こうした task を人が行う必要があることを書いていない。agent が `npm install` で `node_modules/.bin` を変える task も止まる見込み（比較の判定までは読んでいない） | 「移行の注意」に、対象の場所を agent に直させている task は人が行うことと、更新の前に走っていた run を再開すると止まりうることを足す                   |
| 3   | 中   | `cli:src/shared/agent-role.ts`、`cli:CHANGELOG.md` の「移行の注意」           | project 独自の指示や skill で、executor・reporter に `register add`・`exec complete`・`deliverable scaffold` などを流させている                                          | agent の環境では、一覧に無いコマンドが終了コード 1 で拒まれる。「変更」には書いてあるが、「移行の注意」に無い。配布する plan の雛形は、人向けの雛形のほかに拒まれるコマンドを書いていないことを確かめた                                                               | 「移行の注意」に 1 行足し、通るコマンドの一覧の場所を示す                                                                                              |
| 4   | 低   | `cli:src/update/generated-drift.ts`、`cli:CHANGELOG.md` の「移行の注意」      | `lefthook.yml` を使わず、GitHub Actions の workflow だけで `tools/specdojo-evidence-scan.mjs` を使っている                                                               | `update --files-only` はこのファイルを `lefthook.yml` のある環境でしか比べない。「移行の注意」の `config scaffold --lefthook --force` は hook を使う人向けで、CI だけの人は古い検査のまま残る。前の版からの作りで、今回の退行ではない                                 | 「移行の注意」に CI だけの場合の更新（`config scaffold --github-actions --force`）を足す。`github-actions` の比較にもこのファイルを加える              |
| 5   | 低   | `cli:CHANGELOG.md` の「移行の注意」（PJR-7FAS）                               | hook を使っている                                                                                                                                                        | `update --files-only` が `tools/specdojo-evidence-scan.mjs` の差分を出すのに、`--force` 付きの作り直しだけを案内している。`--force` が手で直した `lefthook.yml` を上書きするかは読んでいない                                                                          | `update --files-only` で取り込めることを先に書く                                                                                                       |
| 6   | 低   | `cli:CHANGELOG.md` の「変更」「移行の注意」（PJR-26KJ）                       | `recommended` を使っている                                                                                                                                               | `recommended` に足した道具の一覧に ripgrep が無い。0.21.0 では ripgrep も `full` だけに入っていた                                                                                                                                                                     | 一覧に ripgrep を足す                                                                                                                                  |
| 7   | 低   | 0.21.0 の `dist/update/generated-drift.js`、`cli:CHANGELOG.md`                | 同じリポジトリを、更新した環境と 0.21.0 のままの環境で使う                                                                                                               | 0.21.0 は shellcheck の有無で `full` を見分ける。新しい `recommended` を取り込んだ後に 0.21.0 で `update --files-only` を流すと、`full` とみなして Ollama・cron・Slidev を足す差分を出す見込み                                                                        | 版をそろえる注意（今は「不具合修正」の PJR-B8M4 にだけある）を「移行の注意」へ移し、この場合も書く                                                     |
| 8   | 低   | `cli:templates/notices/`、`cli:packages/update/src/plan.js`                   | `npx specdojo update` で上げる                                                                                                                                           | この版のお知らせ（notice）が無く、計画には導入と配った写しの確かめしか出ない。「移行の注意」の 10 件は変更履歴を読まないと分からない。お知らせを足さないのが意図かは分からない                                                                                        | 人が行う段のあるもの（`routine validate`、credential helper）をお知らせにするか、`update` の最後に変更履歴の「移行の注意」を読むよう案内するかを決める |

読んだ範囲で問題が無かった所は次のとおり。

- 0.21.0 の `full` の環境は、新しい判定（gh の mount と Ollama と cron）でも `full` と見分けられ、Slidev の拡張を外す差分も出ない作りである。
- 0.21.0 で記録した「残す」判断は、前のハッシュも有効として読む作りである。

### 5.5. 利用者が手で行うこと

変更履歴の「移行の注意」の 10 件に加えて、読んだ範囲では次が要る。実物で出る案内と差分は見ていないため、この一覧は足りない見込みがある。

- 保護された場所（問題 2 の場所）を agent に直させている task を、人が行う形に変える。
- executor・reporter に書き込みのコマンドを流させている独自の指示を直す（問題 3）。
- CI だけで実行記録の検査を使っている場合は、`tools/specdojo-evidence-scan.mjs` を自分で更新する（問題 4）。
- 同じリポジトリを使う環境の版をそろえる（問題 7、PJR-B8M4）。
- `develop` で始めて統合ブランチをまだ作っていない場合は、`orchestrator brief` の案内の起点を確かめてから流す（問題 1）。

### 5.6. 起票の候補

重い順に書く。起票はしていない。

1. この個票の実物での試行をやり直す。executor の sandbox ではできないため、人かオーケストレーターがホストで行うか、一時のリポジトリを作れる権限で流し直す。
2. `orchestrator brief` の段階 1 の起点を、今のブランチと `main` の関係を見て決める（問題 1）。
3. 変更履歴の「移行の注意」を足す・直す（問題 2・3・4・5・6・7）。
4. `update --files-only` の `github-actions` の比較に `tools/specdojo-evidence-scan.mjs` を加える（問題 4）。
5. この版のお知らせを足すか、`update` から「移行の注意」へ導くかを決める（問題 8）。

### 5.7. やり直すときの手順の案

- cli の統合先で `npm pack` を流し、tarball を作る。
- 一時のディレクトリに `git init` したリポジトリを作り、`npm install -D specdojo@0.21.0` の後に `npx specdojo init --yes` を、言語・preset・始めるブランチ・sync の組み合わせで流して commit する。
- 各リポジトリで、0.21.0 の `doctor`・`exec validate`・`register add`・`orchestrator brief` の出力を控える。
- `npx specdojo update --to <tarball> --dry-run` と `npx specdojo update --to <tarball>` を流し、案内と `update --files-only` の差分を控える。
- 同じ 4 つのコマンドを流し、前の出力と比べる。問題 1・2・3・7 は、その条件の環境を作って確かめる。

### 5.8. 残課題

- 実物での試行（上の手順）。
- cli の作業ツリーに、確かめのために作った `dist` が残っている。Git の管理外で、commit には入らない。

### 5.9. オーケストレーターが実物で足した確認（2026-12-27）

executor の権限では作れなかった使い捨てのリポジトリで、npm の 0.21.0 で作った環境を、統合先の先端（`cf87386f`）を `npm pack` したものへ更新した。

| 環境                                                                | 更新で差分が出たファイル                                                                                 | 結果             |
| ------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | ---------------- |
| 日本語・`develop`・`recommended`                                    | `.specdojo/claude/settings.edit.json`、`.devcontainer/devcontainer.json`、`.devcontainer/post-create.sh` | 前後で壊れない   |
| 英語・`main`・`full`・`--slidev`・`--lefthook`・`--github-actions`  | `.specdojo/claude/settings.edit.json`、`tools/specdojo-evidence-scan.mjs`                                | 前後で壊れない   |
| 日本語・`main`・`minimal`・`--github-actions`                       | `.specdojo/claude/settings.edit.json` だけ                                                               | 問題 4 を再現    |
| 英語・`develop`・`recommended`・`--lefthook`                        | 上の 1 行目の 3 つと `tools/specdojo-evidence-scan.mjs`                                                  | 前後で壊れない   |
| 日本語・`main`・sync あり（手元の bare リポジトリを remote にした） | `.specdojo/claude/settings.edit.json`                                                                    | 前後で記帳できた |

- はじめの 4 つでは、`doctor`・`exec validate`・`orchestrator brief`・`register build` の出力を前後で比べた。違いは、配布ファイルの差分の案内と、統合ブランチの作成の案内だけだった。
- sync ありでは、更新の前後に `register add --commit` を 1 件ずつ流し、どちらも専用ブランチへ送られ、`register branch-merge` で取り込めた。
- 問題 1 は再現した。`main` に最初の commit だけがあり、`develop` で `init` した環境では、案内の `git switch -c project/prj-0001/develop main` に従うと `.specdojo` の無いブランチへ切り替わる。
- 利用者が手で行うことの一覧（5.5）に、差分の面で足すものは無かった。
- 組み合わせの総当たりはしていない。問題 2・3・7 は、その条件の環境を作っていない。
- 試す中で見つけた軽い点: remote の URL が相対パスだと、専用の作業ツリーから見て場所がずれ、`register branch-push` が失敗する。手元の bare リポジトリを使う場合だけに起きる。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
