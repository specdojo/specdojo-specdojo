---
specdojo:
  id: prj-0001:pjr-angj-release-v0-19-1
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  owner: DEV
  registered_at: "2026-12-19T15:23:25Z"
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

| No  | 作業                                                                | 担当                  | 状態 | メモ                                                                           |
| --- | ------------------------------------------------------------------- | --------------------- | ---- | ------------------------------------------------------------------------------ |
| 1   | 範囲の項目を close する（6CEY・01H2・3Y2J・2SHA ほか）              | specdojo-orchestrator | done | 6CEY・01H2・3Y2J・2SHA を確かめて close                                        |
| 2   | CHANGELOG の 0.19.1 の節を集めて書き、件数を照合する                | specdojo-orchestrator | done | close 35 件を照合、release-v0.19.1 の 7ce1203                                  |
| 3   | release-v0.19.1 で版を上げ、check:release・audit・docs:build を流す | specdojo-orchestrator | done | check:release（テスト 7565 件）・audit 0 件・docs:build（schemas/v1 に 52 件） |
| 4   | npm pack を空のリポジトリで確かめる                                 | specdojo-orchestrator | open | -                                                                              |
| 5   | WSL の導入確認                                                      | indie                 | open | -                                                                              |
| 6   | develop へ取り込み、cli の develop を push する（承認を得て）       | specdojo-orchestrator | open | -                                                                              |
| 7   | publish.mjs を流し、PR・タグ・npm と文書サイトを公開する            | indie                 | open | -                                                                              |
| 8   | 公開後の確かめと後続の todo の起票                                  | specdojo-orchestrator | open | -                                                                              |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

CHANGELOG の取りまとめ（2026-12-20、オーケストレーター）: 0.19.0 のタグ（2026-12-19 22:47 JST）の後に close の記録がある項目は 35 件。『なし』以外の文案がある 25 件（8QPR・GRWW・D1AV・VWC5・GQHB・YGB8・NEF5・JF1H・GKBY・E3SC・7W4A・N351・B4PG・VJ1Z・72KS・13WN・89BF・W2Q3・CYD9・A8VH・DEDE・6CEY・01H2・3Y2J・2SHA）をすべて 0.19.1 の節に入れた。『なし』の 5 件（KFJB・YD67・6VX0・PN15・97PP）と、節の無い 5 件（556R はリリース、7FPT・4HRZ・DYYZ は決定・question、AW56 は子に分けた親）は外した。コマンドリファレンスの見出しの 5 件は 1 行にまとめた。`## [Unreleased]` は空。版は本体 0.19.1、文書サイトの package 0.12.1（feature/prj-0001/release-v0.19.1、7ce1203）。

検査（2026-12-20、release-v0.19.1 の 7ce1203）: `npm ci`（本体と packages 3 つ）、`npm run check:release`（テスト 7565 件が通過、5 件 skip）、`npm audit --omit=dev --audit-level=high`（0 件）、`npm run docs:build`（出力の `schemas/v1` に schema 52 件）が成功した。

空のリポジトリでの確かめ（`npm pack` の tarball、1 回目）: `init --yes --provider claude --no-tmux`・`init --exec --provider codex`・`register add`・`exec run --register --worktree`（codex-executor）が success で `review` へ遷移し、`hello.md` が commit された。init・exec・登録簿のイベントが書く YAML の modeline はどれも `https://docs.specdojo.org/schemas/v1/...` だった。`update --files-only --dry-run` は見直すファイル無し。ただし、移行するものが無いのに `yaml-modeline-schema-url-0-19` のお知らせが brief・doctor・notice list に出たため、PJR-1EEZ を起票して直す。直した後に tarball を作り直して確かめ直す。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
