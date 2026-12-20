---
specdojo:
  id: prj-0001:pjr-72ks-mtp-recipe-template
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: low
  owner: BA
  registered_at: "2026-12-20T01:17:34Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-20T05:48:22Z"
  conclusion: mtp の recipe と template を draft で作り、rulebook の欄を直した。grade で pass。
  derived_from:
    - PJR-GRWW
---

# PJR-72KS mtp の recipe と template を作る（移行計画）

## 1. 概要

mtp-rulebook の recipe・template は undecided だった。PJR-GRWW で「作る」と決めた（indie の承認、2026-12-20）。rulebook に沿った recipe と template を作り、rulebook の欄をその id に直して、grade で pass にする。

## 2. 入力

- 判断の理由（PJR-GRWW の案）: 移行計画の作り方に手順が要る。章構成の雛形として template も役に立つ。
- 作るまで、rulebook の欄は undecided のまま残す。

## 3. 完了条件

- specdojo-cli に `mtp-recipe`（`docs/ja/specdojo/recipes/`）と `mtp-template`（`docs/ja/specdojo/templates/`）を作る。mtp-rulebook の規則と章構成に沿い、rulebook の規則を recipe で再定義しない。書き方は recipe・template の記述標準と、ready の似た型の recipe・template に合わせる。
- status は draft とする。
- mtp-rulebook の recipe・template の欄を、作った型の id（`specdojo:mtp-recipe`・`specdojo:mtp-template`）に直す。mtp の sample があれば、template の章構成と食い違わないかを確かめ、食い違いは直さずに対応結果に書く。
- 大きさ: 作った 2 件の `wc -c` を対応結果に書く。似た型の recipe・template の大きさを目安にし、大きく超えるときは理由を書く。
- 検査: cli で `npm run lint:md`、`npm run lint:fm`、`npm run validate:schema`、`npm run check:kata-column` を通す。統合の後にオーケストレーターが 2 件を grade し、結果を対応結果に書く。
- CHANGELOG は変えない。個票の対応結果の「CHANGELOG に書く事項」の小節に、区分と行の文案を書く（利用者に影響が無ければ『なし』）。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | mtp-rulebook・sample・似た型の recipe/template を確認する | BA | done | pm-communication-plan の recipe・template を書き方の手本にした |
| 2   | `mtp-recipe`・`mtp-template` を draft で作る | BA | done | cli の `docs/ja/specdojo/recipes/`・`templates/` |
| 3   | mtp-rulebook の recipe・template の欄を直す | BA | done | `specdojo:mtp-recipe`・`specdojo:mtp-template` |
| 4   | 検査を実行する | BA | done | `lint:md`・`lint:fm`・`validate:schema` とビルド済み CLI による同等の index 検査は通過。`check:kata-column` は親に委ねる |
| 5   | 統合後に 2 件を grade する | オーケストレーター | open | executor は grade を起動できない |

## 5. 対応結果

### 5.1. 実施内容

- cli に `specdojo:mtp-recipe`（status draft）と `specdojo:mtp-template`（status draft）を作った。rulebook の 9 章の順序に沿い、規則は再定義せず参照した。
- mtp-rulebook の `recipe`・`template` を作った型の id に直した。
- mtp-sample の章（1 概要（index）〜 9 関連ドキュメント）は template の章構成と食い違わない。

### 5.2. 大きさ

- `mtp-recipe.md`: 5002 バイト（似た型の `pm-communication-plan-recipe.md` は 5173 バイト）。
- `mtp-template.md`: 2034 バイト（`pm-communication-plan-template.md` は 1765 バイト）。章が 9 つあり、表が 4 つあるため、目安をやや超える。

### 5.3. 検査

- `npm run lint:md`・`npm run lint:fm`・`npm run validate:schema`: 通過。
- `node dist/specdojo.js build --only index` で `deliverables-reference.md` を再生成し、`node dist/specdojo.js index kata-column --check` は通過した。`npm run check:kata-column` は sandbox の IPC 制限で起動できず、親の検証に委ねる。

### 5.4. 残課題

- 統合後の grade（2 件）はオーケストレーターが行い、結果をここに書く。

### 5.5. CHANGELOG に書く事項

- 区分: Added
- 文案: 移行テスト計画（mtp）の recipe と template を追加した。

オーケストレーターの確かめ（2026-12-20）: cli の develop に取り込み（生成物 deliverables-reference.md の衝突は作り直して解いた）、grade で mtp-recipe（95）・mtp-template（97）がどちらも pass。check:kata-column は Up to date。

## 6. 関連ドキュメント

- [[specdojo:mtp-rulebook]]
- [[specdojo:mtp-recipe]]
- [[specdojo:mtp-template]]
- [[specdojo:mtp-sample]]
