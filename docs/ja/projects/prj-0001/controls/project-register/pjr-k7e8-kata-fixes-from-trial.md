---
specdojo:
  id: prj-0001:pjr-k7e8-kata-fixes-from-trial
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-21T23:30:34Z"
  due_on: "2026-12-26"
  completed_at: "2026-12-22T00:02:20Z"
  conclusion: 試行で見つかった型の誤り 4 件（STSD の共通の遷移、全体概要の雛形の記法、BES の承認者の欄、未決事項の表の列）を直した。
  derived_from:
    - PJR-9NRN
---

# PJR-K7E8 試行で見つかった型の誤りを直す（STSD・CDFD・BES）

## 1. 概要

SpecDojo 自身の試行で見つかった型の誤り 4 件（STSD の遷移の繰り返し、全体概要の雛形の D2、BES の雛形の承認者、未決事項の表の列）を直す

## 2. 入力

- SpecDojo 自身を題材にした試行（PJR-9NRN、2026-12-22）の比較の結果から

## 3. 完了条件

- PJR-9NRN の比較の結果（`cli:docs/ja/trials/specdojo-itself/trial-comparison.md`、ブランチ `feature/prj-0001/doc-trial-specdojo-itself`）の「型の誤り」`R-01`〜`R-04` を、`cli:docs/ja/specdojo/` の型で直す。
  - `R-01`: どの状態からでもどの終わりへも移れる題材で、STSD の遷移が同じ行の繰り返しになる。`stsd-mermaid-rulebook` などに、共通の遷移をまとめて書ける最小の決まりを足すか、今の決まりで足りる理由を書く。
  - `R-02`: `cdfd-overview-template` が、選ばないうちに D2 の採用を宣言する。rulebook の既定（Mermaid）と食い違わないように雛形を直す。
  - `R-03`: BES の雛形が、`bes-rulebook` が他の文書に任せる承認者・決定者などの記入を求める。どちらかにそろえる。
  - `R-04`: 未決事項の表の列が、`cdfd-rulebook` と `cdfd-overview-rulebook` で逆を向く。そろえる。
- 決まりを足すときは最小の文にし、同じ決まりを rulebook・recipe・template に重ねない。ほかの型と食い違わないかを、同じ種類の型を読んで確かめる。
- 範囲の外の文書は変えない。`status` は変えない。`CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」を書く。
- 整形・lint を流す。全件のテストと `docs:build` は親の検証が流す。報告の validations では、全件のテストを `not_applicable` とし、理由に「親の検証が流す」と書く（`not_run` は runner が失敗と扱う）。

## 4. 作業内容

| No  | 作業                                   | 担当     | 状態 | メモ                                                         |
| --- | -------------------------------------- | -------- | ---- | ------------------------------------------------------------ |
| 1   | `R-01`〜`R-04` を型で直す              | executor | done | 比較の結果の本文は読めず、完了条件の説明と型の現物から決めた |
| 2   | 同じ種類の型と食い違わないかを確かめる | executor | done | STSD、CDFD の 3 種類、BES と BES の一覧、BPS を読んだ        |
| 3   | 整形・lint を流す                      | executor | done | 全件の検査とテストは親の検証が流す                           |

## 5. 対応結果

型の誤り 4 件を `cli:docs/ja/specdojo/` で直した。

| 誤り   | 直し方                                                                                                                                                                                                                                           |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `R-01` | 遷移元だけが違う遷移を、共通の遷移として一つの遷移 ID と表の一行にまとめられる決まりを `stsd-rulebook` に足した。`stsd-mermaid-rulebook` には、図で遷移元ごとに矢印を描くことだけを足した                                                        |
| `R-02` | `cdfd-overview-template` の D2 の採用の宣言を、記法を選んで埋める欄に替えた。図と凡例の表は D2 の例として残し、D2 を宣言しなければ Mermaid へ置き換えると書いた。`cdfd-uc-template` の図の説明も、宣言がない場合は Mermaid とそろえた            |
| `R-03` | `bes-rulebook` に合わせ、`bes-template` から承認者・判断時期・決定者・確認担当・記録先の記入を外した。同じ情報を集めさせていた `bes-recipe` の 3 か所と、中身に承認条件がない `bes-rulebook` の行の名前も直した                                  |
| `R-04` | 未決事項の表を、論点と影響の 2 列にそろえた。決定者・決定時期は登録簿の個票で追う。全体概要とユースケース別の rulebook が既にこの決まりのため、外れていた `cdfd-rulebook`、`cdfd-template`、`cdfd-uc-template`、きぬやの橋渡しの sample を直した |

### 5.1. 前提と限界

- `trial-comparison.md` は別のブランチにあり、この run の環境では git の読み取りが許可されず、読めなかった。_ASSUMPTION_: 直す中身は、本書の完了条件にある `R-01`〜`R-04` の説明と、型の現物の食い違いから決めた。比較の結果の本文との照合が要る。

### 5.2. CHANGELOG に書く事項

- 変更: STSD で、遷移元だけが違う遷移を一つの遷移 ID と表の一行にまとめられるようにした（PJR-K7E8）。
- 変更: CDFD（プロセスグループ別）の未決事項の表を、論点と影響の 2 列にした。決定者・決定時期は登録簿の個票で追う（PJR-K7E8）。
- 修正: 全体概要の template が、記法を選ぶ前に D2 の採用を宣言していたのを直した（PJR-K7E8）。
- 修正: 業務イベント仕様の template と recipe が、rulebook で他の文書に任せる承認者・決定者の記入を求めていたのを直した（PJR-K7E8）。

### 5.3. 申し送り

- `trial-comparison.md` の「型の誤り」と、上の直し方を照らす。
- 既存の製品文書の CDFD 6 件（`cdfd-register`、`cdfd-orchestrator`、`cdfd-schedule`、`cdfd-exec-cycle`、`cdfd-project-config`、`cdfd-deprecation`）の未決事項の表に、決定者・決定時期の列が残る。範囲の外のため変えていない。直すときは、列の内容を個票へ移してから外す。
- 使い捨ての `tmp/k7e8.py` は、実行も削除も許可されず project の `tmp/` に残っている。commit の対象外である。

## 6. 関連ドキュメント

- 試行: [[prj-0001:pjr-9nrn-doc-trial-specdojo-itself]]
- 直した型: [[specdojo:stsd-rulebook]]、[[specdojo:stsd-mermaid-rulebook]]、[[specdojo:cdfd-rulebook]]、[[specdojo:bes-rulebook]]
