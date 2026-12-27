---
specdojo:
  id: prj-0001:pjr-d0kx-release-0-22-0
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  owner: DEV
  registered_at: "2026-12-27T06:28:05Z"
  due_on: "2026-12-30"
---

# PJR-D0KX 0.22.0 を公開する

## 1. 概要

0.21.0 の後にまとめた機能の追加と不具合の修正を、マイナー版 0.22.0 として公開する。

## 2. 入力

- 利用者の承認（2026-12-27）: commit メッセージの skill の反映と、0.22.0 の準備の開始。push・公開は別に承認を得る
- リリースの方針: v1 に向けて、マイナーはまとめて出し、不具合の修正はパッチで出す（PJR-VKB5）

## 3. 完了条件

- `CHANGELOG.md` に 0.22.0 の節があり、0.21.0 の後に close した項目の「CHANGELOG に書く事項」がすべて入っている。移行の注意が、利用者のすることの順に読める。
- 公開の候補で `npm run check:release` と `npm run docs:build` が通り、`npm audit --omit=dev --audit-level=high` の指摘が無い。隣のリポジトリも自分の設定も無い複製で、`ci.yml` と同じ段が通る。
- `npm pack` した版を空のリポジトリに入れ、日本語と英語のそれぞれで、`init`・`register add`・`exec run --register` が通る。0.21.0 からの更新（`update --files-only`、新しい skill の追加を含む）も通る。
- 0.21.0 の後のコードの変更のうち、まだ監査していない分（2026-12-27 の統合・取り込み・commit の題名の変更）を、書いた agent と別の agent が読み、重い指摘が残っていない。
- 版の更新（`specdojo` と、変更のあった `packages/*`）は feature ブランチで用意する。push・PR・公開は、indie の承認を得てから行う。
- 文書サイトを npm より先に公開する。新しく案内するページの URL が、npm の公開の時に開ける。
- 公開の後に npm から入れた版で導入を確かめ、`specdojo-specdojo` の依存を上げる todo を起票する。

- リリースの skill の「更新の修正要否の確認」（2026-12-27 に追加）を行う。差分の判断と、0.21.0 で `init` した claude と codex のリポジトリの正式な経路での更新の結果を、対応結果に書く。

## 4. 作業内容

| No  | 作業                                             | 担当         | 状態 | メモ |
| --- | ------------------------------------------------ | ------------ | ---- | ---- |
| 1   | 変更履歴を照合し、版を上げて 0.22.0 の節を書く   | orchestrator | open | -    |
| 2   | まだ監査していないコードの変更を読む             | orchestrator | open | -    |
| 3   | 公開前の検査と、固めた版での導入を確かめる       | orchestrator | open | -    |
| 4   | `develop` へ取り込む                             | orchestrator | open | -    |
| 5   | push・PR・公開                                   | indie        | open | -    |
| 6   | 公開した版を確かめ、依存を上げる todo を起票する | orchestrator | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
