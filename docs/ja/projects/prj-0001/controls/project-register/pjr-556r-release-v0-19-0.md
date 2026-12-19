---
specdojo:
  id: prj-0001:pjr-556r-release-v0-19-0
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  owner: DEV
  registered_at: "2026-12-18T22:34:12Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-19T14:11:01Z"
  conclusion: specdojo 0.19.0・@specdojo/docs-site 0.12.0・@specdojo/update 0.1.0 を 2026-12-19 に公開し、公開後の導入を確かめた。WSL の確かめは省き、@specdojo/update 0.1.0 は provenance なし
---

# PJR-556R 0.19.0 をリリースする

## 1. 概要

オンボーディングの改善・update の見直し・登録簿の変化の通知の既定・register_sync の削除などを含む 0.19.0 を、skill prj-0001-release の手順で公開する。0.18.x から上げる前に移行を済ませる上げ方をリリースノートの冒頭に書く。

## 2. 入力

- 版の計画（indie、2026-12-17〜19）: 0.19.0 の項目は期限 12/24。英語化（PJR-CYHR）は 0.20.0。
- PJR-YZEV の確かめ（2026-12-18）: 0.18.0 の update では `register_sync` が残っても止まらずに 0.19.0 が入る。PJR-PWQJ の後は、リリースノートと CHANGELOG の冒頭で、先に `npx @specdojo/update` を流すよう書く（文案は PJR-YZEV の対応結果。`npx specdojo@0.19.0 update --dry-run` の文案は使わない）。
- 公開の順番（PJR-PWQJ、2026-12-19）: 0.19.0 の specdojo update は `npx @specdojo/update@latest` を呼ぶ。specdojo 0.19.0 を公開する前に `@specdojo/update` 0.1.0 を npm に公開する（cli のタグ `update-v0.1.0` で publish-update.yml が流れる）。npm の組織 specdojo への公開の権限と provenance の設定を確かめる。
- LP（PJR-1Y83、2026-12-19）: 食い違いは prj-0002 の PJR-KF5F で直して公開する。LP の直しと文書リンクの確かめはリリースの後に行い、このリリースを止めない（indie、2026-12-19）。公開後に LP の文書リンク 6 件が `ja/` で 200 を返すことを確かめる todo を起票する（PJR-EXZS の決定）。
- 範囲の外（indie、2026-12-19）: 統括の PJR-FRTY・PJR-T9N4・PJR-C3GF は experimental として 0.19.0 の後に確かめる。PJR-3HA8 は 0.20.0。PJR-DKMN・PJR-XRD5 はリリースの後。

## 3. 完了条件

- 0.19.0 に入れる項目がすべて close されている。PJR-FRTY・PJR-T9N4・PJR-C3GF・PJR-3HA8・PJR-DKMN・PJR-XRD5 と prj-0002 の PJR-KF5F は対象から外す。
- cli の `CHANGELOG.md` に `## [0.19.0] - <日付>` の節がある。0.18.0 の公開の後に close した項目の「CHANGELOG に書く事項」のうち『なし』以外がすべて入り、register event の close の件数と集めた個票の件数の照合の結果を対応結果に書いている。`## [Unreleased]` は空になっている。
- 0.19.0 の節とリリースノートの冒頭に、0.18.x からの上げ方（先に `npx @specdojo/update` を流す）が書かれている。
- `feature/prj-0001/release-v0.19.0` で package の版が 0.19.0 になっている。docs-lint に変更があればその版も上がっている。
- そのブランチで `npm ci`（`packages/*` も）の後、`npm run check:release`・`npm audit --omit=dev --audit-level=high`・`npm run docs:build` が成功している。
- `npm pack` の tarball を空のリポジトリに入れ、`init --yes --provider claude`（新しいオーケストレーターの本文と skill が配られる）・`register add`・`exec run --register`・`update --files-only` が成功している。WSL の導入確認（担当 indie）の結果を対応結果に書いている。
- `@specdojo/update` 0.1.0 が specdojo 0.19.0 より先に npm に公開され（タグ `update-v0.1.0`、担当 indie）、`npx @specdojo/update --dry-run` が動く。
- feature ブランチが develop へ取り込まれ、cli の develop が承認のもとで push され、PR の本文ファイルを渡し、indie が `tools/release/publish.mjs` を流して stage を承認している。
- 公開後に、npm の `latest` が 0.19.0・provenance が付く・GitHub Pages の deploy の完了・npm から入れた 0.19.0 で `init` が通ることを確かめて対応結果に書き、後続の todo（specdojo-specdojo の依存を 0.19.0 に上げて prj-0000 の仮の `.gitkeep` を外す、LP の文書リンク 6 件の 200 の確かめ）を起票している。

## 4. 作業内容

| No  | 作業                                    | 担当                  | 状態 | メモ                                                        |
| --- | --------------------------------------- | --------------------- | ---- | ----------------------------------------------------------- |
| 1   | CHANGELOG の事項を集めて照合する        | specdojo-orchestrator | done | 84 件中 62 件を入れた                                       |
| 2   | 版を上げ、検査を流す                    | specdojo-orchestrator | done | `695a6bb`・`fcae0bc`。check:release・audit・docs:build 成功 |
| 3   | tarball を空のリポジトリで確かめる      | specdojo-orchestrator | done | WSL は indie の判断で省いた                                 |
| 4   | develop への取り込みと push             | specdojo-orchestrator | done | `1b8c55b` を承認のもとで push                               |
| 5   | `@specdojo/update` 0.1.0 を先に公開する | indie                 | done | 初回は手で公開し、Trusted Publishing を設定した             |
| 6   | `publish.mjs` を流し、stage を承認する  | indie                 | done | PR #6、タグ `v0.19.0`・`docs-site-v0.12.0`                  |
| 7   | 公開後の確かめと後続の起票              | specdojo-orchestrator | done | npm から入れた 0.19.0 で init と update --dry-run が通った  |

## 5. 対応結果

### 5.1. 途中の記録（2026-12-19、specdojo-orchestrator）

- CHANGELOG の照合: 0.18.0 の公開（PJR-B4BP の close、2026-12-15T14:08:44Z）の後に close された項目は 84 件。62 件を 0.19.0 の節へ入れた（個票の「CHANGELOG に書く事項」53 件、旧方の `[Unreleased]` の 5 件、文案の無かった PJR-B371 と型の手直し 4 件をまとめた 1 行はオーケストレーターが書いた）。入れないものは 22 件（handoff 3・question 4・decision 5・epic 3、AQJE は「なし」、0899 は VS Code 拡張、DAPE は設計書、VD9B は project 側の採点、A5AP は試し、1Y83 は LP の照合、DAD0 は DKMN へ統合）。`[Unreleased]` は空にした。
- 版: cli の `feature/prj-0001/release-v0.19.0`（`695a6bb`）で specdojo を 0.19.0、`@specdojo/docs-site` を 0.12.0 に上げた（indie の承認）。docs-lint は変更が無く据え置き。日付は公開の日に直す。
- 検査: `npm ci`（本体と packages 3 つ）、`npm run check:release`（静的 10 件・テスト 7510 件が通過、5 件 skip）、`npm audit --omit=dev --audit-level=high`（0 件）、`npm run docs:build` が成功した。
- 空のリポジトリでの確かめ（`npm pack` の tarball）: `init --yes --provider claude --no-tmux` が本文と skill 6 件（`specdojo-joining` を含む）と `.specdojo/distributed-files.json` を配った。`orchestrator brief` は段階 1 と注意を返した。`init --exec`・`register add` の後、`exec run --register --worktree`（claude-executor・claude-reporter）が success で `review` へ遷移し、`hello.md` が commit された。`update --files-only --dry-run` は写しが 0.19.0 と一致と示した。`update --dry-run` は `@specdojo/update` が未公開のため 404 となり、手で流すコマンドを示した（公開後に確かめ直す）。
- 残り: WSL の導入確認（indie）、`@specdojo/update` 0.1.0 の公開（indie）、日付の確定、develop への取り込みと push、公開と公開後の確かめ。

- WSL の導入確認は、indie の判断（2026-12-19）で 0.19.0 では省く。cli の develop へ取り込んだ（`1690802`）。

- 公開（2026-12-19）: 公開のスクリプトが PR #6 を作って main へ merge し（`145eb0c`）、タグ `v0.19.0`・`docs-site-v0.12.0` を付けた。PR の CI では Onboarding の windows-git-bash が attach のテストの片付け（`EBUSY`）で一度失敗し、job のやり直しで通った。CodeQL は止めない検査で、新しい警告 2 件（#20・#21）は後続の todo に回した。
- `@specdojo/update` 0.1.0: タグ `update-v0.1.0` の workflow は、npm にまだ無いパッケージに Trusted Publishing を設定できないため E401 で失敗した。indie が手元から 2FA で 0.1.0 を公開し（shasum `9335826972e9e0494330b0bf6f567baea0d3002b` は CI と一致）、`npm trust github` で次の版からの stage 公開を設定した。0.1.0 は provenance なし。失敗した stage の記録 `0.0.0-stage`（stub）が npm に残る。specdojo 0.19.0 の stage の承認より先に公開した。
- 公開後の確かめ: npm の `latest` は specdojo 0.19.0・`@specdojo/docs-site` 0.12.0（どちらも provenance あり）・`@specdojo/update` 0.1.0。GitHub Pages の deploy（`v0.19.0`）と main の ci・CodeQL が成功し、docs.specdojo.org のトップと `ja/` が 200 を返した。npm から入れた 0.19.0 の空のリポジトリで `init --yes --provider claude --no-tmux` が通り、`doctor` に警告が無く、`update --dry-run` が `@specdojo/update` を呼んで「すでに 0.19.0」と示した。0.18.0 と `register_sync` の残る試しのリポジトリで、公開した `@specdojo/update` の `--dry-run` が 8 段の計画を示した。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
