---
specdojo:
  id: prj-0003:pjr-1qxw-fix-second-kata-grade-findings
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0003:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-29T18:15:29Z"
  completed_at: "2026-12-29T18:29:11Z"
  conclusion: 再採点の指摘 4 件を直した。7 本のうち 6 本が合格、シナリオの rulebook は 97 点で、残りは同じ決まりの重複の指摘だけ
---

# PJR-1QXW シナリオとスライドの rulebook・recipe の、再採点の指摘 4 件を直す

## 1. 概要

2026-12-30 の再採点（gd-biz-1230b）で残った 4 件を直す。シナリオの rulebook だけが 95 点で要修正だった。

## 2. 入力

- 指摘 1（`rulebooks/biz/psc-rulebook.md`、重い）。場面と場面以外の時間の合計を持ち時間と合わせる決まりが、本文・合格条件・禁止事項の 3 か所で言い直されている。質疑の例外を含む決まりは「場面の一覧」に置き、合格条件と禁止事項はそこを名前で指す短い文にする。禁止の理由は残す。
- 指摘 2（同じ文書、軽い）。「場面ごとに `###` の見出しを立てる」は骨組みの指定なので、見出しの段は template に任せ、場面ごとに ID・名前と必須の項目をそろえる、という中身の決まりを残す。
- 指摘 3（`recipes/biz/psc-recipe.md`、軽い）。時間を測る手順が「資料だけ」にも要るように読める。「発表」と「両方」に限り、「資料だけ」では省くと書く。
- 指摘 4（`rulebooks/biz/psd-slidev-rulebook.md`、軽い）。区切りの直後の空行と、Frontmatter を分けないことが、本文と禁止事項で重なる。条件と理由は本文に集め、禁止事項は節の名前で指す短い文にする。
- シナリオの sample の指摘 2 件は採らない。1 件は前の項目で採らないと決めた。もう 1 件（架空の例の断り）は、S-01 の「見せるもの」に入れてあり、直っている。

## 3. 完了条件

- 4 件とも、上の入力のとおりに直っている。決まりの中身と、禁止の理由が減っていない。
- 指摘に無い変更を足していない。`status` は `draft` のままである。
- 自分で変えたファイルに markdownlint と Prettier の検査を流して通す。全体の検査は親の検証で確かめる。

## 4. 作業内容

| No  | 作業                 | 担当 | 状態 | メモ                                       |
| --- | -------------------- | ---- | ---- | ------------------------------------------ |
| 1   | 指摘に沿って直す     | DEV  | done | 4 件                                       |
| 2   | 実物を読んで確かめる | PM   | done | PM が行う確認のため、executor は実行しない |

## 5. 対応結果

入力の 4 件を直した。

- [[biz:psc-rulebook]]: 合計の決まりは「場面の一覧」に残し、合格条件と禁止事項はそこを指す短い文にした（禁止の理由は維持）。場面ごとの `###` 見出しの指定は、ID・名前と必須の項目をそろえる決まりに改めた。
- [[biz:psc-recipe]]: 「声に出して測る」は `発表` と `両方` に限り、`資料だけ` では省くと書いた。
- [[biz:psd-slidev-rulebook]]: Frontmatter を分けない理由を本文へ移し、禁止事項の 2 行は節の名前で指す短い文と短い理由にした。空行の条件と理由は本文に既にある。

残課題は、作業内容 No 2 の PM による確認である。

## 6. 関連ドキュメント

- [[biz:psc-rulebook]]
- [[biz:psc-recipe]]
- [[biz:psd-slidev-rulebook]]
