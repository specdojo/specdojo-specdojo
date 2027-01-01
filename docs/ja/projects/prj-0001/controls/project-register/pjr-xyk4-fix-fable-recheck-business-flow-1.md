---
specdojo:
  id: prj-0001:pjr-xyk4-fix-fable-recheck-business-flow-1
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2027-01-01T13:39:50Z"
  derived_from:
    - PJR-S00J
---

# PJR-XYK4 見直しで見つかった軽い食い違い 2 件を直す

## 1. 概要

PJR-S00J の N-01（変更要求の起票が図と出力に無い）と N-02（再開を記録できない場合の例外が無い）を直す

## 2. 入力

- PJR-S00J の「直したことで新しくできた食い違い」の N-01・N-02。直し方の列に従う
- PJR-S00J の注意点の 2（agent の申し送りで、止まった項目の個票を起票とみなすか）は、indie に確かめている。決まるまで、その点の記述は変えない

## 3. 完了条件

- N-01 が `cdfd-project-config` で直っている。`P-01-05` の完了条件・出力・データストアに、差を登録簿へ起票することが書いてあり、`P-12` の図の説明が、要求は登録簿に起票されていることを示している。登録簿なしで初期化した場合の扱いも書いてある。
- N-02 が `bps-register-resume-audit` で直っている。`S-04` に、再開を記録できない場合の例外があり、`cdfd-register` の例外と合っている。
- 図を変えたときは、番号と説明が一致している。
- `bps-config-change-proposal-approval` の、`PO` の後の空白の抜け（「前提条件」と `E-03`）を直してある。
- ほかの記述と `status` は変えていない。`catalog validate` と lint は親の検証で確かめる。

## 4. 作業内容

| No  | 作業                          | 担当 | 状態 | メモ |
| --- | ----------------------------- | ---- | ---- | ---- |
| 1   | N-01・N-02 と空白の抜けを直す | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
