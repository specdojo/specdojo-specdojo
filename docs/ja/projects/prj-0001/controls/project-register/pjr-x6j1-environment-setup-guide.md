---
specdojo:
  id: prj-0001:pjr-x6j1-environment-setup-guide
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-24T22:25:24Z"
  due_on: "2027-01-05"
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

| No  | 作業                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------- | ---- | ---- | ---- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | open | -    |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | open | -    |
| 3   | 検証し、対応結果にまとめる                   | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- 今の記述: [[specdojo:quick-start-guide]] の「前提」、[[specdojo:remote-host-development-guide]]
