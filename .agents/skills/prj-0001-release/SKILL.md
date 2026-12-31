---
name: prj-0001-release
description: パッケージ specdojo（prj-0001）の新しい版を公開するリリースの手順。リリースの todo を起票・実行するときに使う。CHANGELOG の事項の集め方、版の更新、検査、specdojo update の修正要否の確認、npm pack と WSL での導入確認、develop への取り込み、利用者による PR・タグ・npm stage の承認、公開後の確かめまでを扱う。prj-0001 だけで使い、配布しない。
---

# prj-0001 のリリース

この skill は、パッケージ `specdojo`（prj-0001）の新しい版を公開するときの手順である。0.4.1 から使ってきた手順を、prj-0001 のオーケストレーター運用メモから移した。CHANGELOG の決まり、依存とコードのセキュリティ検査、文書サイトの 2 つの版は、運用メモ（`npx specdojo where playbook --project prj-0001` で引く）を正とし、ここに再掲しない。

## 前提

- 作業の場所を分ける。版の更新・CHANGELOG・`npm ci`・`npm run check:release`・`npm pack`・`tools/release/publish.mjs` は隣の `specdojo-cli` で流す。公開の準備を始めるときに `develop` から `release/<版>` を切り、公開の前の直し・版の更新・CHANGELOG はそこへ入れる。パッチは `main` から切る `hotfix/<版>` で同じ手順を流す（使い分けは Git ブランチ運用標準の「マイナーとパッチのリリースのブランチ」）。`develop` の変更を止められるときは、`develop` から出してもよい。0.22.0 以前の `npx specdojo` は `release/<版>` の送信を断るため、0.23.0 を入れるまでは `node ../specdojo-cli/dist/specdojo.js` で流す。リリースの todo の起票・close と記帳はこの `specdojo-specdojo` で流す。
- `specdojo-cli` の `develop` か `release/<版>` を送るときは、`specdojo-specdojo` から `npx specdojo push-range --project prj-0001 --repo cli --branch <ブランチ>` で範囲を示し、承認を得てから送る。
- 書き込みを伴う git 操作は `npx specdojo git --project prj-0001 -- <git の引数>` で流す。
- `package.json`・`package-lock.json` は保護された設定のため、版の更新は agent の run に渡さず、オーケストレーターが `release/<版>` で行う。
- PR の作成と merge、タグの push、npm の公開の承認は利用者が行う。オーケストレーターが feature ブランチを送るときは、`npx specdojo guarded-push --project prj-0001 --dry-run` で範囲を示し、承認を得てから送る。

## 手順

PJR-EPQ3 以降は、各項目が `CHANGELOG.md` を書かず、個票の対応結果の「CHANGELOG に書く事項」から集める。旧方の行は `## [Unreleased]` に書かれたまま残り、リリースでそのまま版の節へ移す。

1. 範囲の項目がすべて close されていることを確かめ、リリースの todo を `register add` で起票する。
2. 集める範囲を決める。前のリリースの `## [<直近の版>] - <日付>` の日時から、このリリースの todo が `close` される直前までに `close`（register event で `close` / `complete` が記録）された項目をすべて対象とする。登録簿の一覧または register event を日時の順で読み、close の記録から項目を引く。
3. 各対象の個票の対応結果から、見出しの文言「CHANGELOG に書く事項」（連番付きで `### <n>.<m>. CHANGELOG に書く事項` のように書かれている）を探して集め、区分（追加・変更・不具合修正など）と行の文案を、CHANGELOG の `## [<版>] - <日付>` の節へまとめる。『なし』の項目は外す。`## [Unreleased]` に書かれていた行（旧方）もここへ取り込み、取り込んだ分は `## [Unreleased]` から消す。移行が要る版では、リリースノートと CHANGELOG の版の節の冒頭に上げ方を書く（0.18.x から上げるときは `npx @specdojo/update` を流す、など）。
4. 漏れを確かめる。手順 2 の範囲について、register event の `close` 件数と集めた個票の件数を照合し、未確認の項目が残っていないかを確かめる。『なし』以外の文案がすべて手順 3 の節に取り込まれたことを確かめてから手順 5 へ進む。
5. 「更新の修正要否の確認」の差分の判断を行い、結果をリリースの項目に書く。直しが要るときは、版を上げる前に項目を起票して直す。
6. `specdojo-cli` の `develop` から `release/<版>` を切り、そこで `npm version <版> --no-git-tag-version --ignore-scripts` と、手順 3 の節を commit する。docs-lint・docs-site・update に変更があれば、その版も上げる（版を上げないと公開の対象に入らない）。切った後に `develop` へ入れた変更は、次の版に入る。commit したら、手元の検査を待たずに範囲を示して送信の承認を伺い、GitHub の Windows と macOS の検査を並べて流す。0.22.0 では、手元の検査が全部通った後の送信で、Windows の失敗が見つかった。送ったら、すぐに「GitHub の検査の待ち方」のスクリプトを background で流す。
7. そのブランチで `npm ci`（`packages/*` も）をしてから `npm run check:release` を流す。`npm run check` と同じ検査を、静的な検査は並べて（11 段で、docs-site の型検査 `docs-site:typecheck` を含む）、`npm test` は並列 4 で流す（PJR-5RAY）。`npm test` が unit と integration の両方を流すため、`npm run test:integration` は重ねて流さない。`npm audit --omit=dev --audit-level=high` も流し、公開の workflow の関門で止まらないことを先に確かめる（運用メモの「依存とコードのセキュリティ検査」）。文書の公開前の確認が要る場合は `npm run docs:build` を流す。push の前に、隣のリポジトリも自分の設定も無い複製で、`.github/workflows/ci.yml` と同じ段を流す（下の「GitHub と同じ条件での検査」）。手元の作業ツリーだけで通るテストがあるためである。
8. `npm pack` した tarball を空のリポジトリに入れ、`init` と、その版で変えた機能（lefthook、名簿の雛形など）、`register add` と `exec run --register` を確かめる。続けて「更新の修正要否の確認」の実際の更新を流す。WSL では「WSL の導入確認」に従う。
9. PR の本文ファイル（例: `tmp/release-v<版>-pr.md`）を作って、`release/<版>` の push（範囲を示して承認後に送る）と、利用者向けの公開スクリプト実行コマンド（`node tools/release/publish.mjs --version <版> --phase merge --body <PR本文ファイル>` と、その後の `node tools/release/publish.mjs --version <版> --phase publish`。どちらも先に `--dry-run` で確認可）を利用者に渡す。公開の前に見つかった不具合は `release/<版>` で直し、検査をやり直して送り直す。`develop` を `release/<版>` へ merge しない。
   - オーケストレーターが承認を得て先に PR を作るときは、題名を `release: v<版>` に完全に合わせる。`publish.mjs` はこの題名で PR を探す。違う題名だと見つけられず、merge の後の再開で `No commits between main and <ブランチ>` と出て止まる。止まったときは PR の題名を直して、同じコマンドを流し直す。
10. 利用者が `release/<版>` で、端末から次の 2 回に分けて流す（`publish.mjs` は `--version` と同じ版の `release/<版>` を受け付ける）。段ごとの確認は `--yes` で省略でき、途中で止まっても同じコマンドで再開できる。
    - 前半 `node tools/release/publish.mjs --version <版> --phase merge --body <PR本文ファイル>`: PR 作成・必須 CI 待機（CodeQL 等の止めない扱いの確認を除く）・merge commit でのマージ・取り込んだ commit の `main` の検査の確認まで進む。タグは打たずに終わり、後半のコマンドを表示する。
    - 後半 `node tools/release/publish.mjs --version <版> --phase publish`: 版を上げた package（`@specdojo/update` を含む）の軽量タグ作成と push・公開 workflow の完了待機・npm の承認の起動まで進む。
    - `--phase` を省くと続けて最後まで進む。どの流し方でも、`main` の検査が失敗・取り消しのとき、または見つからないときは、タグを打たずに止まる。

    利用者は npm の login（していないときだけ）と 2FA の操作だけを行う。`@specdojo/update` が対象のときは先に承認し、`latest` に反映されてからほかの package の承認へ進むため、別にタグを打ったり待ったりしない。承認を起動できないときはスクリプトがコマンドを表示して反映を待つので、別の端末か npmjs.com で 2FA を通して承認する（2FA を迂回する token では 401 になる）。

11. スクリプトは npm の `latest` 反映・`provenance`・GitHub Pages の deploy 完了までを確かめて終了する。続いて npm から入れた版での導入を確かめ、リリースの todo を `register close` で close する。あわせて、`specdojo-specdojo` の依存（`devDependencies` の `specdojo`）を新しい版に上げる todo を `register add` で起票する。`specdojo-cli` では `main` を `develop` へ merge し、範囲を示して承認を得てから送る。`release/<版>` は、利用者が消す（`guarded-push` は削除を受け付けない）。

## 更新の修正要否の確認

利用者が `specdojo update` で上げたときに、足りないものや要る作業に気づけるかを確かめる。PJR-932S（新しく配る skill が一括更新で入らず、起動時の注意にも出なかった）が、この確認の無い手順で残っていたため加えた。

### 差分の判断

手順 5 で、`git diff --stat v<前の版> develop` を読み、次の表で判断する。「不要」のときも、理由をリリースの項目に書く。

| 前の版から変わったもの                         | 確かめること                                   |
| ---------------------------------------------- | ---------------------------------------------- |
| 配布ファイルの追加・削除・改名（`templates/`） | 一括更新と起動時の注意が扱えるか               |
| 設定の項目・記録の形・データの置き場           | 移行のお知らせ（`templates/notices/`）が要るか |
| 更新の道具（`packages/update`・`src/update`）  | `@specdojo/update` の版を上げるか              |
| 利用者が何もしなくても変わる動き               | CHANGELOG の「移行の注意」に書いてあるか       |

### 実際の更新

手順 8 で、公開済みの 1 つ前の版を入れて `npx specdojo init --yes --project prj-0001 --nickname <nickname> --provider claude,codex --exec` した一時のリポジトリを commit し、`npx specdojo update --to <tarball> --yes` で上げる。tarball を `npm install` で直接入れる方法では、正式な経路を確かめたことにならない。

- [ ] 計画に CHANGELOG の「移行の注意」が出て、版が上がる。
- [ ] `npx specdojo update --files-only --apply-unmodified` の後に、新しく配るファイルが入っている。
- [ ] 指示文と skill が参照する `.agents/skills/<name>/SKILL.md` が、すべて手元にある。
- [ ] `npx specdojo orchestrator brief --project prj-0001 --format json` の `distributed-files` の注意が、手直ししたファイルの分だけになる（手直しが無ければ出ない）。
- [ ] 上げる前に手直ししたファイルと消したファイルが、一括更新で上書きされたり戻ったりしない。

## GitHub と同じ条件での検査

手順 7 で、`specdojo-cli` の公開の候補を、隣に `specdojo-specdojo` などが無い一時の場所へ `git clone` し、`env -i` で `PATH`・空の `HOME`・`CI=true`・Git の名前とメールだけを渡して流す。段は `.github/workflows/ci.yml` を読んで合わせる（`npm ci`、`packages/docs-lint` と `packages/docs-site` の `npm ci`、`build`、`typecheck`、`lint:ts`、`test:unit`、`test:integration`、`test:docs`、`validate:schema`）。

## GitHub の検査の待ち方

`release/<版>`・`hotfix/<版>` を送った後に、`specdojo-specdojo` の根から次を background で流し、終了の通知を待つ。

```sh
node .agents/skills/prj-0001-release/scripts/watch-checks.mjs --branch hotfix/<版>
```

GitHub の macOS の実行環境は混み合い、割り当てられないまま 15 分で取り消されることがある（0.23.4 で起きた）。このスクリプトは、失敗・取り消しが macOS のジョブだけのとき、そのジョブを最大 3 回まで自動で流し直す。

- この流し直しは、利用者の指示（2026-12-31）により、都度の承認を取らずに行う。対象は、公開の準備のブランチの macOS のジョブだけとする。
- 手で流し直した回も 3 回に含める。Windows・Linux の失敗が 1 つでもあれば流し直さず、終了コード 1 で終わる。
- 3 回で通らないときも終了コード 1 で終わる。表示された理由を利用者に伝え、公開へ進まない。
- 流し直して通っても、理由が「段: 」で始まるとき（環境の割り当てではなく、検査の中で失敗したとき）は、不安定な検査か不具合の疑いがある。理由をリリースの項目に書き、`issue` を起票する。

## WSL の導入確認

手順 8 で、WSL2 の Linux 側のホーム配下に空の Git リポジトリを 2 つ作り、その版の `npm pack` の tarball をそれぞれ `npm install --save-dev` で導入する。Node.js 22.17 以上、Git の名前・メールと agent CLI を用意する。Dev Container も試す場合は Docker Desktop の WSL 連携を有効にする。実際の agent の認証情報は記録に残さない。

- [ ] 手元: `npx specdojo doctor`、`npx specdojo init --yes --provider claude --no-tmux`、`npx specdojo register add --project prj-0001 --type todo --title "WSL check"` を実行する。
- [ ] tmux: 別の空リポジトリで `npx specdojo doctor --tmux`、`npx specdojo init --yes --provider claude --tmux`、同じ `register add` を実行する。`tmux new -s specdojo-check` で入り、`Ctrl-b`、`d` で離脱し、`tmux attach -t specdojo-check` で再接続できることを確かめる。
- [ ] 両方で各コマンドが成功し、生成された個票に指定したタイトルがあることを確かめる。WSL の版、package の版、実施日と結果をリリースの個票に記録し、失敗時は直して流し直す。
