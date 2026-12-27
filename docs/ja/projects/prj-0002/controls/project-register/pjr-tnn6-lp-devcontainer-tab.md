---
specdojo:
  id: prj-0002:pjr-tnn6-lp-devcontainer-tab
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: DEV
  registered_at: "2026-12-26T08:38:46Z"
  completed_at: "2026-12-27T14:06:41Z"
  conclusion: LP の初期設定に手元の端末と Dev Container のタブを足し、Windows の実機で手順を通した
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

| No  | 作業                                          | 担当 | 状態 | メモ                                                                |
| --- | --------------------------------------------- | ---- | ---- | ------------------------------------------------------------------- |
| 1   | タブの部品を、手順の中でも使えるように直す    | DEV  | done | 入れ子にできる汎用の部品にした（69ee002）                           |
| 2   | 日英の手順と、用意するものを書く              | DEV  | done | 日英の手順と用意するものを書いた（69ee002）                         |
| 3   | 実機のホストで手順を通す                      | DEV  | done | 利用者が Windows（WSL）で通した。起動・起票・exec run・表示まで確認 |
| 4   | 検査と表示を確かめ、PJR-8JET と一緒に公開する | DEV  | done | 検査と表示は c061ab6 で確かめた。公開は close の後に承認を得て行う  |

## 5. 対応結果

- Windows での確かめ（2026-12-27、利用者が実施、specdojo 0.22.0）: WSL の端末から Dev Container（既定の recommended）を作り、`devcontainer-tmux.sh` で中の tmux に入って `npm run orch:opus` を動かした。project と統合ブランチの作成、todo と decision の起票、product のリポジトリの作成と `repos` への登録、`exec run`（Sonnet）、結果の取り込み、ブラウザでの表示まで通った。`main` には、どちらのリポジトリも最初の commit だけが残った。
- LP で直す点:
  - コンテナの中で `git config --global` の `user.name` と `user.email` を設定する手順が無く、最初の commit で止まった。
  - コンテナが公開するポートは 5173 だけなので、LP の `npm run dev`（4321）はブラウザで開けない。`npm run dev -- --host --port 5173` なら開けた。
  - 起票の会話例は「この時点では commit しません」だが、実際は統合ブランチへ commit する。
  - コンテナを作った後に `.devcontainer/devcontainer-lock.json` が未 commit で残る。
- 本体で直す点（prj-0001 へは未起票）:
  - `init` で copilot を選ぶと、導入の直後から `.devcontainer/devcontainer.json` に差分の注意が出る。適用すると Copilot の拡張が外れる。手元でも再現した。`generated-drift.js` の provider の推定に copilot が無い。
  - `specdojo-onboarding` の skill が、project の名前は設定の `name` で変えられると案内するが、`config init` は `name` を書かない。
  - `devcontainer-lock.json` の扱いと、product の開発サーバーのポートの足し方の説明が無い。
- 判断が要る点: `repos` を足した後に起動し直す案内が出なかった（起動し直さずに書き込めた）。新しいサイトの土台作りは、`package.json` が保護されているため `exec run` だけでは終わらない。
- 残り: 同じディレクトリを WSL から直接使う確かめ。

- WSL から直接使う確かめ（2026-12-27、利用者が実施、specdojo 0.22.0、Node.js 24.20.0）: コンテナを止めた後、同じディレクトリで `npm run orch:opus` を動かした。前の会話を引き継がずに状況を正しく答え、文書（`prj-overview`）と product（`tinyshrine-lp` のトップページ）の todo を、どちらも `exec run` で最後まで通した。
- 追加で見つかった本体の改善点（prj-0001 へは未起票）:
  - Dev Container を使った後、WSL から直接 `exec run` すると、`<repo>-worktrees` の持ち主が root のため EACCES で止まる。利用者が `chown` して再開した。コンテナの volume を重ねる場所として Docker が作ったと見ている。
  - `config init` が最初の人を `roles: []` で登録し、`pm-roles.yaml` も作らない。`pm-members-rulebook` は人の `roles` を 1 件以上とし、`[]` を禁じている。
  - executor が product の worktree で `npm run build` を許可されずに止まった。親の検証に `build` を足して対処した。止まった詳しい原因は未確認。
  - コンテナの時計が UTC と見られる。日付がずれた例は見ていない。
- 残り: LP の直しと公開、本体の改善点の起票。

- LP の直し（2026-12-27）: 見つかった 4 点を、日英とも specdojo-lp の `feature/split-pages` で直した（6907398）。Git の設定は注記としては載っていたため、コマンドの枠へ移した。format:check・lint:md・lint:ts・typecheck・build は成功し、幅 1280 と 375 で横のはみ出しが無いことを確かめた。
- 本体への起票（2026-12-27）: prj-0001 の PJR-HRN6（copilot の誤った差分）・PJR-T7VV（root の worktree の置き場）・PJR-CVYM（最初の人の roles）・PJR-78KN（executor の build）・PJR-BWSK（project の名前の案内）・PJR-0VMB（ガイドの補足）。上の「未起票」は、これで済んだ。
- 残り: specdojo-lp の `develop` への取り込みと公開。
- 完了の確認（2026-12-27、specdojo-orchestrator）: specdojo-lp の `develop` に取り込んだ（c061ab6）後、検査とビルドの成功と、日英の幅 1280・375 での表示を確かめた。タブはマウスとキーボードで切り替わり、外側のタブも動く。JavaScript が無効のときは両方の内容が見える。`full` の注記からスライドを外したのは、0.22.0 で `full` に含まれなくなったため（prj-0001 の PJR-DRY5）。公開は、この項目を閉じた後に承認を得て行う。

## 6. 関連ドキュメント

- [[prj-0002:pjr-8jet-lp-git-init-main]]
