---
specdojo:
  id: prj-0001:pjr-angj-release-v0-19-1
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  owner: DEV
  registered_at: "2026-12-19T15:23:25Z"
  completed_at: "2026-12-20T12:04:52Z"
  conclusion: specdojo 0.19.1・@specdojo/update 0.1.1・docs-site 0.12.1・docs-lint 0.7.2 を公開し、公開後の確かめと prj-0001 の 0.19.1 への更新を済ませた。
  derived_from:
    - PJR-6CEY
    - PJR-01H2
---

# PJR-ANGJ 0.19.1 をリリースする

## 1. 概要

0.19.0 の公開（2026-12-19 22:47 JST）の後に cli の develop へ取り込んだ直しと追加を、skill prj-0001-release の手順で 0.19.1 として公開する。範囲は PJR-6CEY・PJR-01H2 に加え、その後に close した項目（型の手直し、コマンドリファレンスの分割、stable の約束の範囲、配布ファイルの手直しの記録など）と、PJR-3Y2J（コメント付きの devcontainer.json）・PJR-2SHA（YAML の modeline を文書サイトの schema の URL にする）を含める（indie の判断、2026-12-20）。

## 2. 入力

- PJR-6CEY・PJR-01H2 は確かめて cli の develop に取り込んだ（2026-12-20、7dcfd3c・f049663）。dashboard は experimental のため、変更をパッチで出す（indie の判断、2026-12-19）。
- 0.19.1 を公開すると、specdojo-specdojo の文書の公開の workflow の失敗（12/18 から）と、prj-0002 の手元設定の回避（`SPECDOJO_LOCAL_CONFIG=none`、lp の repos を外した）が要らなくなる見込み。公開の後に specdojo-specdojo の依存を 0.19.1 に上げ、lp の repos を戻すかを決める。
- 版は 0.19.1 とする。0.20.0 は英語版（PJR-CYHR・PJR-C0HH）のために取っておく。機能の追加を含むが、1.0 の前のため patch の版で出し、CHANGELOG の「追加」に書く（indie と決めた、2026-12-20）。
- PJR-2SHA と PJR-3Y2J を 0.19.1 に含める（indie の判断、2026-12-20）。PJR-2SHA の schema は `https://docs.specdojo.org/schemas/v1/` に置くため、npm の公開と同じときに文書サイトを公開する。
- 公開の後に、prj-0001 の YAML の modeline を移行のコマンドで URL に書き換える（indie の承認、2026-12-20。担い手はオーケストレーター）。
- indie から、リリースの準備を進めてよいと任された（2026-12-20）。push・PR・タグ・npm と文書サイトの公開は indie が行い、cli の develop の push は guarded-push の範囲を示して承認を得てから行う。

## 3. 完了条件

- 0.19.1 に入れる項目がすべて close されている。少なくとも PJR-6CEY・PJR-01H2・PJR-3Y2J・PJR-2SHA と、0.19.0 の公開の後に cli の develop へ取り込んだ項目を含む。
- cli の `CHANGELOG.md` に `## [0.19.1] - <日付>` の節がある。0.19.0 の公開の後に close した項目の「CHANGELOG に書く事項」のうち『なし』以外がすべて入り、register event の close の件数と集めた個票の件数の照合の結果を対応結果に書いている。`## [Unreleased]` は空になっている。
- 0.19.1 の節に、YAML の modeline を URL に書き換える移行（お知らせと移行のコマンド）の案内がある。
- `feature/prj-0001/release-v0.19.1` で package の版が 0.19.1 になっている。`jsonc-parser` が直接の依存として `package.json` と `package-lock.json` に入っている。docs-lint に変更があればその版も上がっている。
- そのブランチで `npm ci`（`packages/*` も）の後、`npm run check:release`・`npm audit --omit=dev --audit-level=high`・`npm run docs:build` が成功し、文書サイトの出力に `schemas/v1/` の schema が入っている。
- `npm pack` の tarball を空のリポジトリに入れ、`init --yes --provider claude`・`register add`・`exec run --register`・`update --files-only`（コメント付きの devcontainer.json を比べられる）が成功している。WSL の導入確認（担当 indie）の結果を対応結果に書いている。
- feature ブランチが develop へ取り込まれ、cli の develop が承認のもとで push され、PR の本文ファイルを渡し、indie が `tools/release/publish.mjs` を流して stage を承認している。
- 公開後に、npm の `latest` が 0.19.1・provenance が付く・GitHub Pages の deploy の完了・`https://docs.specdojo.org/schemas/v1/` の schema が取れる・npm から入れた 0.19.1 で `init` が通ることを確かめて対応結果に書いている。
- 後続の todo（specdojo-specdojo の依存を 0.19.1 に上げる、prj-0001 の YAML の modeline を移行のコマンドで書き換える、lp の repos を戻すかを決める）を起票している。

## 4. 作業内容

| No  | 作業                                                                | 担当                  | 状態 | メモ                                                                              |
| --- | ------------------------------------------------------------------- | --------------------- | ---- | --------------------------------------------------------------------------------- |
| 1   | 範囲の項目を close する（6CEY・01H2・3Y2J・2SHA ほか）              | specdojo-orchestrator | done | 6CEY・01H2・3Y2J・2SHA を確かめて close                                           |
| 2   | CHANGELOG の 0.19.1 の節を集めて書き、件数を照合する                | specdojo-orchestrator | done | close 35 件を照合、release-v0.19.1 の 7ce1203                                     |
| 3   | release-v0.19.1 で版を上げ、check:release・audit・docs:build を流す | specdojo-orchestrator | done | check:release（テスト 7565 件）・audit 0 件・docs:build（schemas/v1 に 52 件）    |
| 4   | npm pack を空のリポジトリで確かめる                                 | specdojo-orchestrator | done | 2 回目の tarball で init・exec run（codex）・devcontainer・update まで            |
| 5   | WSL の導入確認                                                      | indie                 | done | indie の判断で省いた                                                              |
| 6   | develop へ取り込み、cli の develop を push する（承認を得て）       | specdojo-orchestrator | done | cli の develop を push（1b8c55b..93e8f9c、126 commits、indie の承認）             |
| 7   | publish.mjs を流し、PR・タグ・npm と文書サイトを公開する            | indie                 | done | PR #7、タグ v0.19.1・update-v0.1.1・docs-site-v0.12.1・docs-lint-v0.7.2           |
| 8   | 公開後の確かめと後続の todo の起票                                  | specdojo-orchestrator | done | prj-0001 を 0.19.1 に上げ modeline を書き換え済み。後続 PJR-R9DV・PJR-TCJV を起票 |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

CHANGELOG の取りまとめ（2026-12-20、オーケストレーター）: 0.19.0 のタグ（2026-12-19 22:47 JST）の後に close の記録がある項目は 35 件。『なし』以外の文案がある 25 件（8QPR・GRWW・D1AV・VWC5・GQHB・YGB8・NEF5・JF1H・GKBY・E3SC・7W4A・N351・B4PG・VJ1Z・72KS・13WN・89BF・W2Q3・CYD9・A8VH・DEDE・6CEY・01H2・3Y2J・2SHA）をすべて 0.19.1 の節に入れた。『なし』の 5 件（KFJB・YD67・6VX0・PN15・97PP）と、節の無い 5 件（556R はリリース、7FPT・4HRZ・DYYZ は決定・question、AW56 は子に分けた親）は外した。コマンドリファレンスの見出しの 5 件は 1 行にまとめた。`## [Unreleased]` は空。版は本体 0.19.1、文書サイトの package 0.12.1（feature/prj-0001/release-v0.19.1、7ce1203）。

検査（2026-12-20、release-v0.19.1 の 7ce1203）: `npm ci`（本体と packages 3 つ）、`npm run check:release`（テスト 7565 件が通過、5 件 skip）、`npm audit --omit=dev --audit-level=high`（0 件）、`npm run docs:build`（出力の `schemas/v1` に schema 52 件）が成功した。

空のリポジトリでの確かめ（`npm pack` の tarball、1 回目）: `init --yes --provider claude --no-tmux`・`init --exec --provider codex`・`register add`・`exec run --register --worktree`（codex-executor）が success で `review` へ遷移し、`hello.md` が commit された。init・exec・登録簿のイベントが書く YAML の modeline はどれも `https://docs.specdojo.org/schemas/v1/...` だった。`update --files-only --dry-run` は見直すファイル無し。ただし、移行するものが無いのに `yaml-modeline-schema-url-0-19` のお知らせが brief・doctor・notice list に出たため、PJR-1EEZ を起票して直す。直した後に tarball を作り直して確かめ直す。

範囲の追加（2026-12-20、indie の判断）: PJR-1EEZ（お知らせの条件 files_contain）と PJR-12WY（devcontainer の雛形に prj-0001 の工夫を取り込む）を 0.19.1 に含め、どちらも確かめて close した。docs-lint は PJR-2SHA の変更で 0.7.2 に、@specdojo/update は PJR-1EEZ の変更で 0.1.1 に上げた（81e9da5）。

検査（2 回目）: npm ci（本体と packages 3 つ）、check:release（テスト 7614 件、5 件 skip）、npm audit（0 件）、docs:build（schemas/v1 に 52 件）が成功した。

空のリポジトリでの確かめ（2 回目の tarball）: init --yes --provider claude --no-tmux・init --exec --provider codex・register add・exec run --register --worktree（codex-executor、success で review、hello.md）・devcontainer scaffold --provider claude・update --files-only（見直し無し）が通り、notice list は「No migration notices apply.」だった。@specdojo/update 0.1.1 の notices.js は 0.19.1 のお知らせ 4 件を読め、0.1.0 は files_contain を知らない条件として止まることを確かめた。このため、0.1.1 を specdojo 0.19.1 の stage の承認より先に公開する。

release-v0.19.1 を cli の develop に --no-ff で取り込んだ。PR の本文は cli の tmp/release-v0.19.1-pr.md。cli の develop の push（126 commits、1b8c55b..93e8f9c）は indie の承認を待つ。

公開（2026-12-20、indie）: PR #7 の Windows の検査が、テストの書き方で 2 回落ちた（attach の状態のファイルの場所のパスの区切り、kata_locale の切り替えの mtime の粗さ）。どちらもテストだけを直し、cli の develop を承認のもとで push した（93e8f9c..68c0136、68c0136..83a79ef）。検査が通った後、indie が publish.mjs で main へ取り込み（3e5fd18）、specdojo の stage の前にタグ update-v0.1.1 を付けて @specdojo/update 0.1.1 を公開し、stage を承認した。

公開後の確かめ（オーケストレーター）: npm の latest は specdojo 0.19.1・@specdojo/update 0.1.1・@specdojo/docs-site 0.12.1・@specdojo/docs-lint 0.7.2。specdojo と @specdojo/update に provenance（SLSA v1）が付く。publish の 4 つの workflow と GitHub Pages の deploy が success。<https://docs.specdojo.org/schemas/v1/> の pm-members・grade-result・dct・notice の schema が 200 で取れ、dct は `<repo>:` の形を許す版。npm から入れた 0.19.1 で init が通り、modeline は URL、移行のお知らせは出ない。specdojo-specdojo で npx @specdojo/update@latest --dry-run が、0.19.0 から 0.19.1 への計画（依存 3 つの更新、modeline の移行の 2 段、配った写しの確かめ）を示した。

prj-0001 を 0.19.1 に上げた（2026-12-20、オーケストレーター、indie の承認）: feature/prj-0001/specdojo-0.19.1 で npx @specdojo/update@latest を流し、依存 3 つ（specdojo 0.19.1・docs-lint 0.7.2・docs-site 0.12.1）を上げ、移行のお知らせに従って modeline を URL に書き換えた（登録簿の外 893 件は feature ブランチ 51cfccd29、登録簿のイベント 1,782 件は登録簿の決まりにより専用ブランチ 5a897a01d）。手を加えていない配った写し 6 件（オーケストレーターの本文と onboarding の skill）を --apply-unmodified でそろえた。specdojo-docs-lint yaml-schema --modeline で 2,677 件がすべて valid、移行の --dry-run は管理下のファイルで 0 件、notice list は「No migration notices apply.」。develop へ --no-ff で取り込み、登録簿の専用ブランチも取り込んだ。npm audit の 18 件（critical 1 件は文書サイトの開発サーバーの vite）は上げる前の develop と同じで、増えていない。WSL の導入確認は indie の判断で省いた。残り: prj-0001 の devcontainer の 6 件を残すと記録する（indie が update --files-only の k で行う）。

後続（2026-12-20）: specdojo-specdojo の依存の更新と modeline の書き換えは、この項目の中で済ませた。prj-0001 の devcontainer の 6 件は indie が k で残すと記録し、理由の欄をオーケストレーターが直した（feature/prj-0001/retain-devcontainer）。doctor の注意は無くなった。後続として PJR-R9DV（develop の push の後の文書の公開の workflow の確かめと、prj-0002 の手元設定の回避を戻すかの判断）と PJR-TCJV（移行のコマンドが git 管理外のフォルダも書き換える）、PJR-WHMM（attach の更新の通知の重複）を起票した。npm audit の vite（critical、文書サイトの開発サーバー）は上げる前からあるもので、docs-site の依存の更新として別に扱う。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
