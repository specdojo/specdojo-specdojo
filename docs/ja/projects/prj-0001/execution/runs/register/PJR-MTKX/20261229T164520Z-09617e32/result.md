---
specdojo:
  id: prj-0001:xer-pjr-mtkx-20261229t164520z-09617e32
  type: exec-result
  task_id: PJR-MTKX
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-MTKX/20261229T164520Z-09617e32/plan.md
  started_at: "2026-12-29T16:45:50.193Z"
  completed_at: "2026-12-29T16:56:36.505Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 無人で動かすときの推奨の環境の案（agent 用と親検証用の 2 つのコンテナ）、Dev Container の設定の例、exec 設定ガイドに足す文の案、独自の隔離の仕組みの要否の勧め（今は要らない）を個票の対応結果に書いた。変えたのは `docs/ja/projects/prj-0001/controls/project-register/pjr-mtkx-isolated-test-execution-design.md` だけである。
- 実機の試しは、executor の環境に Docker が無いため未実施で、完了条件の 3 つ目（1 件を最後まで流す、見せていないフォルダと許していない通信が止まる）は未達である。手順と合格の条件を個票に書き、作業内容の行 2（試し）と行 3（利用者の判断）は理由を付けて open のまま残した。

## 2. 変更ファイル

- なし

## 3. 申し送り

- 【未達の完了条件】実機の試しが残っている。オーケストレーターかホストが、個票の「試しの手順と、試していない範囲」の 9 項目を行い、結果の列と作業内容の行 2 を更新する。これが終わるまで項目を close しない。Linux・macOS の Docker Desktop・WSL 2・Windows・codex の構成は、どれも試していない。
- 【試しで確かめる前提】(1) `gateway_mode_ipv4: isolated` を使える Docker Engine の版。(2) Dev Container CLI の `--config` に、リポジトリの外のファイルを渡せること。(3) codex の CLI が `HTTPS_PROXY` に従うこと。どれも公式の文書だけでは確かめられなかった。
- 【利用者の判断】(1) 2 つのコンテナに分ける推奨の環境を採るか。(2) 試しに合格した後、ガイドの文を反映し、設定の例を `cli:templates/devcontainer/unattended/` の見本として配るか。(3) 独自の隔離の仕組みを今は足さないとするか。勧めは「今は要らない」で、見直すなら、親検証の起動を利用者が用意したコマンドに渡す設定を第一候補にする。(4) 例外 `nfr-sec-ex-001` を残し、代替統制を「推奨の環境と、取り込む前の分けた親検証」に、期限を見直しの条件に替えるか。
- 【配布の設定の案: 変えるところ】`init --devcontainer` の 1 コンテナの構成を、`dockerComposeFile` と `service` に替える。見せるのは専用の親フォルダ `ws/` だけにし、環境の定義は、コンテナに見せない `env/` に置く。`--add-host=host.docker.internal:host-gateway`、`gh` の volume、`initializeCommand`、`postAttachCommand`、`appPort`、`customizations`、`features` は書かない。`internal: true` の network と squid の proxy で通信を絞る。`post-create.sh`・`post-start.sh`・`prepare-agent-dirs.sh` はそのまま使う。設定のファイル 5 つの全文は、個票の「Dev Container の設定の例」にある。
- 【配布の設定の案: compose.yaml の要点】`agent`: image は typescript-node:22、networks は [closed]、`cap_drop` は `[NET_RAW]`、`HTTPS_PROXY` と `HTTP_PROXY` は <http://proxy:3128>、volumes は ../ws・worktrees・node-modules・git-config・claude。`proxy`: debian:bookworm-slim に squid を入れ、networks は [closed, outside]、`allowed-domains.txt` の宛先への 443 の CONNECT だけを通す。`verify`: `network_mode: none`、`cap_drop` は [ALL]、`no-new-privileges:true`、../ws と node-modules を読み取り専用で見せ、`app.git` の commit 済みのブランチを /tmp/work に写して typecheck と test:unit を流す。`closed` は `internal: true` と `gateway_mode_ipv4: isolated`。
- 【配布の設定の案: 通信先】claude は `api.anthropic.com` と `platform.claude.com`。準備の間だけ `registry.npmjs.org`・`claude.ai`・`downloads.claude.ai` を足し、済んだら外す。codex は `chatgpt.com` と `auth.openai.com`（API の鍵を使うなら `api.openai.com`）。親検証用のコンテナは通信なし。
- 【ガイドの案（1/2）】exec 設定ガイドの「利用者が用意する実行環境」の表の後に足す。 #### 8.2.1. 無人で動かすときの推奨の環境 無人の実行には、普段の開発用のコンテナと分けた、専用の環境を勧めます。SpecDojo が環境を作ったり、絞れているかを確かめたりはしません。利用者が用意し、最初に確かめます。 | 絞るもの | agent を動かすコンテナ | 親検証をやり直すコンテナ | | --- | --- | --- | | フォルダ | 専用の親フォルダに作った clone だけ。ホーム、普段の作業ツリー、環境の設定、Docker の socket は見せない | 同じ clone を読み取り専用で。作業は中の写しで行う | | 認証情報 | 使う provider のものだけ。無人用に分け、上限額を付ける。GitHub・npm・クラウドの認証と SSH の鍵は置かない | 何も置かない | | 通信 | 外へ出られない network に置き、許可した宛先だけを通す proxy を経由する。依存と CLI の導入が済んだら、その宛先を外す | なし |
- 【ガイドの案（2/2）】表に続ける文。 - run の中の親検証は、agent と同じコンテナで動きます。壊れを早く見つけるためのもので、隔離の代わりにはなりません。統合先を普段のリポジトリへ取り込む前に、もう 1 つのコンテナで commit 済みの内容のテストを流し、差分を確かめます。 - `git push` の宛先は、専用の親フォルダに置いた bare リポジトリにします。普段のリポジトリから fetch して取り込み、外への push は人が行います。 - 専用の親フォルダの中では、ホストから Git や npm を流しません。中の設定・hook・script は agent が書けるためです。 - provider の認証情報を環境変数で渡しません。親検証とテストの子のプロセスが、そのまま継ぐためです。 - VS Code でつなぐと、ホストの Git の認証や ssh-agent が渡ることがあります。Dev Container CLI で開きます。 使い始める前に、見せていないフォルダが読めないこと、許していない宛先と proxy を通さない通信が失敗することを、コンテナの中で確かめます。 この環境でも、agent のコンテナで動くコードは provider の認証情報を読め、許可した宛先へ送れます。検索など provider の側で動く道具も、通信の制限の外です。外から取り込んだ文書を読ませるときは、権限と上限額を絞った認証を使い、取り込む前に差分を必ず確かめます。 あわせて、同じ節の表の「手元で無人の agent を動かす」の行の末尾に「推奨の形は「無人で動かすときの推奨の環境」にあります」を足す。英語版にも同じ内容を足す。
- 作業用の下書きが worktree の `tmp/mtkx/` に残っている。削除のコマンドが許可されなかったため、worktree の片付けで消す（commit の対象外）。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの `package.json` に `validate:history-links` の script が無い）
- 人の確認が必要: `devcontainer up --workspace-folder ws/app --config env/devcontainer.json`（Docker のあるホストで、個票の 9 項目（見せていないフォルダ・許していない通信・余分な認証情報・登録簿の項目 1 件の完走・分けた親検証）を確かめる。完了条件の 3 つ目に当たる）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-MTKX` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch                              | state     | PR             | commit snapshot             | recorded at              |
| ------------------- | ---------- | ------------------ | ---------------------------------------- | --------- | -------------- | --------------------------- | ------------------------ |
| `prj-0001:PJR-MTKX` | `cli`      | `hotfix/0.23.1`    | `feature/isolated-test-execution-design` | unchanged | not applicable | not applicable (no changes) | 2026-12-29T16:57:19.987Z |
| `prj-0001:PJR-MTKX` | `vscode`   | `develop`          | `feature/isolated-test-execution-design` | unchanged | not applicable | not applicable (no changes) | 2026-12-29T16:57:19.987Z |

<!-- markdownlint-enable MD013 -->
