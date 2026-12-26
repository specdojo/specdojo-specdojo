---
specdojo:
  id: prj-0002:pjr-tnn6-lp-devcontainer-tab
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  owner: DEV
  registered_at: "2026-12-26T08:38:46Z"
---

# PJR-TNN6 LP の初期設定に、手元の端末と Dev Container のタブを足す

## 1. 概要

LP の始め方の 2 番目の手順（初期設定する）に、手元の端末と Dev Container（推奨）のタブを日英で足す。Dev Container 側は recommended で作り、tmux に入るまでを示す

## 2. 入力

- 利用者の依頼（2026-12-26）: SpecDojo は Dev Container が推奨なので、導入して tmux で入り、npm run orch:opus を実行する流れを、初期設定の中でタブを分けて載せたい
- 利用者の承認（2026-12-26）: preset は recommended を使う。初期設定の手順は tmux に入るまでとし、npm run orch:opus は次の「オーケストレーターを起動する」に残す
- 手順の案: ホストで npx specdojo init --devcontainer、最初の commit、bash .specdojo/host/devcontainer-tmux.sh . の順。最後のスクリプトは、コンテナが無ければ devcontainer up で作り、tmux のセッションに入る。初回はコンテナの中で claude を起動してログインする
- 確認（2026-12-26、specdojo 0.21.0）: init での生成は試した。コンテナの作成・tmux への接続・コンテナの中での起動は試していない
- ホストに要るもの: Docker と Dev Container CLI（npm install -g @devcontainers/cli）。Windows では WSL 2 が要る
- 今の src/components/Tabs.astro は 1 組専用（id と文言が固定）。手順の中でも使えるように直す必要がある

## 3. 完了条件

- 日英の LP の「初期設定する」に、「手元の端末」と「Dev Container（推奨）」のタブがあり、マウスとキーボードで切り替えられる。
- JavaScript が無効のときは、両方の内容が見える。外側の「会話で始める」「コマンドで始める」のタブは、これまでどおり動く。
- Dev Container のタブは `recommended` を使い、`init` から tmux に入るまでの手順と、初回にコンテナの中でログインすることを示す。`npm run orch:opus` は次の手順に残し、重複させない。
- `full` は、スライド・ローカル LLM・定期実行も使う場合の選択肢として 1 文で触れる。
- 「始める前に用意するもの」に、Dev Container で始める場合の Docker と Dev Container CLI、Windows では WSL 2 が要ることを書く。
- 載せた手順を実機のホストで上から順に試し、tmux の中で `npm run orch:opus` が起動することを確かめる。結果を対応結果に書く。
- specdojo-lp の検査とビルドが通り、日英とも、幅の広い画面と狭い画面で表示を確かめる。`CHANGELOG.md` に書く。
- 最初の commit の位置が PJR-8JET と合っていて、PJR-8JET と同じときに公開する。

## 4. 作業内容

| No  | 作業                                          | 担当 | 状態 | メモ                                      |
| --- | --------------------------------------------- | ---- | ---- | ----------------------------------------- |
| 1   | タブの部品を、手順の中でも使えるように直す    | DEV  | done | 入れ子にできる汎用の部品にした（69ee002） |
| 2   | 日英の手順と、用意するものを書く              | DEV  | open | -                                         |
| 3   | 実機のホストで手順を通す                      | DEV  | open | ホストでの操作は利用者が行う              |
| 4   | 検査と表示を確かめ、PJR-8JET と一緒に公開する | DEV  | open | 公開はそのつど承認を得る                  |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
