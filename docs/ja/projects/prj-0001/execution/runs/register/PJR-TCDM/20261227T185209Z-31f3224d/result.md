---
specdojo:
  id: prj-0001:xer-pjr-tcdm-20261227t185209z-31f3224d
  type: exec-result
  task_id: PJR-TCDM
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-TCDM/20261227T185209Z-31f3224d/plan.md
  started_at: "2026-12-27T18:52:33.854Z"
  completed_at: "2026-12-27T19:10:56.932Z"
  agent: fable-executor
  block_reason: "parent validation failed: cli:test-integration, cli:test-unit"
---

# Edit Result

## 1. 実施内容

- 作業ツリーの `.env` と、共有の Git 設定の `core.fsmonitor` について、executor が直す前のコードで問題を再現し、塞ぐ変更を加えた。
- `.env` からは、Git・Node・npm・シェル・lefthook が起動するプログラムや読む設定ファイルを決める名前を取り込まないようにした。該当する行があると、件数だけを警告する。
- `gitEnvironment()` が `core.fsmonitor=false` を足すようにした。
- executor が追加したテスト 5 件は通った。直す前のコードでは 5 件中 4 件が失敗した。
- 親の検証では `cli` の `npm run test:integration` と `npm run test:unit` が失敗した。型検査、TypeScript の lint（エラー 0 件、警告 58 件）、Markdown の lint、スキーマ検証、`test:docs` は通った。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-config-guide.md`: 英語版の exec 設定ガイドに、`.env` から取り込まない名前と `core.fsmonitor` を無効にする守りを書いた。`translated_from.source_hash` は直していない。
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`: 日本語版の exec 設定ガイドに、`.env` から取り込まない名前と `core.fsmonitor` を無効にする守りを書いた。
- `cli:src/shared/git-environment.ts`: `gitEnvironment()` が、環境変数からの Git 設定で `core.fsmonitor=false` を足すようにした。SpecDojo が起動する Git では、file system monitor による高速化が効かなくなる。
- `cli:src/shared/specdojo-config.ts`: `.env` の取り込みで、Git や Node などの起動を決める名前を除く変更に伴う修正を加えた。
- `cli:src/shared/env-file.ts`: `.env` の取り込みの守りに伴って追加した新規ファイル。整形で内容が変わった。
- `cli:tests/src/exec/agent-env-and-shared-config.integration.test.ts`: 新規の統合テスト 5 件を追加した。一時の場所の実際の Git で、仕込んだスクリプトが起動しないことと、守りの外から同じコマンドを流すと起動することを確かめる。

## 3. 申し送り

- 親の検証の `npm run test:integration`（`cli`、関連テストのみ）が exit 1 で失敗した。出力の抜粋には、`tests/src/exec/agent-git-pointer.integration.test.ts` の 120 行目で、`fsmonitor` が作るはずの目印ファイル `fsmonitor-ran` が無い（ENOENT）失敗がある。抜粋は省略されているため、ほかの失敗の有無と原因は確かめられていない。`parent-validation-attempt-1-cli_test-integration.log` の確認が必要。
- 親の検証の `npm run test:unit`（`cli`、関連テストのみ）も exit 1 で失敗した。失敗したテストと原因は、渡された抜粋には含まれない。`parent-validation-attempt-1-cli_test-unit.log` の確認が必要。
- CHANGELOG に書く事項（区分 Security、無ければ Fixed）。文案 1: `.env` から、Git・Node・npm・シェル・lefthook が起動するプログラムや読む設定ファイルを決める名前（`GIT_`・`npm_config_`・`LD_`・`DYLD_`・`LEFTHOOK` で始まる名前、`NODE_OPTIONS`・`NODE_PATH`・`PATH`・`HOME`・`XDG_CONFIG_HOME` など）を取り込まないようにした。agent が task の作業ツリーに `.env` を書くと、その後に runner や hook が起動する `specdojo` の git と Node が agent の指したコマンドを実行する問題を直した。該当する行があると、取り込まなかった件数を警告する。これらの値は `specdojo` を起動する側の環境変数に設定する。文案 2: SpecDojo が起動する Git で `core.fsmonitor` を無効にした。agent が共有の Git の設定に `core.fsmonitor` を書くと、止めた理由を記録するための `git status` や `git diff` がそのコマンドを実行する問題を直した。SpecDojo が起動する Git では file system monitor による高速化が効かなくなる。区分 Changed にも、`.env` の一部の名前が取り込まれなくなったことを書くことを勧める。
- `.env` の守り方は「取り込む名前を絞る」を選んだ。「作業ツリーのものを読まない」は利用者が自分で作った作業ツリーの `.env` と見分けられず、in-place にも効かない。「起動前後で比べる」は止めた後も `.env` が残り、再開の起動前の記録に入って次の run の hook が読むうえ、保護された設定の変更も要る。比較の表は個票の対応結果にある。
- `_ASSUMPTION_:` 利用者が `.env` に `GIT_` で始まる名前や `PATH`・`HOME` などを置いていることは少ないとみなした。実物の `.env` は読んでいないので確かめていない。置いている場合は警告が出るので、`specdojo` を起動する側の環境変数へ移す。`NODE_ENV` と `NPM_TOKEN` は拒まない。
- 再現の範囲: `.env` は、直す前のコードで名前がプロセスの環境変数に入るところまでを見た。その先のスクリプトの起動は、直した後のテストの最後（守りの外から同じ名前を環境変数に置いて流す）で確かめた。共有の設定の `core.fsmonitor` は、直す前のコードでスクリプトの起動まで見たが、どの git で起動したかは切り分けていない。
- 残課題: 拒む名前の一覧はすべてを尽くしていない（Python・Ruby などの起動時の変数、`ANTHROPIC_BASE_URL` など provider の接続先の変数、`SPECDOJO_` で始まる変数のうちコマンドを指すものの有無は未調査）。
- 残課題: 共有の設定の、コマンドを指すほかのキー（`diff.external`、`filter.&lt;name&gt;.clean`、`core.hooksPath`、`core.sshCommand` など）は切っていない。保護対象も同時に変えた場合は、`local-config` の比較より先に記録の `git diff HEAD` が流れる。記録の diff に `--no-ext-diff`・`--no-textconv` を付ける、local config の比較を先にする、の検討を別の項目で勧める。
- 英語版の exec 設定ガイドの `translated_from.source_hash` は直していない。本項目の編集の前から日本語版の現在のハッシュと合っておらず、ほかの差分が訳されているかを確かめられないためである。翻訳の確かめの時に合わせる。
- `gitEnvironment()` は agent の起動の環境変数の元にもなるため、agent が流す git でも `core.fsmonitor` が切れる。害は無いとみなした。
- 足したテストのうち、スクリプトを起動する 2 件は Windows では skip する。保護された設定と配布する許可の設定の変更は要らない。
- 適用外の検証: `npm run validate:history-links`（project の `package.json` に `validate:history-links` の script が無い）

## 4. 進め方

`.env` は、取り込む名前を絞る方式で守った。作業ツリーの `.env` を読まない方式と、起動前後で比べる方式は採らなかった。Git は、`gitEnvironment()` で `core.fsmonitor=false` を指定する方式にした。どちらも直す前のコードで再現を試してから塞ぎ、テストを追加した。
