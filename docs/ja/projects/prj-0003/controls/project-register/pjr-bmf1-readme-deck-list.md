---
specdojo:
  id: prj-0003:pjr-bmf1-readme-deck-list
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0003:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-30T03:13:54Z"
---

# PJR-BMF1 README に、資料の一覧と資料ごとの開き方を書く

## 1. 概要

specdojo-presentations の README はひな形の slides.md の開き方だけを説明していて、presentations/ にある実際の資料の場所と開き方が分からない

## 2. 入力

- 資料は `specdojo-presentations` の `presentations/` にある。最初の紹介の資料は PJR-PHYD、シナリオは PJR-EMTT で作った
- `package.json` と、根にある仮の `slides.md` は変えない。`package.json` の script の追加は、オーケストレーターが別に扱う

## 3. 完了条件

- README に、今ある資料の一覧（題、場所、シナリオの場所）がある
- 資料ごとの開き方と静的サイトの作り方が、今の `package.json` のまま動くコマンドで書いてある。書いたコマンドの組み立てを 1 回流して、通ることを確かめてある
- 仮の `slides.md` が見本であることが分かる
- 変えるのは `README.md` だけで、章の番号が続いている
- `npm run format:check` が通る

## 4. 作業内容

| No  | 作業                              | 担当 | 状態 | メモ |
| --- | --------------------------------- | ---- | ---- | ---- |
| 1   | README を直して組み立てで確かめる | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
