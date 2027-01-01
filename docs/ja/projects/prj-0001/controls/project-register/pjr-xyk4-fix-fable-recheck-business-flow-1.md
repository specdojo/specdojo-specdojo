---
specdojo:
  id: prj-0001:pjr-xyk4-fix-fable-recheck-business-flow-1
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2027-01-01T13:39:50Z"
  completed_at: "2027-01-01T13:48:04Z"
  conclusion: N-01・N-02 と空白の抜けを直した。12 文書は見直しの指摘が 0 件になった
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

| No  | 作業                          | 担当 | 状態 | メモ                                       |
| --- | ----------------------------- | ---- | ---- | ------------------------------------------ |
| 1   | N-01・N-02 と空白の抜けを直す | DEV  | done | 3 文書を直した。内容は「対応結果」のとおり |

## 5. 対応結果

- N-01（[[cdfd-project-config]]）: `P-01-05` の完了条件・主要出力・データストアと、登録簿の利用の説明に、既存構成との差を登録簿へ起票することを足した。`P-01` の図に起票の線を 21 として足し、差を `P-12-01` へ渡す線を 22 に変えて、図の説明も合わせた。`P-12` の図は変えず、説明に、1・2 は登録簿に起票された要求で、3 はその起票の時点で成立すると書いた。
- 登録簿なしで初期化した場合: 差を示すだけで起票せず、変更要求は登録簿を用意して起票した時点で成立する、と書いた。[[bps-config-change-evaluation]] の `T-01`（起票がなければ非起動とし、起票を求める）から導いた。
- N-02（[[bps-register-resume-audit]]）: `S-04` の例外に `E-04`（終了済み項目の再開を記録できない）を新しく置いた。[[bps-register-required]] の `E-01`・`E-02` には活動中の項目の再開が含まれないため、参照だけにはしなかった。原因ごとの扱いは [[cdfd-register]] の `E-02-04`〜`E-02-09` を参照する。例外に対応する受入観点も 1 行足した。
- 空白の抜け（[[bps-config-change-proposal-approval]]）: 「前提条件」と `E-03` の `PO` の後に空白を入れた。
- 変えていないもの: agent の申し送りと起票の関係の記述（PJR-S00J の注意点の 2。indie の判断待ち）と、各文書の `status`。
- 残課題: なし。`catalog validate` と lint は親の検証で確かめる。

## 6. 関連ドキュメント

- 根拠: [[prj-0001:pjr-s00j-fable-recheck-business-flow-1]]、[[prj-0001:pjr-ae64-business-flow-decisions-1]]
- 直した文書: [[cdfd-project-config]]、[[bps-register-resume-audit]]、[[bps-config-change-proposal-approval]]
