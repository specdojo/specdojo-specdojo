---
specdojo:
  id: prj-0001:pjr-nfg6-kata-follow-up-from-grade-1222
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: BA
  registered_at: "2026-12-21T15:26:53Z"
  due_on: "2026-12-26"
  completed_at: "2026-12-21T21:35:17Z"
  conclusion: CDFD・BPS・BR・BAC・sample の標準・カタログの template に残った重複と食い違いを直した。
---

# PJR-NFG6 採点と通しの作業で残った型の食い違いをまとめて直す

## 1. 概要

CDFD・BPS・BR・BAC・sample の標準・カタログの template に残った重複と食い違いを直す

## 2. 入力

- PJR-BS04・PJR-NS0Y・PJR-R2SE の申し送りと、12/21〜12/22 の採点の重い指摘をまとめたもの
- indie の依頼（2026-12-21）: Claude に余裕があるので、並列度を上げて進める

## 3. 完了条件

対象は次のファイルだけとする。

- `cli:docs/ja/specdojo/rulebooks/cdfd-d2-sequence-rulebook.md`
- `cli:docs/ja/specdojo/rulebooks/cdfd-uc-rulebook.md`
- `cli:docs/ja/specdojo/samples/cdfd-uc-sample.md`
- `cli:docs/ja/specdojo/rulebooks/bps-rulebook.md`
- `cli:docs/ja/specdojo/recipes/bps-recipe.md`
- `cli:docs/ja/specdojo/recipes/br-recipe.md`
- `cli:docs/ja/specdojo/rulebooks/bac-rulebook.md`
- `cli:docs/ja/specdojo/standards/sample-authoring-standard.md`
- `cli:docs/ja/specdojo/samples/prj-scope-sample.md`
- `cli:docs/ja/specdojo/templates/dct-project-management-template.yaml`

直すこと:

- D2 シーケンス図とユースケース別 CDFD の rulebook: 同じ決まりを 3 か所以上で言い直している（採点の major）。決まりは記述ガイドの 1 か所に置き、完成判定と禁止事項は参照と固有の理由にする。決まりの中身は変えない。
- ユースケース別 CDFD: 文数の決まりと sample の食い違い、共用領域のデータストアの描き方の境界、「判断者」と「決定者」の呼び名を、rulebook と sample でそろえる。template の側を変える必要があれば文案を対応結果に書く。
- G-29（BR・BPS の recipe）: 過去に出した結果を取り消す・打ち消す業務で、元の内容をどの記録から得るか、後でマスタが変わっても元の内容のままかを、入力の問いに足す。
- G-30（BPS の rulebook「処理」）: BR を適用するステップの完了条件に BR の場合分けを書き写さず、「適用した規則が返す結果がそろった」のように書く決まりを足す。
- BAC の rulebook: 新規の ID の付け方を、ID・ファイル命名標準（置き場で namespace を選ぶ）に合わせる。
- sample の標準: 通しの sample の名前は、ID・ファイル命名標準の「一つの題材で通しの文書を作るときのID」に従うことを足す。prj-scope の sample: 記録先を、登録簿の変更要求（`change-request`）の項目に合わせる。
- プロジェクト管理のカタログの template: `pm-members` の概要と完了条件を、人の名簿だけを扱う `pm-members` の rulebook に合わせる（agent は `.specdojo/agent-members.yaml`）。
- 直した点ごとに、直した箇所を対応結果に表で書く。
- 決まりを足すときは最小の文にし、同じ決まりを rulebook・recipe・template に重ねない。ほかの型と必須・禁止・推奨の強さを食い違わせない。
- 範囲の外の文書は変えない。`status` は変えない。`CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」を書く。一時ファイルを残さない。
- 整形・lint・関係する単体テストを流す。全件のテストと `docs:build` は親の検証で確かめるので、流せないことだけを理由に incomplete にしない。

## 4. 作業内容

| No  | 作業                                                         | 担当               | 状態 | メモ                                            |
| --- | ------------------------------------------------------------ | ------------------ | ---- | ----------------------------------------------- |
| 1   | CDFD の rulebook 2 本と sample の重複・食い違いを直す        | BA                 | done | 採点の major 2 件と、完了条件に挙がった食い違い |
| 2   | BPS・BR・BAC の型を直す                                      | BA                 | done | G-29・G-30 と新規 ID の付け方                   |
| 3   | sample の標準・スコープの sample・カタログの template を直す | BA                 | done | -                                               |
| 4   | 変えた文書の整形と lint を流す                               | BA                 | done | 全件のテスト・lint・`docs:build` は親の検証     |
| 5   | 統合の後に、変えた 10 文書を grade する                      | オーケストレーター | open | executor は採点を起動できないため残す           |

## 5. 対応結果

### 5.1. 直した箇所

パスは `cli:docs/ja/specdojo/` からの相対で示す。

| 直すこと                      | 決めたこと                                                                                                                                                             | 直した箇所                                                                                                                        |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| D2 シーケンス図の重複         | 起点のイベント・手順の番号・内部を描かないことの決まりと理由は記述ガイドだけに置く。縦の線にする要素は、Mermaid シーケンス図の rulebook が参照しているので今の節に残す | `rulebooks/cdfd-d2-sequence-rulebook.md` の「位置づけと用語定義」「縦の線と出来事」「受け渡しの矢印」「凡例と可読性」「禁止事項」 |
| D2 シーケンス図の軽い指摘     | 絵文字は共通凡例が採用した場合だけ付ける（D2 記法ルールの「任意」に合わせる）。例は色を省いていると断る。前の図の形を前提にした文を言い直す                            | 同じ文書の「縦の線と出来事」「受け渡しの矢印」                                                                                    |
| ユースケース別 CDFD の重複    | 完成判定は確かめ方と節への参照、禁止事項は節への参照と固有の理由にする。理由の欄の「-」を無くす                                                                        | `rulebooks/cdfd-uc-rulebook.md` の導入文、「本文要件」「適用範囲」「完成判定」「禁止事項」                                        |
| 文数の食い違い                | 1 文の決まりを残し、sample を合わせる                                                                                                                                  | `samples/cdfd-uc-sample.md` の「適用範囲」「例外時の戻り」                                                                        |
| 共用領域のデータストアの境界  | 共用領域だけが読み書きするデータストアは内部として省き、ほかの参加単位も読み書きするものとの線は残す                                                                   | rulebook の「描き方の選択」。sample は仕入記録の行・ノード・線を外し、図の注記に委ねる先を書いた                                  |
| 「判断者」と「決定者」        | 判断者は業務の判断を担う役割、決定者は未決の論点を決める人とする。未決事項の表は 2 列とし、決定者・決定時期は登録簿で追う（全体概要と BPS の rulebook に合わせる）     | rulebook の「未決事項」。sample には未決事項の章が無く、直す箇所は無い                                                            |
| G-29                          | 取り消し・打ち消しの元の内容をどの記録から得るか、マスタが変わっても元のままかを問う                                                                                   | `recipes/br-recipe.md` の「各章の書き方」の入力、`recipes/bps-recipe.md` の「入力と処理」                                         |
| G-30                          | BR を適用するステップの完了条件に、BR の場合分けを書き写さない                                                                                                         | `rulebooks/bps-rulebook.md` の「処理」                                                                                            |
| BAC の新規 ID                 | 置き場で選び、プロダクト文書では namespace を付けない                                                                                                                  | `rulebooks/bac-rulebook.md` の「ファイル命名・ID規則」                                                                            |
| 通しの sample の名前          | ID・ファイル命名標準の節に従う                                                                                                                                         | `standards/sample-authoring-standard.md` の「出力フォーマットと命名」                                                             |
| スコープの sample の記録先    | 変更入口と記録先を、登録簿の変更要求の項目にそろえる                                                                                                                   | `samples/prj-scope-sample.md` の「スコープ変更方針」                                                                              |
| `pm-members` の概要と完了条件 | 人の名簿だけを扱い、agent は `.specdojo/agent-members.yaml` とする                                                                                                     | `templates/dct-project-management-template.yaml` の `pm-members`                                                                  |

### 5.2. 範囲の外に残る食い違い（文案）

- `templates/cdfd-uc-template.md` の「未決事項」: 「決定者」「決定時期」の 2 列を外し、「論点」「影響するケース・参加単位」の 2 列にする。コメントに「決定者・決定時期は登録簿の個票で追い、表に列を足さない」を足す。
- `rulebooks/cdfd-rulebook.md` と `templates/cdfd-template.md` の「未決事項」: プロセスグループ別だけが「決定者」「決定時期」の列を求めている。同じ 2 列の形にそろえるかを決める。
- 非推奨の変更要求ログを参照する sample が残る: `prj-success-criteria-and-acceptance-criteria-sample`・`prj-assumptions-constraints-dependencies-sample`・`pm-risk-register-sample`・`pm-issue-log-sample`・`pm-communication-plan-sample`。参照先を登録簿の変更要求（`change-request`）の項目に替える。

### 5.3. 検証結果

- 変えた 9 つの Markdown・1 つの YAML と本個票を prettier で整形し、Markdown は markdownlint で確かめた。
- 単体テスト・`test:docs`・lint・schema・全件のテスト・`docs:build` は、親の検証の結果を正とする。

### 5.4. CHANGELOG に書く事項

- 区分: Changed。ユースケース別 CDFD の型で、共用領域だけが読み書きするデータストアを図から省くことと、未決事項の表を 2 列にすることを決め、sample を合わせた。
- 区分: Changed。D2 シーケンス図とユースケース別 CDFD の rulebook で、重なっていた決まりを記述ガイドにまとめた。
- 区分: Changed。BR・BPS の recipe に取り消し・打ち消しの元の内容を確かめる問いを、BPS の rulebook に BR の場合分けを完了条件へ書き写さない決まりを足した。
- 区分: Changed。業務受入条件の新規 ID を、プロダクト文書では namespace なしの `bac-<subject>` とした。
- 区分: Changed。sample の標準に通しの sample の名前の決まりを足し、スコープの sample の記録先を登録簿の変更要求の項目にした。
- 区分: Fixed。プロジェクト管理のカタログの template で、`pm-members` を人の名簿だけを扱う説明に直した。

### 5.5. 申し送り

1. sample の標準が参照する「一つの題材で通しの文書を作るときのID」は PJR-NS0Y で新設した節で、本作業の worktree の ID・ファイル命名標準にはまだ無い。統合の後に、節があることを確かめる。
2. 統合の後に、変えた 10 文書を grade する。
3. 「範囲の外に残る食い違い」を別の todo で直すかを決める。
4. worktree の `tmp/nfg6.py`（使わなかった編集用のスクリプト。commit の対象外）を消す。executor は削除を許可されていないため残った。

## 6. 関連ドキュメント

- [[prj-0001:pjr-bs04-kata-business-specs-from-kinuya-run]]: G-29・G-30 の文案
- [[prj-0001:pjr-ns0y-kata-project-docs-from-kinuya-run]]: BAC・sample の標準・スコープの sample の文案
- [[prj-0001:pjr-r2se-kinuya-accounting-run1]]: 番号ごとの観測
- [[specdojo:cdfd-d2-sequence-rulebook]]・[[specdojo:cdfd-uc-rulebook]]・[[specdojo:bps-rulebook]]・[[specdojo:bac-rulebook]]・[[specdojo:sample-authoring-standard]]: 直した主な型
