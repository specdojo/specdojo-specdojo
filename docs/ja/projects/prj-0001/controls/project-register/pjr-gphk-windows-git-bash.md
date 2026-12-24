---
specdojo:
  id: prj-0001:pjr-gphk-windows-git-bash
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  owner: DEV
  registered_at: "2026-12-23T22:22:53Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-24T01:26:52Z"
  conclusion: Windows で agent のコマンドを Git Bash で動かし、オーケストレーターの起動と @specdojo/update の引数を直した。Windows の実機では確かめていない。CI の案と実機の手順は対応結果にある
  derived_from:
    - PJR-B2GB
---

# PJR-GPHK Windows で Git Bash を前提に、agent と CLI の起動を直す

## 1. 概要

Windows（Git Bash）で、オーケストレーターの起動、agent への引数、@specdojo/update の版の指定が崩れる不具合を直す

## 2. 入力

- 2026-12-24 に indie が、Windows は Git Bash を使う前提で直し、0.20.0 に入れると決めた

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。2026-12-24 に indie が、Windows は Git Bash を使う前提と決めた。指摘の詳しい内容は、PJR-B2GB の F05・F16 と PJR-EWG0 の No 9 にある。

- agent のコマンド（executor・reporter・試し実行・監視の診断・受信箱の仕分けなど、`shell: true` で起動する所）は、Windows では Git for Windows の `bash.exe` を明示して動かす。引数の単一引用符・コマンドの前に置く環境変数・空白を含むパスが、Linux と同じに渡る。Linux・macOS の動きは変えない。
- `bash.exe` の探し方（利用者の指定、`git` の場所からの導出、既定の導入先の順など）を 1 か所に置く。WSL の `System32\bash.exe` を選ばない。見つからなければ、`doctor` と `exec run` の開始前に、Git for Windows の導入を案内して止める。
- Git Bash のパスの自動変換（`/` で始まる引数など）で、渡す値が変わらないことを確かめるか、変わらないように防ぐ。
- `orchestrator launch` は、npm で入れた CLI（`claude.cmd` など）を既存の `platformSpawn` に通して起動する。`package.json` に足す `orch:` の script は、npm が `cmd.exe` で流しても動く形にする。改行を含む本文を shim の引数で渡さない。
- `@specdojo/update` は、Windows で `npm`・`pnpm`・`yarn` に渡す `specdojo@^<版>` と `--to` の値が変わらない。
- 日本語版の Quick Start・設定リファレンス・job のガイドの Windows の説明を、直した動きに合わせる。job の段が `cmd.exe` で動く今の決まりは変えず、agent のコマンドとの違いを書く。英語の Quick Start は PJR-AW40 で直すので変えない。
- Windows の分岐を platform を渡して確かめる単体テストがあり、`cli:.github/workflows/onboarding.yml` の Windows の job に足す確かめ方の案を対応結果に書く（workflow は保護された設定なので変えない）。実機で確かめる手順も、上から順に流せる形で対応結果に書く。
- 直したものごとに、起きることを再現するテストを先に足し（小さな一時リポジトリでよい）、直した後に通る。再現できない指摘は直さず、理由を対応結果に書く。
- 画面の文は、`output_locale` の日本語と英語の両方を言語ごとの表に足す。動きや設定が変わる所は、日本語と英語のリファレンスとガイドの両方を合わせ、英語版の `translated_from` を更新する。
- 監査の個票にない問題を見つけたら、直さずに申し送りに書く。`CHANGELOG.md` は変えない。保護された設定は変えない。CHANGELOG に書く事項は対応結果に書く。
- 整形・lint・型検査・関係する単体テストが通る。流せない検査は親の検証とオーケストレーターに任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。全件のテストと `docs:build` も validations に載せない。
- 一時ファイルを残さない（消せなかったものは、パスを申し送りに書けばよい）。

## 4. 作業内容

| No  | 作業                                              | 担当 | 状態 | メモ                                                                                              |
| --- | ------------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------------------- |
| 1   | agent のコマンドを Git Bash で動かす              | DEV  | done | 探し方と起動の組み立てを `cli:src/shared/git-bash.ts` に置き、`shell: true` の 6 か所を差し替えた |
| 2   | Git Bash が無いときに開始前に止める               | DEV  | done | `doctor` と、`exec run`・`exec resume` などのロックの取得の前に確かめる                           |
| 3   | `orchestrator launch` と `orch:` の script を直す | DEV  | done | shim を `platformSpawn` に通し、指示は `--prompt-file` で渡す                                     |
| 4   | `@specdojo/update` の引数を直す                   | DEV  | done | `npm`・`npx`・`pnpm`・`yarn` を引数を逃がして起動する                                             |
| 5   | 文書を日英で合わせる                              | DEV  | done | 英語の Quick Start は PJR-AW40 に任せて変えていない                                               |
| 6   | CI の案と実機の手順を書く                         | DEV  | done | 対応結果の「CI に足す確かめ方の案」と「実機で確かめる手順」                                       |

## 5. 対応結果

### 5.1. 実施内容

確かめたのは Linux の上だけである。Windows の実機では動かしていない。

| 指摘                                  | 直す前に起きること                                                                                           | 直した後                                                                                                | 確かめるテスト                                                                                |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| PJR-EWG0 の No 9（agent のコマンド）  | `shell: true` は Windows で `cmd.exe` になり、単一引用符・コマンドの前の環境変数・`"$(cat)"` が効かない      | Windows では Git for Windows の `bash.exe` を明示して動かす。Linux・macOS は従来の `shell: true` のまま | `cli:tests/src/shared/git-bash.test.ts`                                                       |
| PJR-B2GB の F05（オーケストレーター） | npm の shim を直接 `spawn` して起動できない。`orch:` の script の `"$(cat ...)"` が `cmd.exe` で展開されない | `PATH` の `.exe` か `.cmd` を見分け、`platformSpawn` に通す。script は `--prompt-file` を使う           | `cli:tests/src/orchestrator/launch.test.ts`、`cli:tests/src/shared/provider-scaffold.test.ts` |
| PJR-B2GB の F16（`@specdojo/update`） | `cmd.exe` が `specdojo@^<版>` の `^` を消し、`--to` の記号を解釈する                                         | 本体と同じ規則で引数を逃がす                                                                            | `cli:tests/packages/update/platform-spawn.test.ts`                                            |

- `bash.exe` は、環境変数 `SPECDOJO_GIT_BASH`、`git --exec-path` から求めた導入先、既定の導入先の順に探す。`System32` などの WSL の `bash.exe` は選ばない。指定した値が使えないときは、ほかへ移らずに止まる。
- Git Bash のパスの自動変換は、`MSYS_NO_PATHCONV`・`MSYS2_ARG_CONV_EXCL`・`MSYS2_ENV_CONV_EXCL` で止める。コマンドの文字列は環境変数で `bash.exe` に渡し、Node と MSYS の引数の読み方の違いを避ける。
- `--prompt-file` は codex と antigravity だけで使える。Linux・macOS では本文、Windows ではファイルを読むよう求める 1 行を渡す。
- 画面の文は日本語と英語の表に足した。
- 再現できずに直さなかった指摘は無い。ただし、直す前のコードに新しいテストを流して落ちることは確かめていない。直す前に起きることは、コードの読みによる。

変えた文書は次のとおり。

- 日本語と英語の両方: job のガイド、exec 設定ガイド、オーケストレーター運用ガイド、設定リファレンス、コマンドリファレンスの「導入と設定」と「オーケストレーター」。英語版の `translated_from` も更新した。
- 日本語だけ: Quick Start、`cli:docs/ja/product/040-system-design/sysd-antigravity-agent-settings.md`、`cli:templates/codex/README.md`、`cli:templates/antigravity/README.md`。
- 設定リファレンスと「導入と設定」の英語版は、この作業の前から `source_hash` が原文と違っていた。日英を読み比べて内容の差が見つからなかったため、今回の追記を訳したうえで更新した。

### 5.2. 確かめたこと

- 関係する単体テスト（git-bash・orchestrator の launch・doctor・update・provider-scaffold・platform-spawn）は 11 ファイル 164 件が通った。Windows 用に組み立てた起動を Linux の bash で動かし、引用符・環境変数・空白のパス・stdin・終了コードが変わらないことも含む。
- cli の型検査、変えたファイルの整形、変えた文書の markdownlint は通った。
- 親の検証 `cli:test-unit` で落ちた 2 件を直し、どちらも通ることを確かめた。
  - `cli:src/shared/git-bash.ts` の `git --exec-path` は、共通の `gitEnvironment()` の環境で起動する。
  - `cli:tests/src/shared/command-shape.snapshot.json` を作り直した。差は `orchestrator launch` に任意のオプション `--prompt-file <path>` を足したことだけである。Windows の npm の script で改行を含む本文を引数に渡さないために、意図して足した。既存のオプションと引数は変えておらず、安定コマンドの互換のテストは、記録を作り直す前から通っている。
- 統合先を取り込んだ後に、英語版 6 件の `source_hash` を日本語版から計算し直した。違っていたのは `cli:docs/en/specdojo/guides/exec-config-guide.md` だけで、取り込んだ変更が英語版にも入っていることを確かめてから更新した。
- cli の ESLint と全件の検査は、親の検証に任せた。

### 5.3. CI に足す確かめ方の案

`cli:.github/workflows/onboarding.yml` の `windows-git-bash` の job の最後に、次の段を足す。今ある `npm run test:unit` は Windows でも新しいテストを流し、そこでは本物の Git Bash を使う。案は動かしていない。

```yaml
- name: Check Git Bash and the orchestrator scripts
  run: |
    source_dir="$PWD"
    cd "$RUNNER_TEMP/onboarding/project"
    # agent の CLI が無いため doctor 自体は 1 で終わる。Git Bash の行だけを見る。
    npx specdojo doctor > doctor.txt || true
    grep 'Git Bash' doctor.txt | grep -F '\bin\bash.exe'
    # 引数を表示するだけの codex.cmd を置き、npm が cmd.exe で script を流す場合を確かめる。
    mkdir -p fake
    printf '@echo off\r\nnode "%%~dp0codex.js" %%*\r\n' > fake/codex.cmd
    echo 'console.log(JSON.stringify(process.argv.slice(2)))' > fake/codex.js
    npx specdojo config scaffold --provider codex
    PATH="$PWD/fake:$PATH" npm run orch:sol > orch.txt
    grep -F 'gpt-6.1-sol' orch.txt
    grep -F '.specdojo/codex/orchestrator.md' orch.txt
    # 本物の npm.cmd に ^ を含む値を渡し、変わらないことを確かめる。
    cat > range.mjs <<'EOF'
    import { spawnSync } from "node:child_process";
    import { pathToFileURL } from "node:url";
    const { platformSpawn } = await import(pathToFileURL(process.argv[2]).href);
    const s = platformSpawn("npm", ["pkg", "set", "ci.range=specdojo@^0.20.0"]);
    process.exit(spawnSync(s.command, s.args, { ...s.options, stdio: "inherit" }).status ?? 1);
    EOF
    node range.mjs "$(cygpath -w "$source_dir/packages/update/src/platform-spawn.js")"
    npm pkg get ci.range | grep -F 'specdojo@^0.20.0'
- name: Check that a wrong bash.exe stops before the run
  env:
    SPECDOJO_GIT_BASH: 'C:\Windows\System32\bash.exe'
  run: |
    cd "$RUNNER_TEMP/onboarding/project"
    if npx specdojo doctor > wrong.txt; then exit 1; fi
    grep -F 'SPECDOJO_GIT_BASH' wrong.txt
```

### 5.4. 実機で確かめる手順

Windows に Node.js・Git for Windows・Claude Code・codex を入れ、ログインを済ませてから、PowerShell で上から順に流す。`<tarball>` は、cli で `npm pack` して作ったファイルの絶対パスである。

1. 空白を含む場所に試すリポジトリを作る。

   ```powershell
   mkdir "C:\ws\my app"; cd "C:\ws\my app"
   git init; npm init -y
   npm install --save-dev "<tarball>"
   npx specdojo init --yes --no-tmux --provider claude --exec
   npx specdojo config scaffold --provider codex
   git add -A; git commit -m "setup"
   ```

2. `npx specdojo doctor` を流す。`Git Bash` の行に Git for Windows の `bin\bash.exe` が出る。
3. `$env:SPECDOJO_GIT_BASH="C:\Windows\System32\bash.exe"` とし、もう一度 `npx specdojo doctor` を流す。導入の案内が出て、`$LASTEXITCODE` が 1 になる。
4. そのまま項目を 1 件起票して `npx specdojo exec run --register <id>` を流す。agent を起動せずに同じ案内で止まる。確かめたら `Remove-Item Env:SPECDOJO_GIT_BASH` で戻す。
5. `npx specdojo exec run --register <id>` を流す。agent が起動し、`--settings` と許可したコマンドの指定が効き、対象のファイルだけが変わる。`repos` を宣言した project でも 1 件流し、プロダクトの worktree に書けることを確かめる。
6. agent に、Git Bash の中で `git status` と相対パスのファイルの読み書きを頼む。パスの変換を止めた影響が無いことを見る。
7. `npm run orch:opus` を流し、Claude Code がオーケストレーターとして始まることを確かめる。`npm run orch:sol` では、codex が `.specdojo/codex/orchestrator.md` を読んでから始まることを確かめる。
8. `npx @specdojo/update --dry-run` の後に `npx @specdojo/update` を流し、`package.json` の `specdojo` の版の指定に `^` が残ることを確かめる。この変更を含む `@specdojo/update` を公開した後に行う。公開の前は、cli の `packages/update` で `npm pack` した tarball を使う。
9. copilot か antigravity を使う場合は、長い plan の項目を 1 件流し、コマンド行の長さの上限に当たらないことを確かめる。

### 5.5. CHANGELOG に書く事項

- 修正: Windows で、agent のコマンドを Git for Windows の `bash.exe` で動かす。見つからなければ、`doctor` と `exec run` などが導入を案内して止まる。場所は `SPECDOJO_GIT_BASH` で指定できる。
- 修正: Windows で、npm で入れた agent の CLI を `orchestrator launch` から起動できる。
- 追加: `orchestrator launch --prompt-file <path>`（codex と antigravity）。
- 修正: `@specdojo/update` が、Windows で `specdojo@^<版>` と `--to` の値を変えずに渡す。
- 移行: Windows で使う利用者は、`package.json` の古い `orch:sol`・`orch:luna`・`orch:agy`・`orch:agy-neon` を消し、`config scaffold --provider <name>` を流し直す。scaffold は既存の script を上書きしない。

### 5.6. 残課題と申し送り

- Windows の実機での確認が残っている。とくに、パスの変換を止める環境変数は agent が開く Git Bash にも引き継がれるため、`/c/...` や `/tmp/...` を Windows の実行ファイルに渡す操作が失敗しうる。
- Windows のコマンド行は 32,767 文字までなので、プロンプトを引数で渡す copilot と antigravity は、長い plan で起動に失敗しうる。ガイドに書いたが、直していない。
- 監査に無い問題として、次を見つけた。直していない。
  - 本体の `platformSpawn` は拡張子の無い `claude` などを shim とみなす。`claude.exe` を入れた環境では、`doctor` などの起動の引数に余分な `^` が残りうる。
  - `orchestrator attach` の PTY の起動は、Windows の `.cmd` を通していない。
  - Windows では、時間切れのときに直接の子だけを止め、agent の子孫が残りうる。
  - Windows で git が無いとき、`doctor` が `sudo apt install git` を案内する。
- `cli:packages/update` の版は上げていない。`package.json` は保護された設定のため、リリースのときに決める。
- project の worktree に、使わなかった比較用の `tmp/gphk-compare.mjs` が残っている。削除が許可されず消せなかった。`tmp/` は commit の対象外である。

## 6. 関連ドキュメント

- [[prj-0001:pjr-b2gb-audit-0200-onboarding]]: 根拠。F05・F16。
- [[prj-0001:pjr-ewg0-audit-0200-exec-git]]: 根拠。No 9。
- [[prj-0001:pjr-aw40-i18n-english-walkthrough]]: 英語の Quick Start を直す項目。
- [[specdojo:exec-config-guide]]: 影響先。「Windows での起動」に探す順と注意を書いた。
- [[specdojo:orchestrator-operation-guide]]: 影響先。「Windows で使う」に古い script の直し方を書いた。
