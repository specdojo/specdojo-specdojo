---
specdojo:
  id: prj-0001:pjr-8fg8-catalog-evidence-refs-implementation
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: low
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-09T12:03:47Z"
  derived_from:
    - PJR-4FZY
---

# PJR-8FG8 カタログの evidence_refs の re-export の参照を処理の本体へ替える

## 1. 概要

SOL-06。カタログの evidence_refs が指す re-export（src/exec/exec.ts など）65 件を処理の本体へ替え、hash を取り直す

## 2. 入力

- 対象は 65 件の参照。hash の取り直しを伴う
- PJR-4FZY の完了条件 2（量が多い指摘は別の todo に分けてよい）に従い、4FZY の executor が分ける候補とした。詳しい案は 4FZY の対応結果にある

## 3. 完了条件

- 成果物カタログ（`docs/ja/projects/prj-0001/010-deliverables-catalog/dct-*.yaml`）の `evidence_refs` のうち、re-export だけのファイル（例: `cli:src/exec/exec.ts`）を指す参照を、その `symbol` を実際に定義しているファイルへ替える。対象の数え方（どのファイルを re-export だけとみなしたか）と、替えた件数を対応結果に書く。4FZY の監査では 65 件。
- `symbol` が無い参照（ファイル全体）は、re-export の先の複数のファイルのどれを根拠にするかを文書の中身から決め、決められないものは替えずに対応結果に一覧で残す。
- 替えた後に `npx specdojo catalog validate` が通り、`npx specdojo trace stale` を流して、替えた参照を持つ文書の一覧（`changed`・`added`・`removed`）を対応結果に書く。baseline の取り直し（`trace confirm`）は executor が行わない。人の確認として、利用者かオーケストレーターが朝に行う。
- 親の検証（文書の検査・schema の検査を含む）が通る。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
