---
specdojo:
  id: prj-0003:pjr-bmf1-readme-deck-list
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0003:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-30T03:13:54Z"
  completed_at: "2026-12-30T03:16:08Z"
  conclusion: README に資料の一覧と、資料ごとの開き方・静的サイトの作り方を書いた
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
| 1   | README を直して組み立てで確かめる | DEV  | done | -    |

## 5. 対応結果

- 実施内容: `specdojo-presentations:README.md` に資料の一覧（題、資料、シナリオ）の章を足し、根の `slides.md` が見本であることと、資料を指定して開く・静的サイトを作るコマンドを書いた。
- 確認: `npm run build -- presentations/specdojo-intro/slides.md` が通ることを確かめた（出力の `presentations/specdojo-intro/dist/` は削除が権限で拒否されたため残っている。`.gitignore` の対象で commit には入らない）。`dev` と `dev:host` は起動して確かめていない。
- 残課題: なし。

## 6. 関連ドキュメント

- [[prj-0003:pjr-index|プロジェクト登録簿]]（PJR-PHYD: 最初の紹介の資料、PJR-EMTT: シナリオ）
