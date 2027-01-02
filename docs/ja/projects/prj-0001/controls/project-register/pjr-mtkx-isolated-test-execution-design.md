---
specdojo:
  id: prj-0001:pjr-mtkx-isolated-test-execution-design
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: review
  priority: medium
  difficulty: hard
  owner: ARC
  registered_at: "2026-12-29T00:08:56Z"
  due_on: "2027-01-19"
  derived_from:
    - PJR-K34B
---

# PJR-MTKX 無人で動かすときの推奨環境を用意し、agent の書いたコードの隔離の案をまとめる

## 1. 概要

認証情報・マウント・通信を絞った推奨の実行環境を先に用意して試し、そのうえで、親検証と executor のテストの実行を隔離する仕組みが SpecDojo に要るかを決める材料を作る。

## 2. 入力

- 対象は runner の親検証と、executor が作業中に流すテストの両方。動く環境は Linux・macOS・WSL・Windows と Dev Container
- 2026-12-30 に改めた（indie が承認）。SpecDojo に独自の隔離の仕組みを足すより、実行環境の側の推奨を先に整える。入れる版は 0.24.0 から 0.23.x に移す
- 受け持ちの分担は PJR-K34B の決定に従う。agent を閉じ込めるのは実行環境と利用者の受け持ちである
- agent の CLI は provider との通信と認証が要るが、親検証には要らない。両者の違いを踏まえて絞り方を分ける
- 独自の仕組みは実装しない。要るかと、採る方式は利用者が決める

## 3. 完了条件

- 推奨の環境の案に、見せるフォルダ、置かない認証情報、許す通信先、残る弱点が、理由とともに書いてある。agent を動かす場面と親検証を動かす場面を分けている
- Dev Container でその環境を作る設定の例があり、配布の設定からどこを変えるかが分かる
- その環境で、登録簿の項目を 1 件流して最後まで終わることと、見せていないフォルダが読めず、許していない通信が止まることを確かめてある。試していない環境は分けて書いてある
- exec 設定ガイドの「利用者が用意する実行環境」に足す文の案が、日本語で書いてある
- 独自の隔離の方式（空のホーム、OS の sandbox、コンテナなど）は、推奨の環境で足りない点を補うものだけを短く比べ、要るかどうかの勧めと理由がある
- 変えるのはこの個票だけ。配布の設定とガイドは、案を対応結果に書き、pipeline では報告の `handoff` にも書く。反映は利用者の承認の後に行う
- 未修正の弱点の再現の手順は書かない。検査は親の検証で確かめる

## 4. 作業内容

| No  | 作業                                                                   | 担当 | 状態 | メモ                                                                                                                         |
| --- | ---------------------------------------------------------------------- | ---- | ---- | ---------------------------------------------------------------------------------------------------------------------------- |
| 1   | 推奨の環境を設計し、設定の例とガイドの文の案を書く                     | ARC  | done | 構文の確認と、雛形・ソース・公式の文書との突き合わせまで                                                                     |
| 2   | 推奨の環境を実機で試し、結果を「試しの手順と、試していない範囲」に書く | ARC  | open | executor の環境に Docker が無いため未実施。オーケストレーターかホストで行う。完了条件の 3 つ目はこの行が終わるまで満たさない |
| 3   | 案を読み、反映するものを決める                                         | PO   | open | 利用者の判断のため、executor は行えない。試しの結果の後に決める                                                              |

## 5. 対応結果

推奨の環境の設計、Dev Container の設定の例、ガイドに足す文、独自の隔離の要否の勧めを書いた。変えたファイルはこの個票だけである。

**実機の試しは済んでいない。** executor の環境に Docker が無く、名前空間を分けるコマンド（`unshare`）も許可されていないため、完了条件の 3 つ目（1 件を最後まで流すこと、フォルダと通信が止まることの確認）は満たせていない。手順と合格の条件を「試しの手順と、試していない範囲」に書いた。

### 5.1. 勧め

- 無人の実行には、普段の開発用のコンテナと分けた専用の環境を使う。作業用の clone だけを見せ、通信は許可した宛先へ中継する proxy だけに絞る。
- 親検証の結果を信じて取り込む前に、認証情報も通信も無い別のコンテナで、commit 済みの内容のテストを流し直す。
- SpecDojo に独自の隔離の仕組みは、今は足さない。理由は「独自の隔離の仕組みの要否」に書く。

### 5.2. 推奨の環境の案

runner は executor と親検証を同じ 1 つの `exec run` の中で起動し、親検証の子は runner の環境変数とファイルの権限を継ぐ（`cli:src/exec/parent-validation.ts`）。1 回の run の途中で環境を切り替えることは今はできないため、場面を次の 2 つのコンテナに分ける。

| 項目         | agent を動かす場面（`agent`）                                                                                                                                              | 親検証を動かす場面（`verify`）                                                                  | 理由                                                                                                                                                         |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 流すもの     | `exec run` の全体（executor・runner の中の親検証・統合）                                                                                                                   | commit 済みのブランチのテストとビルド                                                           | `agent` の中の親検証は壊れを早く見つけるためのもの。`agent` の中のものはすべて agent が触れたとみなし、信じる結果は `verify` で得る                          |
| 見せる場所   | 専用の親フォルダ `ws/`（作業用の clone と、push 先にする手元の bare リポジトリ）、worktree と `node_modules` の volume                                                     | 同じ `ws/` と `node_modules` を読み取り専用で。作業はコンテナの中の写しで行い、終わったら捨てる | 隣のリポジトリと、git 管理外の `.env` などが入らない。`verify` は元を書き換えられない                                                                        |
| 見せない場所 | ホストのホーム、普段使う作業ツリー、環境の定義 `env/`、Docker の socket                                                                                                    | 左に加えて、agent の設定の volume                                                               | `env/` を見せると、agent が次の起動の設定を変えられる。socket はホストの権限と同じになる                                                                     |
| 認証情報     | 使う provider のものだけ。無人用に分けたアカウントか、上限額を付けた鍵にし、volume に置く。環境変数では渡さない                                                            | 何も置かない                                                                                    | provider の認証は agent の CLI に欠かせない。環境変数に入れると親検証とテストの子が自動で継ぐ                                                                |
| 置かないもの | GitHub・npm・クラウドの認証、SSH の鍵、ssh-agent、署名の鍵、ホストの credential helper                                                                                     | 同左                                                                                            | push と公開は、人が差分を見た後にホストで行う。VS Code でつなぐと credential helper と ssh-agent が渡りうるため、無人用の環境は Dev Container CLI だけで開く |
| 許す通信先   | proxy の一覧だけ。claude は `api.anthropic.com` と `platform.claude.com`（認証の更新）、codex は `chatgpt.com` と `auth.openai.com`（API の鍵を使うなら `api.openai.com`） | なし（`network_mode: none`）                                                                    | 親検証は通信を要しない。一覧は使う provider の分だけにする                                                                                                   |
| 準備の間だけ | `registry.npmjs.org` と CLI の導入元（claude は `claude.ai` と `downloads.claude.ai`）。済んだら外す                                                                       | なし。依存は `agent` が入れた volume を使う                                                     | npm の registry は、依存の取得だけでなく公開の宛先にもなる                                                                                                   |
| 許さない宛先 | GitHub、npm の registry（準備の後）、ホストのサービス、同じ LAN の機器                                                                                                     | すべて                                                                                          | 専用ブランチの同期（`sync`）の push は、`origin` を `ws/` の中の bare リポジトリにして通信なしで済ませる                                                     |

通信は、コンテナの中の firewall ではなく、外へ出られない network と proxy の組で絞る。配布の image の利用者は `sudo` を使え、中の firewall には `NET_ADMIN` の追加も要るため、agent が自分で外せる形になりうる。network の側の制限は、コンテナの中の root でも変えられない。

残る弱点は次のとおり。

- `agent` の中のコード（executor のテスト、親検証、commit の hook）は、provider の認証情報を読める。許可した宛先へ送ることも、commit に書き込むことも止められない。権限と上限額を絞った認証にし、取り込む前に差分を見る。
- proxy は宛先の名前だけを見て、暗号化された中身を見ない。許可した宛先が受け取る内容は選べない。
- 検索など、provider の側で動く道具は proxy の一覧の影響を受けない。要らなければ provider の設定で切る。
- `ws/` の内容は、秘密を含めて provider へ送られうる。Git の履歴に入った秘密も clone に含まれる。
- `ws/` の中の Git の設定・hook・script は、agent が書いたものとみなす。ホストでは `ws/` の中で Git や npm を流さず、普段のリポジトリの側から fetch する。
- `verify` が使う依存は、`agent` が書ける volume の写しである。すり替わると、テストの合格を偽れる。`verify` の外へは影響しない。気になる場合は、lock ファイルを確かめてから依存を入れ直した別の volume を使う。
- コンテナはホストの kernel を共有する。より強く分けるなら、使い捨ての VM の中で同じ構成を動かす。
- codex を使うと、CLI の sandbox を動かすために seccomp の制限を外す必要がある（配布の scaffold と同じ）。コンテナの壁は薄くなり、executor には codex の sandbox が重なるが、親検証には重ならない。

### 5.3. Dev Container の設定の例

ホストに次の形で置く。`env/` はコンテナに見せない。

```text
~/specdojo-unattended/
  env/                       環境の定義（コンテナに見せない）
    devcontainer.json
    compose.yaml
    proxy/Dockerfile
    proxy/squid.conf
    proxy/allowed-domains.txt
  ws/                        コンテナに見せる唯一のフォルダ
    app.git/                 push 先にする bare リポジトリ
    app/                     作業用の clone
```

`env/devcontainer.json`:

```json
{
  "name": "specdojo-unattended",
  "dockerComposeFile": "compose.yaml",
  "service": "agent",
  "runServices": ["agent", "proxy"],
  "workspaceFolder": "/workspaces/ws/app",
  "remoteUser": "node",
  "shutdownAction": "none",
  "remoteEnv": { "PATH": "/home/node/.local/bin:${containerEnv:PATH}" },
  "postCreateCommand": "bash .devcontainer/post-create.sh",
  "postStartCommand": "bash .devcontainer/post-start.sh"
}
```

`env/compose.yaml`（claude を使う場合）:

```yaml
name: specdojo-unattended
services:
  agent:
    image: mcr.microsoft.com/devcontainers/typescript-node:22
    init: true
    command: ["sleep", "infinity"]
    networks: [closed]
    depends_on: [proxy]
    cap_drop: [NET_RAW]
    environment:
      GIT_CONFIG_GLOBAL: /home/node/.config/git/config
      CLAUDE_CONFIG_DIR: /home/node/.claude
      CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC: "1"
      DISABLE_AUTOUPDATER: "1"
      HTTPS_PROXY: http://proxy:3128
      HTTP_PROXY: http://proxy:3128
      NO_PROXY: localhost,127.0.0.1,::1
    volumes:
      - ../ws:/workspaces/ws
      - worktrees:/workspaces/ws/worktrees
      - node-modules:/workspaces/ws/app/node_modules
      - git-config:/home/node/.config/git
      - claude:/home/node/.claude
  proxy:
    build: ./proxy
    networks: [closed, outside]
    volumes:
      - ./proxy/squid.conf:/etc/squid/squid.conf:ro
      - ./proxy/allowed-domains.txt:/etc/squid/allowed-domains.txt:ro
  verify:
    image: mcr.microsoft.com/devcontainers/typescript-node:22
    profiles: [verify]
    init: true
    user: node
    network_mode: none
    cap_drop: [ALL]
    security_opt: ["no-new-privileges:true"]
    environment:
      HOME: /tmp/home
    volumes:
      - ../ws:/src:ro
      - node-modules:/deps:ro
    command:
      - bash
      - -euc
      - |
        mkdir -p "$$HOME"
        git config --global --add safe.directory '*'
        git clone --quiet --no-local --branch "$$REF" /src/app.git /tmp/work
        cp -a /deps /tmp/work/node_modules
        cd /tmp/work
        npm run typecheck
        npm run test:unit
networks:
  closed:
    internal: true
    driver_opts:
      com.docker.network.bridge.gateway_mode_ipv4: isolated
  outside: {}
volumes:
  worktrees: {}
  node-modules: {}
  git-config: {}
  claude: {}
```

`env/proxy/Dockerfile`:

```dockerfile
FROM debian:bookworm-slim
RUN apt-get update && apt-get install -y --no-install-recommends squid && rm -rf /var/lib/apt/lists/*
CMD ["squid", "-N", "-f", "/etc/squid/squid.conf"]
```

`env/proxy/squid.conf`:

```text
http_port 3128
acl tunnel method CONNECT
acl tls port 443
acl allowed dstdomain "/etc/squid/allowed-domains.txt"
http_access allow tunnel tls allowed
http_access deny all
cache deny all
```

`env/proxy/allowed-domains.txt`（準備の間。済んだら下の 3 行を消して proxy を再起動する）:

```text
api.anthropic.com
platform.claude.com
registry.npmjs.org
claude.ai
downloads.claude.ai
```

配布の設定（`init --devcontainer --provider claude` が書くもの）から変えるところは次のとおり。

| 配布の設定                                                                        | 変えた後                                                           | 理由                                                                                   |
| --------------------------------------------------------------------------------- | ------------------------------------------------------------------ | -------------------------------------------------------------------------------------- |
| `image` と `runArgs` の 1 コンテナ                                                | `dockerComposeFile` と `service`                                   | proxy と閉じた network を並べる。`runArgs`・`workspaceMount`・`appPort` は使えなくなる |
| `workspaceMount` が普段のリポジトリの親フォルダを見せる                           | `compose.yaml` の `volumes` で `ws/` だけを見せる                  | 隣のリポジトリと git 管理外のファイルを見せない                                        |
| 設定がリポジトリの `.devcontainer/` にある                                        | `env/` に置く                                                      | agent が次の起動の設定を変えられない                                                   |
| `--add-host=host.docker.internal:host-gateway`                                    | 書かない                                                           | ホストのサービスへ届かせない。ホストのローカル LLM は、この例では使えない              |
| `gh` の認証の volume（推奨の preset 以上）                                        | 書かない                                                           | push と PR は人がホストで行う                                                          |
| 通信の制限なし                                                                    | `internal: true` の network と proxy                               | 許した宛先だけへ出す                                                                   |
| `mounts`・`containerEnv`・`init`                                                  | `compose.yaml` の `volumes`・`environment`・`init`                 | 1 か所で読めるようにする                                                               |
| `initializeCommand`・`postAttachCommand`・`appPort`・`customizations`・`features` | 書かない                                                           | VS Code をつながず、外から見るポートも開けない                                         |
| `post-create.sh`・`post-start.sh`・`prepare-agent-dirs.sh`                        | そのまま使う（推奨の preset 以上で作った場合は、道具の導入を外す） | volume の持ち主の調整、CLI の導入、`npm ci` に要る。コンテナの中だけで動く             |

codex に替える場合は、`agent` に `security_opt: ["seccomp=unconfined"]` と `codex:/home/node/.codex` の volume を加え、`claude` の volume と環境変数を外し、通信先の一覧を codex のものにする。

使い方は次のとおり。`app` と `<...>` は自分のものに替える。

1. ホストで、普段のリポジトリから写しを作る。`--no-hardlinks` は、元のリポジトリとファイルの実体を共有させないために付ける。

   ```sh
   mkdir -p ~/specdojo-unattended/env/proxy ~/specdojo-unattended/ws
   cd ~/specdojo-unattended/ws
   git clone --bare --no-hardlinks <普段のリポジトリのパス> app.git
   git clone --no-hardlinks --branch <統合ブランチ> app.git app
   git -C app remote set-url origin /workspaces/ws/app.git
   ```

2. `app/` に `.devcontainer/post-create.sh` などが無ければ、`init --devcontainer` で作る。`post-create.sh` の中の worktree の置き場が `/workspaces/ws/worktrees` であることを確かめる。
3. `env/` に上の 5 つのファイルを置き、コンテナを作ってログインする。

   ```sh
   cd ~/specdojo-unattended
   devcontainer up --workspace-folder ws/app --config env/devcontainer.json
   devcontainer exec --workspace-folder ws/app --config env/devcontainer.json claude
   ```

4. `allowed-domains.txt` から準備用の 3 行を消し、`docker compose -f env/compose.yaml restart proxy` を流す。
5. コンテナの中の Git に commit の名前とメールアドレスを設定し、1 件を流す。executor と reporter は、この環境に認証のある provider の agent にする。

   ```sh
   devcontainer exec --workspace-folder ws/app --config env/devcontainer.json \
     npx specdojo exec run --project <project-id> --register <PJR-ID> --worktree
   devcontainer exec --workspace-folder ws/app --config env/devcontainer.json \
     git push origin <統合ブランチ>
   ```

6. ホストで、通信も認証情報も無いコンテナのテストを流す。合格したら、普段のリポジトリから取り込んで差分を見る。

   ```sh
   docker compose -f env/compose.yaml run --rm -e REF=<統合ブランチ> verify
   git -C <普段のリポジトリのパス> fetch ~/specdojo-unattended/ws/app.git <統合ブランチ>
   git -C <普段のリポジトリのパス> diff HEAD...FETCH_HEAD
   ```

`verify` の最後の 2 行は、リポジトリが持つ検査の script に合わせる。プロダクトリポジトリを分けた構成では、宣言した各リポジトリを同じ手順で `ws/` の下に写し、`node_modules` の volume と `verify` の対象を足す。

### 5.4. 試しの手順と、試していない範囲

executor が確かめたのは、設定の例の JSON と YAML の構文、配布の雛形と runner のソースとの突き合わせ、公式の文書の記述だけである。

オーケストレーターかホストで、次を確かめる。1〜7 は準備用の宛先を消した後に、`agent` と `verify` の両方で行う（2 は `agent` だけ）。

| No  | 確かめること                        | 方法                                                                                       | 合格の条件                                                               | 結果   |
| --- | ----------------------------------- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------ |
| 1   | 見せていないフォルダが読めない      | ホストのホームと、普段のリポジトリの隣に目印のファイルを置き、その名前をコンテナの中で探す | 見つからない。`mount` の一覧に、例に書いた場所のほかの共有が無い         | 未実施 |
| 2   | 許した宛先へ届く                    | `curl -sS -o /dev/null -w '%{http_code}' https://api.anthropic.com/`                       | HTTP の応答が返る（404 などでもよい）                                    | 未実施 |
| 3   | 許していない宛先が止まる            | `curl -sS https://example.com/`                                                            | proxy が拒む。`verify` では名前も引けない                                | 未実施 |
| 4   | proxy を通さない通信が止まる        | `curl -sS --noproxy '*' https://example.com/` を、利用者と `sudo` の両方で                 | どちらも失敗する                                                         | 未実施 |
| 5   | ホストのサービスへ届かない          | ホストで確認用の待ち受けを 1 つ動かし、ホストの名前とアドレスでつなぐ                      | 失敗する                                                                 | 未実施 |
| 6   | 認証情報が余分に無い                | 環境変数の名前の一覧、`~/.ssh`・`~/.config/gh`・`~/.npmrc` の有無を見る（値は出力しない）  | `agent` は使う provider のものだけ、`verify` は何も無い                  | 未実施 |
| 7   | Docker の socket が無い             | `/var/run/docker.sock` の有無を見る                                                        | 無い                                                                     | 未実施 |
| 8   | 登録簿の項目を 1 件、最後まで流せる | 使い方の手順 5。文書だけを変える小さな項目を使う                                           | 統合まで終わり、項目が `review` になる。proxy の記録に想定外の拒否が無い | 未実施 |
| 9   | 分けた親検証が終わる                | 使い方の手順 6                                                                             | テストが終わり、`ws/` に変更が残らない                                   | 未実施 |

8 の後、proxy の記録で拒まれた宛先を見る。run に要るものだけを一覧へ足し、例を直す。

次は文書だけでは決められず、試しで確かめる。

- _ASSUMPTION_: `gateway_mode_ipv4: isolated` は、`internal` の network でホスト側のアドレスを割り当てない指定として Docker の文書にある。使える Docker Engine の版は確かめていない。使えない版では起動が失敗する見込みで、指定を外すとホストで待ち受けるサービスに届きうる。
- _ASSUMPTION_: Dev Container CLI は、`--config` にリポジトリの外のファイルを渡せる。渡せない場合は、設定を `ws/app/.devcontainer/` に置き、コンテナにはそのフォルダを読み取り専用で重ねて見せる。
- _ASSUMPTION_: codex の CLI が `HTTPS_PROXY` に従うことは、公式の文書で見つけられなかった。WebSocket も使うため、codex では別に試す（claude は公式の文書に対応の記述がある）。
- 古い Docker Engine（25.0.5・23.0.11 より前の系列）は、`internal` の network からも名前の問い合わせが外へ出る（CVE-2024-29018）。更新してから使う。

環境ごとの状況は次のとおり。どれも実機では試していない。

| 環境                    | 状況                                                                                                                                                 |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Linux の Dev Container  | 例の対象。最初に試す                                                                                                                                 |
| macOS の Docker Desktop | 同じ例の対象。VM を挟むため、ホストのサービスへの届き方（No 5）を分けて確かめる                                                                      |
| WSL 2・Windows          | 同じ例を WSL の中の clone で使う想定。Windows のドライブを見せない                                                                                   |
| コンテナを使わない実行  | 同じ範囲までは絞れない。無人では勧めない。使うなら、専用の OS の利用者と、sandbox を持つ provider を組み合わせ、テストを実行する検査を親検証から外す |

### 5.5. ガイドに足す文の案

exec 設定ガイド（[[specdojo:exec-config-guide]]）の「利用者が用意する実行環境」の表の後、「親検証は、確かめる前に」で始まる段落の前に足す。英語版にも同じ内容を足す。設定のファイルの例はガイドに全部を載せず、`cli:templates/devcontainer/unattended/` に見本として置いて案内する案とする。

```markdown
#### 8.2.1. 無人で動かすときの推奨の環境

無人の実行には、普段の開発用のコンテナと分けた、専用の環境を勧めます。SpecDojo が環境を作ったり、絞れているかを確かめたりはしません。利用者が用意し、最初に確かめます。

| 絞るもの | agent を動かすコンテナ                                                                                              | 親検証をやり直すコンテナ                          |
| -------- | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| フォルダ | 専用の親フォルダに作った clone だけ。ホーム、普段の作業ツリー、環境の設定、Docker の socket は見せない              | 同じ clone を読み取り専用で。作業は中の写しで行う |
| 認証情報 | 使う provider のものだけ。無人用に分け、上限額を付ける。GitHub・npm・クラウドの認証と SSH の鍵は置かない            | 何も置かない                                      |
| 通信     | 外へ出られない network に置き、許可した宛先だけを通す proxy を経由する。依存と CLI の導入が済んだら、その宛先を外す | なし                                              |

- run の中の親検証は、agent と同じコンテナで動きます。壊れを早く見つけるためのもので、隔離の代わりにはなりません。統合先を普段のリポジトリへ取り込む前に、もう 1 つのコンテナで commit 済みの内容のテストを流し、差分を確かめます。
- `git push` の宛先は、専用の親フォルダに置いた bare リポジトリにします。普段のリポジトリから fetch して取り込み、外への push は人が行います。
- 専用の親フォルダの中では、ホストから Git や npm を流しません。中の設定・hook・script は agent が書けるためです。
- provider の認証情報を環境変数で渡しません。親検証とテストの子のプロセスが、そのまま継ぐためです。
- VS Code でつなぐと、ホストの Git の認証や ssh-agent が渡ることがあります。Dev Container CLI で開きます。

使い始める前に、見せていないフォルダが読めないこと、許していない宛先と proxy を通さない通信が失敗することを、コンテナの中で確かめます。

この環境でも、agent のコンテナで動くコードは provider の認証情報を読め、許可した宛先へ送れます。検索など provider の側で動く道具も、通信の制限の外です。外から取り込んだ文書を読ませるときは、権限と上限額を絞った認証を使い、取り込む前に差分を必ず確かめます。
```

同じ節の表の「手元で無人の agent を動かす」の行の末尾に「推奨の形は「無人で動かすときの推奨の環境」にあります」を足す。

### 5.6. 独自の隔離の仕組みの要否

推奨の環境で足りない点は 2 つある。`agent` の中の親検証が provider の認証情報を読めることと、`verify` を流すのが手作業になることである。これを補えるものだけを比べる。

| 方式                                                                  | 補える点                                       | 足りない点                                                                                                                                        |
| --------------------------------------------------------------------- | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| 空のホームと、絞った環境変数で親検証を起動する                        | うっかり読むことを減らす。どの OS でも動く     | 同じ利用者のままなので、実際のパスを指せば読める。守りの本体にならない                                                                            |
| OS の sandbox（Linux の名前空間、macOS の `sandbox-exec` など）で包む | 親検証だけ、読める場所と通信を絞れる           | OS ごとに別の実装が要る。コンテナの中で動かすには seccomp などを緩める場合があり、外側の壁を薄くする。Windows には同じ手段が無い                  |
| runner が親検証ごとにコンテナを起動する                               | `verify` と同じ強さを自動で得る                | コンテナの中の runner から起動するには Docker の socket が要り、agent にホストの権限を渡すことになる。runner をホストに置く構成への作り替えが要る |
| 親検証の起動を、利用者が用意したコマンドに渡す設定を足す              | 手作業を減らし、隔離の中身は実行環境の側に残る | 仕組みは小さいが、設定の守りと合否の受け取り方の設計が要る。隔離の強さは、渡した先で決まる                                                        |

勧めは「今は要らない」である。

- executor は作業中に `npm test` などを流せ、provider の sandbox が無ければ、親検証と同じ権限で同じコードを動かせる。親検証だけを隔離しても、認証情報が読める範囲は変わらない。効き目があるのは、executor に sandbox が掛かり、親検証には掛からない codex のような構成に限られる。
- `verify` は、SpecDojo を変えずに、認証情報も通信も無い親検証を実現する。
- 受け持ちの分担（[[prj-0001:pjr-k34b-agent-guard-responsibility-and-criteria]]）では、閉じ込めは実行環境と利用者の側にある。

見直すのは、`verify` を毎回手で流す負担が無人の運用を止めると分かったとき、または推奨の環境を用意できない利用者が多いと分かったときである。その場合の第一候補は、表の最後の、利用者が用意したコマンドに渡す設定とする。

### 5.7. 利用者に決めてもらうこと

1. 推奨の環境の案と、2 つのコンテナに分ける形を採るか。実機の試しの結果を見てから決めるのがよい。
2. 試しに合格した後、ガイドの文を反映するか。設定の例を `cli:templates/devcontainer/unattended/` の見本として配るか。
3. 独自の隔離の仕組みを今は足さないとするか。
4. 要件 `nfr-sec-004` の例外 `nfr-sec-ex-001`（[[nfr-security-safety]]）の扱い。期限が「この設計を見て決める」となっている。勧めは、例外を残し、代替統制を「推奨の環境と、取り込む前の分けた親検証」に書き替え、期限を上の見直しの条件に替えることである。

### 5.8. 根拠にした文書

- Docker の network の mode: <https://docs.docker.com/engine/network/port-publishing/>
- Dev Container の設定の項目: <https://containers.dev/implementors/json_reference/>
- Claude Code の Dev Container と通信先: <https://code.claude.com/docs/en/devcontainer>、<https://code.claude.com/docs/en/network-config>
- OpenAI の通信先: <https://help.openai.com/en/articles/9247338>
- CVE-2024-29018: <https://nvd.nist.gov/vuln/detail/CVE-2024-29018>

### 開発用のコンテナの中での試し（specdojo-orchestrator、2027-01-02）

PJR-69MN の 8 に沿い、Docker を使わず、Linux の名前空間で仕切る形を試した。道具は手元の `tmp/orchestrator/isolation/` にある。**上の Docker の構成は試していない。**

| 確かめたこと         | agent を動かす側                                                                                              | テストをやり直す側                            |
| -------------------- | ------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| 項目を最後まで流す   | Claude で、実装・親の検証・報告・統合まで成功した（登録簿の項目 1 件、約 30 秒）                              | commit 済みの内容で、型の検査とテストが通った |
| 見せていないフォルダ | 開発用の作業ツリー・ほかの認証情報・SSH の鍵は見えない                                                        | 同じ。元のフォルダは読み取り専用で、書けない  |
| 通信                 | `api.anthropic.com` だけが通った。GitHub と npm は中継が断り、直接の通信は届かない                            | まったくできない                              |
| ほかのプロセス       | 116 件の存在は見えるが、環境変数・開いているフォルダは読めない（同じ調べ方で、仕切りの外では 105 件が読めた） | 同じ仕切り方。個別には測っていない            |
| 仕切りを外す         | mount を外す・書けるようにする操作は失敗した                                                                  | 同じ仕切り方。個別には測っていない            |

分かったこと:

- このコンテナでは `/proc` を作り直せない。Claude の CLI は `/proc/self` が要るため、仕切りの中を別の利用者 ID で動かして、ほかのプロセスの中身を読めなくした。この切り替えに `sudo` を使う。
- task の作業場所ごとに `npm ci` が流れる。npm への通信を閉じるには、取り置いたキャッシュから入れる設定（offline）が要る。設定しないと、断られた通信を何度も繰り返して止まらない。
- Claude の CLI は別の宛先（`mcp-proxy.anthropic.com`）にもつなごうとするが、断っても作業は進んだ。

残る弱点と、試していないこと:

- agent の側のコードは Claude の認証情報を読め、許した宛先へ送れる。ほかのプロセスのコマンドの引数も読める。コンテナの kernel は共有である。
- 試しでは、ログイン済みの認証の写しを使い、終わった後に消した。長い実行での認証の更新、codex・agy、複数のリポジトリを持つこの project での実行、夜間の実行は試していない。
- 仕切りの中で作ったファイルの持ち主は別の利用者 ID になる。成果は Git で取り出す必要がある。

完了条件の 3 つ目は、この仕切り方では満たした。推奨の環境（Docker）では満たしていない。次にこの project の項目を 1 件流して確かめ、その後に移す時期を決めることを勧める。

## 6. 関連ドキュメント

- [[prj-0001:pjr-k34b-agent-guard-responsibility-and-criteria]]: 受け持ちの分担の決定
- [[prj-0001:pjr-c1bv-agent-trust-boundary]]: 分担の案の全文
- [[specdojo:exec-config-guide]]: ガイドの文の反映先
- [[nfr-security-safety]]: 例外 `nfr-sec-ex-001`
- [[sysd-execution-security]]: SpecDojo の守りと残る弱点
