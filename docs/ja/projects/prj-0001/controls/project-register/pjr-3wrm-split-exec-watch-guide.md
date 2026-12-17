---
specdojo:
  id: prj-0001:pjr-3wrm-split-exec-watch-guide
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  owner: DEV
  registered_at: "2026-12-17T21:24:17Z"
  due_on: "2026-12-24"
  derived_from:
    - PJR-VD9B
---

# PJR-3WRM 実行の見張りのガイドを、登録簿運用ガイドから分ける

## 1. 概要

登録簿の使い方と、止まった実行の見張りでは、読む人と場面が違うため分ける

## 2. 入力

- 利用者の承認（indie、2026-12-18）: 分割する

## 3. 完了条件

- `cli:docs/ja/specdojo/guides/exec-watch-guide.md`（実行の見張りガイド）を新しく作り、`register-operation-guide` の「止まった実行を見張る」「止まった実行に手当てを打つ」「立ち上げたままのオーケストレーターと共存する」「判断が要る止まりの診断案」を移している。規則・手順・既定値の意味は変えず、抜けがない。
- `register-operation-guide` には、見張りが何をするかの短い 1 段落と新しいガイドへの参照だけを残す。「よその project から来た項目を仕分ける（受信箱）」は登録簿のガイドに残す。
- 移した章を見出しの名前や文書で指す参照（`command-reference`・`routine-operation-guide`・`exec-config-guide`・`orchestrator-operation-guide`・`plan-result-lifecycle-guide`・型・`src` の文言とテスト）を、新しいガイドへ直している。
- 新しいガイドが `guide-authoring-standard` の構成に沿い、`status` は `draft` とする。文書の一覧（サイトのサイドバーの設定が要る場合はそれも）と、プロジェクトの `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-framework-docs.yaml` に、ほかのガイドと同じ形で載せている。
- 移すのに要らない書き直しはしない。
- `CHANGELOG.md`・依存・`package.json`・保護された設定は変えない。対応結果の「CHANGELOG に書く事項」に区分と文案を書く。
- 型検査・テスト・lint は親の検証で確かめる。executor は、流していないコマンドを検証の欄に書かない。採点と実際の実行での確かめはオーケストレーターが行う。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
