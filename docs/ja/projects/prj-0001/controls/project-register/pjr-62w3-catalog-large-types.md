---
specdojo:
  id: prj-0001:pjr-62w3-catalog-large-types
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  owner: DEV
  registered_at: "2026-12-23T22:19:18Z"
  due_on: "2026-12-31"
  derived_from:
    - PJR-AMVC
---

# PJR-62W3 カタログの規模 large から非推奨の型と移行用の型を外す

## 1. 概要

large の atc-index を後継の cbt-contracts に替え、dmd-index と mip-index を外す

## 2. 入力

- 2026-12-24 に indie が、監査の指摘と判断待ちの項目を推奨どおりに進めると承認した

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。2026-12-24 に indie が決めた。

- 規模 `large` に入る型が、`medium` の組に `sysd-index`・`ifx-index`・`cbt-policy`・`cbt-contracts`・`trc-requirements-to-specs` を足したものになる。`atc-index`・`dmd-index`・`mip-index` は `large` に入らず、`full` には残る。
- `cbt-contracts` をカタログの雛形に載せる場所と `depends_on` を rulebook に合わせて決め、理由を書く。`cbt-policy` に依存するなら、その順にする。
- 日本語版 `cli:docs/ja/specdojo/templates/dct-*-template.yaml` と英語版 `cli:docs/en/specdojo/templates/dct-*-template.yaml` の両方を直し、規模ごとの一覧を固定したテストを合わせる。作ったカタログが `catalog validate` を通る。
- 規模の説明の表（`cli:docs/ja/specdojo/rulebooks/dct-index-rulebook.md`）と英語版を合わせる。移行があるときは移行計画とデータ移行設計を足す、と広げる目安に書く。
- コマンドの説明と画面の `small|medium|large` に `full` を足す。
- `CHANGELOG.md` は変えない。保護された設定は変えない。CHANGELOG に書く事項は対応結果に書く。
- 整形・lint・関係する単体テストが通る。流せない検査は親の検証とオーケストレーターに任せる。許可されていないコマンドは試さず、報告の validations にも載せない。全件のテストと `docs:build` も validations に載せない。一時ファイルを残さない（消せなかったものは、パスを申し送りに書けばよい）。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
