---
specdojo:
  id: prj-0001:pjr-vwc5-stsd-undecided-section-name
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: BA
  registered_at: "2026-12-20T01:13:46Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-20T02:32:42Z"
  conclusion: stsd の rulebook・template・recipe と既存の stsd の成果物で、未決の論点の章名を「未決事項」に揃えた。
  derived_from:
    - PJR-MDBW
---

# PJR-VWC5 stsd の rulebook と template で、未決事項の章名を揃える

## 1. 概要

stsd-rulebook の章構成の表は「未決事項」、同じ rulebook の記述ガイドの章と stsd-template の章は「今後の検討メモ」で、名前が食い違う。1 つに揃え、sample と既存の stsd の成果物、検査の誤検出が出ないかも確かめる。

## 2. 入力

- 入力元: indie が ChatGPT に文書サイト（<https://docs.specdojo.org/ja/specdojo>）を見せて得たレビュー（specdojo-kata-review-2026-12-20.md、cli develop 1b8c55b 時点）。オーケストレーターが実物と照らして対応要否を決めた（2026-12-20）。
- 実物: cli の stsd-rulebook.md の 69 行目（表の「未決事項」）と 161 行目（6.6. 今後の検討メモ）、stsd-template.md の 76 行目（6. 今後の検討メモ）。

## 3. 完了条件

- specdojo-cli の stsd-rulebook の章構成の表と記述ガイドの章、stsd-template の章で、未決の論点を書く章の名前を 1 つに揃える。どちらに揃えるかは、他の rulebook の同じ役目の章の名前（「未決事項」が多いか）を数えて決め、理由を個票の対応結果に書く。
- stsd の sample と、specdojo-cli の product 文書の stsd の成果物（`stsd-*.md`）で、揃えた名前と違う章名があれば同じ名前に直す。直した文書の一覧を対応結果に書く。
- 条件付きの章（未決事項が無ければ省く章）の扱いの文は変えない。
- 検査: cli で `npm run lint:md`、`npm run lint:fm`、`npm run check:kata-column` を通す。
- CHANGELOG は変えない。個票の対応結果の「CHANGELOG に書く事項」の小節に、区分と行の文案を書く（利用者に影響が無ければ『なし』）。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | 他の template の章名を数え、揃え先を決める | BA | done | 見出しに「未決事項」を持つ template は 11 件、「今後の検討メモ」は stsd のみ |
| 2   | stsd の rulebook・template・recipe と stsd の成果物の章名を直す | BA | done | 下記の一覧 |
| 3   | lint を確認する | BA | done | `npm run lint:md`、`npm run lint:fm`、`npm run check:kata-column` が通った |

## 5. 対応結果

### 5.1. 揃え先の判断

「未決事項」に揃えた。見出しに「未決事項」を持つ template は prj-charter・bps・cdfd・pm-plan など 11 件あり、「今後の検討メモ」は stsd だけだったため。rulebook の章構成の表は元から「未決事項」で、条件付きの章の扱いの文は変えていない。

### 5.2. 直した文書

cli の `docs/ja/` 配下:

- `specdojo/rulebooks/stsd-rulebook.md`（6.6 の見出し）
- `specdojo/templates/stsd-template.md`（6 の見出し）
- `specdojo/recipes/stsd-recipe.md`（4.6 の見出しと本文の参照 2 箇所）
- `product/.../stsd-task-execution.md`、`stsd-deliverable.md`、`stsd-job-run.md`、`stsd-register-entry.md`（見出し。deliverable・job-run は本文の言及も）
- `product/.../stsd-routine-run.md`（「決定事項と今後の検討メモ」を「決定事項と未決事項」へ）

`stsd-sample.md` には該当の章名がなく、変更していない。検査の誤検出は lint の通過で確認した。

### 5.3. CHANGELOG に書く事項

- 区分: Changed
- 文案: stsd の rulebook・template・recipe で、未決の論点を書く章の名前を「未決事項」に統一した（旧「今後の検討メモ」）。

オーケストレーターの確かめ（2026-12-20）: 差分を読み、stsd の rulebook・template・recipe と product の stsd の成果物 5 件で、章名が「未決事項」に揃ったことを確かめた（develop に取り込み後、cli の docs の stsd に「今後の検討メモ」は残っていない）。親の検証は通っている。

## 6. 関連ドキュメント

- `specdojo:stsd-rulebook`
- `specdojo:stsd-template`
- `specdojo:stsd-recipe`
