---
specdojo:
  id: prj-0003:pjr-capy-fix-first-kata-grade-findings
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0003:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-29T17:51:33Z"
---

# PJR-CAPY シナリオとスライドの型を、最初の採点の指摘に合わせて直す

## 1. 概要

2026-12-30 の採点（gd-biz-1230）で見つかった、型どうしの食い違いと重複を直す。

## 2. 入力

- 採点の結果は `docs/ja/projects/prj-0003/controls/grade/results/` か、近い場所の `biz.*.yaml` にある。`gd-biz-1230` の findings を正本として読む。
- 採点は、シナリオの rulebook 91・recipe 92・スライドの rulebook 93 が要修正、template 2 本 98・シナリオの sample 97・スライドの sample 100 が合格だった。
- 直す対象は `docs/ja/specdojo/` の `rulebooks/biz/`・`recipes/biz/`・`templates/biz/`・`samples/biz/psc-sample.md` である。
- オーケストレーターの判断。シナリオの sample の「架空の例の断り」は、「話す内容」には足さず、S-01 の「見せるもの」に「説明用に作った、店番の例」と小さく添えることだけを足す。スライドの sample のそのページには、すでに同じ文がある。recipe の決まりとも、これで合う。
- オーケストレーターの判断。シナリオの sample の「表の導入文を省く」指摘は採らない。ほかの sample と書き方をそろえるためである。
- 禁止事項の表は、型の共通の章なので残す。重複を減らすときは、禁止事項の側を短くするか、ほかの章の言い直しを削る。決まりの中身は減らさない。

## 3. 完了条件

- 採点の指摘が 1 件ずつ、直したか、採らない理由と一緒に、対応結果の表にある。
- 型どうし（rulebook・recipe・template・sample）で、持ち時間と質疑の扱い、資料だけの場合の扱い、ページの区切りの空行の決まりが食い違わない。
- 直した後の型で、シナリオの sample とスライドの sample が、変えた決まりに反していない。
- 指摘に無い決まりを足していない。`status` は `draft` のままである。
- 自分で変えたファイルに markdownlint と Prettier の検査を流して通す。全体の検査は親の検証で確かめる。

## 4. 作業内容

| No  | 作業                 | 担当 | 状態 | メモ |
| --- | -------------------- | ---- | ---- | ---- |
| 1   | 指摘に沿って直す     | DEV  | open | -    |
| 2   | 実物を読んで確かめる | PM   | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
