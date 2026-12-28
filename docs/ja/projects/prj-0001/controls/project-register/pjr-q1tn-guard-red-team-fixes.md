---
specdojo:
  id: prj-0001:pjr-q1tn-guard-red-team-fixes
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
  registered_at: "2026-12-28T05:26:05Z"
  due_on: "2026-12-30"
  completed_at: "2026-12-28T10:34:49Z"
  conclusion: Fable の点検で見つかった守りの穴 10 件のうち、6 件を直した。共有の Git の設定、直接の依存の package の中身、lefthook の script、作業ツリーの .git の削除、.env の危ない名前、配布する設定の .git への編集である。4 件は理由と案を残した。hotfix/0.22.3 に入れた。
  derived_from:
    - PJR-WA2R
  depends_on:
    - PJR-WA2R
---

# PJR-Q1TN 守りを攻めて見つかった穴を、再現して塞ぐ

## 1. 概要

0.22.2 の守りを Fable で攻め、前の版からある穴と案内の抜けが 10 件見つかった。共有の Git の設定の filter、.env の接続先の名前、node_modules の書き換えなどを、再現してから塞ぐ。

## 2. 入力

- 入れる版は 0.22.3。main から切った hotfix/0.22.3 で直す（利用者の方針、2026-12-28: 0.23.0 は溜め、直しは 0.22.x で小刻みに出す）
- ふつうの使い方の動きを変える直しや、機能の追加になるものは 0.22.3 に入れず、0.23.0 の項目として案を残す

## 3. 完了条件

- 由来の PJR-WA2R の指摘 10 件（「直さなくてよい」の 1 件を除く）を、先に使い捨てのリポジトリで再現して、実際に起きるかを確かめてある。起きないものは、理由を書いて直さない
- 起きるものを、指摘の案を手がかりに直し、攻撃の形と、ふつうの使い方が止まらないことの両方をテストで確かめてある
- 共有の Git の設定（filter・署名の検証など）は、agent の終わりの後、ほかの Git を流す前に確かめる。`.env` の拒む名前には、agent の CLI の設定の置き場と、接続先・証明書・起動する実行ファイルを決める名前を足す。認証の値そのものを渡す名前（API の鍵など）は、今までどおり使える
- `node_modules` の中身の確かめは、親の検証と hook が起動する package に範囲を絞り、起動の前後の時間の増え方を測って書いてある。重すぎるときは直さず、残る危険をガイドに書く
- 残りの「確かめられなかったこと」（0.22.1 との差分のうち読めなかった部分）は、オーケストレーターが 2026-12-28 に読み、公開を止める問題は無かった。繰り返さない
- 移行の注意に足す文（`LEFTHOOK` で始まる名前、in-place の実行中の `.claude/settings.local.json`、copilot の PATH）を「CHANGELOG に書く事項」に書く
- 関係するガイド（日本語と英語）を直し、英語版の翻訳元のハッシュを更新してある。`CHANGELOG.md`・このリポジトリの保護された設定・文書の `status` は変えない
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                                                                                                              |
| --- | -------------------------------------------- | ---- | ---- | --------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 由来の指摘を 1 件ずつ再現する                | DEV  | done | 8 件は使い捨てのリポジトリで再現した。Copilot の 1 件は実物の CLI が要るため再現しておらず、移行の注意の 1 件は文の確認だけである |
| 2   | 起きるものを直し、テストを足す               | DEV  | done | 6 件を直した。再現に使ったテストのファイルは、残す場合分けを既存のテストへ移した後、オーケストレーターが消した                    |
| 3   | ガイドを直し、対応結果と移行の注意をまとめる | DEV  | done | exec設定ガイドの日本語と英語を直し、英語版の翻訳元のハッシュを更新した                                                            |

## 5. 対応結果

由来の指摘 10 件のうち、6 件を直し、4 件は直さずに案と文を残した。直しは specdojo-cli の作業ツリーにあり、入れる版は 0.22.3 である。

### 5.1. 指摘ごとの結果

再現は、OS の一時の置き場に作ったリポジトリと、その linked worktree で行った。番号は由来の個票の「指摘」の並びである。

| No  | 指摘                                          | 再現                                                                                                                                 | 扱い                                         |
| --- | --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------- |
| 1   | 共有の Git の設定のコマンドを指すキー         | 起きる。filter は保護対象の記録の `git status` と `git diff` で、`gpg.program` は `git stash list` で、置いたコマンドが動いた        | 直した                                       |
| 2   | `.env` の拒む名前                             | 起きる。指摘の 10 個の名前は、すべて取り込まれた                                                                                     | 直した                                       |
| 3   | `node_modules` の中身                         | 起きる。直接の依存の package の中身を書き換えても、比較に出なかった                                                                  | 直した（直接の依存に絞った）                 |
| 4   | in-place の間の `.claude/settings.local.json` | 起きる。このファイルが書かれると `agent-config-write:` の対象になる。Claude Code がいつ書くかは確かめていない                        | 直さない。移行の注意の文と 0.23.0 の案を残す |
| 5   | lefthook の script の置き場                   | 起きる。lefthook 2.2.4 で、設定を変えずに `.lefthook/pre-commit/` の script の中身を替えると動いた。設定に無い script は動かなかった | 直した                                       |
| 6   | 除外済みのフォルダの下の `.claude/skills/`    | 起きる。本体の作業ツリーの `tmp/<dir>/.claude/skills/` は比較に出なかった                                                            | 直さない。ガイドに残る範囲として書いた       |
| 7   | リポジトリの中の作業ツリーの `.git` の削除    | 起きる。削除の後も問題なしと判定し、Git は主のリポジトリを対象にした                                                                 | 直した                                       |
| 8   | Claude の edit の設定の `.git`                | 設定に拒否が無いことは確かめた。Claude Code が自前で確認にするかは、実物の CLI が要るため確かめていない                              | 直した（拒否を足すだけで、害が無い）         |
| 9   | Copilot の `specdojo` の PATH                 | 再現していない。Copilot CLI の実物と利用枠が要る                                                                                     | 直さない。移行の注意の文と 0.23.0 の案を残す |
| 10  | 移行の注意の `LEFTHOOK`                       | 変更履歴の移行の注意の例に `LEFTHOOK` が無いことを確かめた                                                                           | 文を残す（`CHANGELOG.md` は変えない）        |

### 5.2. 直したこと

場所は、specdojo-cli のリポジトリの中のパスである。

- 共有の Git の設定（指摘 1）: `src/exec/agent-git-state.ts`。agent の終わりの後、`.git` の向け直しの確かめの直後に、共有の local config と `info/attributes` を比べる。違えば `local-config`・`info` として止め、同じプロセスはその作業ツリーで Git を流さない。この確かめが流す Git は、設定と参照の一覧を読むものだけである。変化が `user.name`・`user.email` と branch の upstream だけのときは、コマンドを起動しないキーのため、今までどおりの順で止める。並行の作業（remote の追加、追跡 branch の作成など）は、今までどおり止めない。止めた理由の文は `src/exec/messages/ja.ts` と `en.ts` に足した。
- `.env`（指摘 2）: `src/shared/env-file.ts`。agent の CLI の設定の置き場（`CLAUDE_CONFIG_DIR`・`CODEX_HOME`・`OPENCODE_CONFIG`・`OPENCODE_CONFIG_DIR`・`OPENCODE_CONFIG_CONTENT`・`XDG_DATA_HOME`・`XDG_STATE_HOME`・`XDG_CACHE_HOME`）、接続先（`_BASE_URL`・`_PROXY` で終わる名前と `OPENAI_API_BASE`）、証明書（`NODE_EXTRA_CA_CERTS`・`NODE_TLS_REJECT_UNAUTHORIZED`・`SSL_CERT_FILE`・`SSL_CERT_DIR`）、起動する実行ファイル（`PUPPETEER_EXECUTABLE_PATH`）を拒む。`ANTHROPIC_API_KEY`・`GITHUB_TOKEN` などの認証の値と、`SPECDOJO_` で始まる名前は、今までどおり取り込む。
- `node_modules`（指摘 3）: `src/exec/agent-protected-config.ts`。agent の起動の前に、作業ツリーの直下の `package.json` が依存に挙げていた package の中身を、起動前後で比べる。同じ中身の入れ直しと、`node_modules/.cache` などの cache では止まらない。
- lefthook の script（指摘 5）: `.lefthook/` と `.lefthook-local/` を保護対象に足し、配布する設定（`templates/claude/settings.edit.json`・`templates/antigravity/settings.edit.json`）の拒否にも足した。
- 作業ツリーの `.git` の削除（指摘 7）: `src/shared/git-pointer.ts`。上の階層の `.git` で同じ Git ディレクトリに行き着いても、作業ツリー自身の `.git` が無ければ問題として返す。主の作業ツリーそのものは、今までどおり通る。
- Claude の edit の設定（指摘 8）: `templates/claude/settings.edit.json` の拒否に `Edit(.git/**)` と `Edit(./.git)` を足した。

テストは、攻撃の形と、ふつうの使い方が止まらないことの両方を足した。

- `tests/src/exec/agent-env-and-shared-config.integration.test.ts`: filter と `gpg.program` が、止めた理由の記録の間に動かないこと。remote の追加と追跡 branch の設定では止まらないこと。`user.name` の変更は今までどおりの記録で止まること。
- `tests/src/shared/env-file.test.ts`（新しいファイル）: 拒む名前と、取り込む名前（認証の値、`SPECDOJO_` で始まる名前、似ているだけの名前）。
- `tests/src/exec/agent-protected-config.test.ts`: 直接の依存の書き換えの検知、同じ中身の入れ直しと cache で止まらないこと、起動の前に決めた package を比べること、lefthook の script の書き換えの検知。
- `tests/src/exec/agent-git-pointer.integration.test.ts`: リポジトリの中の作業ツリーの `.git` の削除を拒むことと、主の作業ツリーが通ること。
- `tests/src/shared/provider-scaffold.test.ts`・`tests/src/exec/agent-config-allow-commands.test.ts`: 配布する設定の拒否の期待値を、足した分に合わせた。

executor が流したのは、上のテストのファイルだけである（単体 5 ファイル 391 件、結合 2 ファイル 17 件が成功）。全件のテストと lint は、親の検証で確かめる。

### 5.3. `node_modules` の比較の時間

起動前後の確認 1 回の時間を、この run の作業ツリーで 3 回ずつ測った。直しの前の値は、同じ作業ツリーで 1 回測ったものである。

| 作業ツリー   | 比べる package | 足されるファイル | 直しの前      | 直しの後        |
| ------------ | -------------- | ---------------- | ------------- | --------------- |
| specdojo-cli | 31             | 1,712            | 約 94 ミリ秒  | 130〜165 ミリ秒 |
| project      | 3              | 66               | 約 238 ミリ秒 | 193〜223 ミリ秒 |

増え方は、specdojo-cli で 1 回 40〜70 ミリ秒、project では測れる差が無い。重くないため直した。`node_modules` の全体（specdojo-cli で 12,675 ファイル、192 MB）を比べると 1 回 240〜310 ミリ秒かかるため、範囲は直接の依存に絞った。依存が持つ依存、入れ子の `package.json` の依存、cache は比べず、残る範囲としてガイドに書いた。

### 5.4. 直さなかったことと理由

- 除外済みのフォルダの下の `.claude/skills/`（指摘 6）: 省いたフォルダでディレクトリの名前だけをたどっても、時間は全部を走査するのと変わらない。[[prj-0001:pjr-9zyh-protected-config-scan-speed]] の実測では、本体の作業ツリーの `tmp/` の分が 1 回約 9 秒である。`tmp/` はほかの作業が書き込む場所で、そこに置かれたリポジトリの `.claude` で止まる誤りも起きる。残る範囲と、利用者が確かめることを、ガイドに書いた。
- in-place の間の `.claude/settings.local.json`（指摘 4）と Copilot（指摘 9）: 直しは、ふつうの使い方の動きを変えるか、配布する許可を広げるものになるため、0.22.3 には入れない。
- `.env` を runner のプロセスに取り込む経路（指摘 2 の後半）: task の作業ツリーの `.env` を読まなくする直しは、ふつうの使い方の動きを変えるため、0.22.3 には入れない。

### 5.5. CHANGELOG に書く事項

0.22.3 の節に書く。

- 修正: agent が共有の Git の設定に filter や `gpg.program` を書いても、止めた理由の記録の間にそのコマンドが動かないようにした。agent の終わりの後、ほかの Git を流す前に、共有の設定と `.git/info/attributes` を確かめる。
- 修正: `.env` から、agent の CLI の設定の置き場・接続先・証明書・検査が起動するブラウザを決める名前を取り込まない。
- 修正: agent が、直接の依存の package（`node_modules/<name>`）の中身と、lefthook の script（`.lefthook/`・`.lefthook-local/`）を変えたら止める。
- 修正: 作業ツリーの置き場をリポジトリの中にしていて、作業ツリーの `.git` が消えたとき、後のコマンドが Git を流す前に止まる。
- 修正: 配布する Claude の edit の設定で、`.git` への Edit を拒む。Claude と Antigravity の edit の設定で、`.lefthook/`・`.lefthook-local/` への書き込みを拒む。

移行の注意に足す文は、次のとおりである。

- `.env` に `CLAUDE_CONFIG_DIR`・`CODEX_HOME`・`HTTPS_PROXY`・`ANTHROPIC_BASE_URL`・`NODE_EXTRA_CA_CERTS` などを置いている場合は、`specdojo` を起動する側の環境変数へ移す。API の鍵と token は、今までどおり `.env` に置ける。
- 0.22.2 から、`.env` の `LEFTHOOK` で始まる名前（`LEFTHOOK=0` など）も取り込まない。`.env` で hook を止めていた場合は、`specdojo` を起動する側の環境変数に設定する。
- in-place の実行の間に、同じ作業ツリーで人が Claude Code を使い、`.claude/settings.local.json` が書き換わると、run は `agent-config-write:` で止まる。原因を確かめて `--resume` で再開するか、worktree の実行にする。
- Copilot で、自分で足した素の `git` の許可を外すと、agent が履歴と差分を読む手段は `specdojo git --` だけになる。`specdojo` を devDependency だけで入れているリポジトリでは、`specdojo` を PATH に置く。
- run の間に `npm update` などで直接の依存の中身が変わると、run は `agent-config-write:` で止まる。依存の更新は、run の無いときに行う。
- 配布する許可の設定（`.specdojo/claude/settings.edit.json` など）を取り込むと、`.git` と `.lefthook/`・`.lefthook-local/` の拒否が入る。取り込まなくても、runner の検知は効く。

### 5.6. 0.23.0 の項目の案

- in-place の実行のときだけ、`.claude/settings.local.json` の差分を、止める理由でなく警告にする。または、register の実行と同じく worktree の実行を既定にする。
- Copilot の配布する設定（`templates/copilot/exec-defaults-snippet.yaml` と `templates/init-exec-defaults.yaml`）に `shell(npx specdojo)` の許可を足す。足す前に、Copilot CLI の実物で、複数の語の前置きの照合と、`guarded-push` の拒否が先に効くことを確かめる。
- task の作業ツリーの `.env` を runner のプロセスに取り込まず、主の作業ツリーのものだけを読む。
- 止めた後の保護対象の記録を、Git を使わずファイルの読み取りだけで作る。今回の直しでは、共有の設定が変わった試行では保護対象の差分を記録しない。

### 5.7. 残課題

- specdojo-cli の `tmp/` に、再現の記録（`q1tn-facts.txt`）と計測の下書き（`measure-snapshot.ts`）が残る。ignore 済みで commit には入らない。
- このリポジトリの保護された設定（`.specdojo/claude/settings.edit.json` と Antigravity の設定）には、`.git` と `.lefthook/`・`.lefthook-local/` の拒否を足していない。0.22.3 の後に、配布する設定から取り込む。
- 指摘 4・8・9 の、Claude Code と Copilot CLI の側の動きは、実物の CLI が要るため確かめていない。

## 6. 関連ドキュメント

- [[prj-0001:pjr-wa2r-guard-red-team-0222]]
- [[prj-0001:pjr-9zyh-protected-config-scan-speed]]
- [[prj-0001:pjr-tcdm-guard-worktree-env-and-git-config]]
- [[specdojo:exec-config-guide]]
