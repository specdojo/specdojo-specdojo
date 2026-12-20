---
specdojo:
  id: prj-0001:pjr-89bf-dmd-recipe-template
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: low
  owner: BA
  registered_at: "2026-12-20T01:17:03Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-20T06:12:03Z"
  conclusion: dmd の recipe と template を draft で作り、grade で pass。
  derived_from:
    - PJR-GRWW
---

# PJR-89BF dmd の recipe と template を作る（データモデル記述）

## 1. 概要

dmd-rulebook の recipe・template は undecided だった。PJR-GRWW で「作る」と決めた（indie の承認、2026-12-20）。rulebook に沿った recipe と template を作り、rulebook の欄をその id に直して、grade で pass にする。

## 2. 入力

- 判断の理由（PJR-GRWW の案）: データモデル記述は手順で迷うため、recipe が役に立つ。章構成の雛形として template も役に立つ。
- 作るまで、rulebook の欄は undecided のまま残す。

## 3. 完了条件

- specdojo-cli に `dmd-recipe`（`docs/ja/specdojo/recipes/`）と `dmd-template`（`docs/ja/specdojo/templates/`）を作る。dmd-rulebook の規則と章構成に沿い、rulebook の規則を recipe で再定義しない。書き方は recipe・template の記述標準と、ready の似た型の recipe・template に合わせる。
- status は draft とする。
- dmd-rulebook の recipe・template の欄を、作った型の id（`specdojo:dmd-recipe`・`specdojo:dmd-template`）に直す。dmd の sample があれば、template の章構成と食い違わないかを確かめ、食い違いは直さずに対応結果に書く。
- 大きさ: 作った 2 件の `wc -c` を対応結果に書く。似た型の recipe・template の大きさを目安にし、大きく超えるときは理由を書く。
- 検査: cli で `npm run lint:md`、`npm run lint:fm`、`npm run validate:schema`、`npm run check:kata-column` を通す。統合の後にオーケストレーターが 2 件を grade し、結果を対応結果に書く。
- CHANGELOG は変えない。個票の対応結果の「CHANGELOG に書く事項」の小節に、区分と行の文案を書く（利用者に影響が無ければ『なし』）。

- 2 回目（2026-12-20 の grade の結果）: dmd-template は pass（91）。dmd-recipe（93）の F002（major、`vp-qe-kata-conformance`）は「rulebook・recipe・sample・template の型の宣言と H1 の規定を照らし、recipe が指す sample が DMD の成果物の完成例として一貫するように直す」という指摘。recipe の frontmatter の型の欄と、recipe の本文が sample として示す例・H1 の形が、dmd-rulebook と dmd-sample・dmd-template と一致しているかを照らし、食い違いを recipe 側で直す。rulebook・sample は変えない（食い違いが rulebook・sample 側にあるときは、直す案を対応結果に書く）。

## 4. 作業内容

| No  | 作業                                                          | 担当 | 状態 | メモ                                                               |
| --- | ------------------------------------------------------------- | ---- | ---- | ------------------------------------------------------------------ |
| 1   | `dmd-recipe` を作る（cli の `docs/ja/specdojo/recipes/`）     | BA   | done | draft                                                              |
| 2   | `dmd-template` を作る（cli の `docs/ja/specdojo/templates/`） | BA   | done | draft                                                              |
| 3   | dmd-rulebook の recipe・template の欄を直す                   | BA   | done | `specdojo:dmd-recipe`・`specdojo:dmd-template`                     |
| 4   | 検査（lint:md・lint:fm・validate:schema・check:kata-column）  | BA   | done | 通過。check:kata-column は参照表の dmd の行を直して通した          |
| 5   | 統合後の 2 件の grade                                         | BA   | open | executor は grade を起動できない。統合後にオーケストレーターが行う |

## 5. 対応結果

- 作成: cli の `docs/ja/specdojo/recipes/dmd-recipe.md` と `docs/ja/specdojo/templates/dmd-template.md`（いずれも draft）。rulebook の `recipe`・`template` の欄を `specdojo:dmd-recipe`・`specdojo:dmd-template` に直した。参照表 `deliverables-reference.md` の dmd の行に te・re を足した（`check:kata-column` の stale 解消）。
- 大きさ（`wc -c`）: recipe 12376 バイト、template 3901 バイト。似た型の cpd は recipe 8754・template 6440。recipe が大きいのは、rulebook の章が 10 あり、各章に問いとコツを置いたため。template は表と記入欄だけで小さい。
- sample との整合: `dmd-sample` の章構成（10 章の見出し・表の列）は template と食い違わない。見出しの `（_TERM_）` は sample の `（credit-data）` に対応する。
- 検査: lint:md・lint:fm・validate:schema は通過。check:kata-column は上の直しで通過。
- grade: 統合後にオーケストレーターが 2 件を実施する（結果は未記入）。
- 2 回目の grade: template は pass（91）。recipe の F002 に対応し、recipe 自身の `type: recipe` と成果物の `type: data` を区別し、sample の H1 と成果物の H1 の形式を明記した。sample と rulebook は変更していない。修正後の recipe の grade は統合後に再実施する。

### 5.1. CHANGELOG に書く事項

- 区分: Added
- 文案: データ移行設計（対象別）の recipe と template（`dmd-recipe`・`dmd-template`）を追加した。

オーケストレーターの確かめ（2026-12-20）: 2 回の直しを cli の develop に取り込み、grade で dmd-recipe が pass（100、指摘 0）、dmd-template が pass（91）。

## 6. 関連ドキュメント

- [[specdojo:dmd-rulebook|データ移行設計 作成ルール]]
- [[specdojo:dmd-sample|データ移行設計 sample]]
