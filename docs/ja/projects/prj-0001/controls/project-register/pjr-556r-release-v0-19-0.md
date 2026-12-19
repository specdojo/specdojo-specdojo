---
specdojo:
  id: prj-0001:pjr-556r-release-v0-19-0
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  owner: DEV
  registered_at: "2026-12-18T22:34:12Z"
  due_on: "2026-12-24"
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

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
