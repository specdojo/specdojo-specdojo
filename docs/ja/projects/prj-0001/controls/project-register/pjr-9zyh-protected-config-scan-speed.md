---
specdojo:
  id: prj-0001:pjr-9zyh-protected-config-scan-speed
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-27T19:10:22Z"
  due_on: null
  block_reason: "parent validation failed: cli:typecheck, cli:test-unit"
  derived_from:
    - PJR-QMYP
  commit_type: fix
  commit_scope: exec
---

# PJR-9ZYH 起動前後の保護の確認を、大きい作業ツリーでも速くする

## 1. 概要

下の階層まで守る設定を探すため、除外済みの大きいフォルダがある本体の作業ツリーで、確認に数秒から数十秒かかる。

## 2. 入力

- 由来: PJR-QMYP の確かめ（オーケストレーター、2026-12-28）。`docs/` などの下の階層も守るため、作業ツリー全体を探すようになった
- 測った時間（1 回の確認）: run の作業ツリーでは約 0.05 秒が約 0.2 秒。除外済みの `tmp/`（約 5,500 個のフォルダ、1 GB）がある本体の作業ツリーでは約 0.1 秒が約 6 秒、最初の 1 回は 42 秒
- 影響するのは、本体の作業ツリーで直接動かす実行（in-place）と、同じ確認を通るほかの実行（採点や試しの実行が通るかは調べる）
- 本体の作業ツリーの `tmp/` にほかの作業が設定を置くと、agent が変えたと誤って止まるおそれもある（PJR-QMYP の残課題）
- 入れる版: 0.23.0

## 3. 完了条件

- 除外済みの大きいフォルダがある作業ツリーでも、起動前後の確認の時間が実用になる。目標は、`tmp/` に 5,000 個のフォルダがある一時のリポジトリで 1 回 1 秒以内とし、測った結果を対応結果に書く。
- agent が除外の規則を同時に変えても、守る設定の追加・変更を見落とさない（起動の前の規則で決めるなど）。案を比べ、選んだ理由を書く。
- 起動の前から除外されていて、検査の道具も git も読まない場所への、ほかの作業の書き込みで止まらない。
- 今守っている名前の範囲を、run の作業ツリーで狭めない。
- テストで上の場合を確かめてある。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ |
| --- | -------------------------------------- | ---- | ---- | ---- |
| 1   | 由来の項目の対応結果を読み、再現を試す | DEV  | open | -    |
| 2   | 直してテストを足す                     | DEV  | open | -    |
| 3   | 対応結果にまとめる                     | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
