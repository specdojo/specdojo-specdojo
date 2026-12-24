---
specdojo:
  id: prj-0001:pjr-x6j1-environment-setup-guide
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-24T22:25:24Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-24T23:52:12Z"
  conclusion: 環境ごとの前準備を、上から順に進める「環境の準備ガイド」（日英）に分けた
  commit_type: docs
  commit_scope: guides
---

# PJR-X6J1 Windows・WSL・macOS・Linux・Dev Container の前準備の手順を、独立したガイドにする

## 1. 概要

Git・Node.js・agent の CLI・Dev Container CLI などの入れ方がクイックスタートの表に詰まっているため、環境ごとに上から順に実行できるガイドに分ける

## 2. 入力

- 2026-12-25 に indie が、Windows・WSL・Mac・Linux・Dev Container で SpecDojo を実行するための前準備（Git・Node.js・Claude・Dev Container CLI などの導入）の手順を、どこかに書くとよいと提案した
- 公式の手順（2026-12-25 に確認、<https://code.claude.com/docs/en/setup>）: Claude Code は macOS・Linux・WSL では `curl -fsSL https://claude.ai/install.sh | bash`、Windows の PowerShell では `irm https://claude.ai/install.ps1 | iex` が推奨。npm は `npm install -g @anthropic-ai/claude-code@latest` で、sudo は使わない。確かめは `claude --version`。Windows では Git for Windows を入れると Bash の道具が使える。sandbox は WSL 2 で使え、Windows のネイティブと WSL 1 では使えない
- 公式の手順（2026-12-25 に確認、<https://learn.microsoft.com/en-us/windows/wsl/install>）: WSL は Windows 10 2004 以降か Windows 11 で、管理者の PowerShell から `wsl --install` を流して再起動する。既定は Ubuntu と WSL 2。版は `wsl -l -v` で確かめる
- 公式の手順（2026-12-25 に確認、<https://github.com/devcontainers/cli>）: Dev Container CLI は `npm install -g @devcontainers/cli`（Python と C/C++ のビルドの道具が要る）か、Linux・macOS では導入スクリプト。確かめは `devcontainer --version`
- cli の変更は feature/post-0200-fixes-2 に入れる

## 3. 完了条件

- `cli:docs/ja/specdojo/guides/` に環境の準備のガイド（`environment-setup-guide.md`）がある。初めて使う人が、自分の環境の節だけを上から順に実行すれば、`npx specdojo init` を流せる状態になる。
- 冒頭に、どの環境を選ぶかの短い案内がある（Windows は WSL と Git Bash の違い、Dev Container が向く場合）。
- macOS・Linux・WSL・Windows（Git Bash）・Dev Container の節があり、それぞれに、前提、導入のコマンド、確かめるコマンドと期待する結果、つまずきやすい所がある。扱う道具は、Git、Node.js と npm（22.17 以上）、agent の CLI、必要なときだけの tmux・Docker・Dev Container CLI である。
- コマンドは、どの端末（PowerShell・Git Bash・WSL の中・ホスト・コンテナの中）で打つかが分かる。管理者の権限や再起動が要る所を示す。
- どの環境にも共通の、Git の名前とメール、agent のログイン、`npx specdojo doctor` での確かめは、1 か所にまとめて各節から参照する。
- 導入のコマンドは、入力に挙げた公式の手順に合う。入力に無いもの（nvm・Homebrew・Docker・codex・OpenCode など）は、今の文書にある書き方か公式のページへのリンクにとどめ、確かめていないコマンドを新しく書かない。公式の手順を確かめた日を書く。
- 実機で確かめていない環境は、そのことが分かる。
- クイックスタートガイドの「前提」は、最低要件の要約と新しいガイドへの参照に縮め、同じ手順を二重に書かない。「使う環境のパターン」と「Windows と Git Bash で使う」は、SpecDojo の使い方として残すものと移すものを分け、情報を失わない。クイックスタートの節を参照しているほかの文書も合わせる。
- `cli:README.md` の OS ごとの準備の案内が、新しいガイドを指す。ガイドの一覧や索引があれば、そこにも載る。
- 英語版（`cli:docs/en/` の同じ位置）も作り、`translated_from` がある。`index stale-translations` で古い翻訳が 0 件になる。
- `CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」の小節に、区分と行の文案を書く。
- 保護された設定の変更が要るときは、書き換えずに案を対応結果に書く。`doctor` や `init` の案内の文から新しいガイドを指すとよい所があれば、変えずに対応結果に挙げる。
- 変えた範囲の整形・lint と、関係する単体テストが通る。全件のテストは親の検証で、`docs:build` と採点は統合の後にオーケストレーターが確かめる。

- Dev Container CLI の導入は `npm install -g @devcontainers/cli` の 1 行を基本に書く。公式の README は Python と C/C++ のビルドの道具が要るとするが、2026-12-25 に Linux（arm64）で 0.93.0 を入れて確かめたところ、依存は 0 件で、ビルドは走らなかった。入力にある「ビルドの道具が要る」は前提として書かず、必要な Node.js は 22.12 以上なので SpecDojo の最低要件で足りる。npm で入らないときの代わりとして、Linux・macOS の公式の導入スクリプトのページを案内する。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                                                                            |
| --- | -------------------------------------------- | ---- | ---- | ----------------------------------------------------------------------------------------------- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | 公式の手順、`doctor` の検査、クイックスタートを参照する文書を確かめ、移すものと残すものを分けた |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | done | 新しいガイドとクイックスタート、参照元、サイドバー、README を日英で直した。テストの変更は無い   |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | 整形と markdownlint は通過。ほかの lint と単体テストは親の検証で確かめる                        |

## 5. 対応結果

### 5.1. 実施内容

- `cli:docs/ja/specdojo/guides/environment-setup-guide.md` と英語版を作った。環境の選び方、macOS・Linux・WSL・Windows（Git Bash）・Dev Container の章、共通の設定と確かめ（Git の名前とメール、agent の CLI とログイン、`doctor`）からなる。
- クイックスタートガイドの「前提」を、最低要件の要約と新しいガイドへの参照に縮めた。
- クイックスタートから移したもの: OS ごとの導入の表、Git の名前とメール、agent の CLI の導入とログイン、長いパス（Git と Windows の設定）と `core.autocrlf` の設定、WSL で `/mnt/c` を避ける理由。
- クイックスタートに残したもの: `init` のオプションとコンテナ・tmux への入り方、`.gitattributes`、`cmd.exe` と `bash.exe` での起動、sandbox の確かめ、clone 先を浅くする案内と実行記録のパスの目安。
- 参照を合わせたもの: plan/result ライフサイクルガイド、常時稼働ホスト運用ガイド、CLI コマンドリファレンス（導入と設定）の関連ガイド。全体概要ガイド・型の入口・日英の文書の入口・文書サイトのサイドバー・`README.md`・`README.ja.md` に新しいガイドを載せた。
- 公式の手順は、Claude Code・WSL・Dev Container CLI のページを 2026-12-25 に読み直し、入力のコマンドと合うことを確かめた。npm 12 で Claude Code の導入が途中で終わる件も公式のページにあったため、直し方へのリンクを足した。

### 5.2. 確かめたこと

- 変えた文書とサイドバーに Prettier を流した。変えた Markdown の全件で markdownlint の違反は無かった。
- `index stale-translations` は、467 件のうち古いもの 0 件だった。
- 新しいガイドの手順は、どの環境でも上から通して実機で確かめていない。ガイドにもそう書いた。`doctor` は、Linux のコンテナの中で specdojo 0.20.0 で流し、最後の行が書いたとおりになることを確かめた。

### 5.3. CHANGELOG に書く事項

- 区分: 変更
- 文案: 環境ごとの前準備（Git・Node.js・agent の CLI・tmux・Docker・Dev Container CLI の導入と確かめ）を、新しい「環境の準備ガイド」に分けました。macOS・Linux・WSL・Windows（Git Bash）・Dev Container の章を上から順に進めると、`npx specdojo init` を流せる状態になります。Quick Start ガイドの「前提」は、最低要件の要約とこのガイドへの参照に縮めました（PJR-X6J1）。

### 5.4. 申し送り

- `doctor` と `init` の案内から新しいガイドを指すとよい所（変えていない）: `src/doctor/doctor.ts` の `installHint` と Node.js・agent の CLI・Dev Container CLI の不足の案内、`src/shared/messages/` の `agentCli.install`・`doctor.install.*`、`src/init/messages/` の `environment.doctor`。`[NG]` があるときに、`docsSiteUrl("guides/environment-setup-guide", locale)` を最後に 1 行出す形がよい。
- `init` は tmux 込みの Dev Container で `npx specdojo doctor --devcontainer --tmux` を案内するが、この検査はホストの tmux が無いと `[NG]` になる。配布するスクリプトは tmux をコンテナの中で動かすため、ホストの tmux は要らない。`src/init/environment.ts` の `doctorFlags` か `doctor` の判定を直すとよい。
- `README.md` のリンク先（`docs.specdojo.org` の新しいガイド）は、文書サイトを公開するまで開けない。README を npm で出す前に、サイトを公開する。
- サイドバーは `packages/docs-site` にあるため、利用リポジトリの文書サイトに載せるには `@specdojo/docs-site` の公開が要る。
- クイックスタートガイド（日本語）の `status` は `ready` のまま変えていない。本文を変えたため、見直しと採点が要る。
- 保護された設定の変更は無い。
- `docs:build` と採点は、統合の後にオーケストレーターが確かめる。

## 6. 関連ドキュメント

- 今の記述: [[specdojo:quick-start-guide]] の「前提」、[[specdojo:remote-host-development-guide]]
