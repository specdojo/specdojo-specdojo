---
specdojo:
  id: prj-0001:pjr-c8sb-security-guard-spec
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: hard
  owner: ARC
  registered_at: "2026-12-29T00:08:29Z"
  due_on: "2027-01-12"
  derived_from:
    - PJR-K34B
  depends_on:
    - PJR-G5KM
---

# PJR-C8SB agent の実行の守りの仕様を sf-execution-guard に書く

## 1. 概要

いつ何を確かめ、何が起きたら止め、どう表示して再開できるかを、外から見える振る舞いとして定める

## 2. 入力

- 要件は `nfr-security-safety`。カタログの項目は `dct-system-functions` の `sf-execution-guard`
- 今の振る舞いは `exec-config-guide` の守りの章と実装。既存の `sf-task-execution` と責務を分け、重ねて書かない

## 3. 完了条件

- `cli:docs/ja/product/010-business-specs/050-system-functions/sf-execution-guard.md` があり、`sf-rulebook` に合う。`sf-index` に機能の行がある
- 確かめる時点・対象・止まる条件・表示・終了コード・再開の仕方が、守りごとに分かり、要件 ID と対応する
- 実装と食い違う点は、仕様を実装に合わせて書き換えずに、対応結果に挙げる
- 検査は親の検証で確かめる

## 4. 作業内容

| No  | 作業                     | 担当 | 状態 | メモ |
| --- | ------------------------ | ---- | ---- | ---- |
| 1   | 仕様を書き、実装と照らす | ARC  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
