---
specdojo:
  id: prj-0001:pjr-w2q3-sac-recipe-template
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: low
  owner: BA
  registered_at: "2026-12-20T01:17:18Z"
  due_on: "2026-12-24"
  block_reason: executor rate limit reached
  derived_from:
    - PJR-GRWW
---

# PJR-W2Q3 sac の recipe と template を作る（システム受入条件仕様）

## 1. 概要

sac-rulebook の recipe・template は undecided だった。PJR-GRWW で「作る」と決めた（indie の承認、2026-12-20）。rulebook に沿った recipe と template を作り、rulebook の欄をその id に直して、grade で pass にする。

## 2. 入力

- 判断の理由（PJR-GRWW の案）: 受入基準の導き方に手順が要る。章構成の雛形として template も役に立つ。
- 作るまで、rulebook の欄は undecided のまま残す。

## 3. 完了条件

- specdojo-cli に `sac-recipe`（`docs/ja/specdojo/recipes/`）と `sac-template`（`docs/ja/specdojo/templates/`）を作る。sac-rulebook の規則と章構成に沿い、rulebook の規則を recipe で再定義しない。書き方は recipe・template の記述標準と、ready の似た型の recipe・template に合わせる。
- status は draft とする。
- sac-rulebook の recipe・template の欄を、作った型の id（`specdojo:sac-recipe`・`specdojo:sac-template`）に直す。sac の sample があれば、template の章構成と食い違わないかを確かめ、食い違いは直さずに対応結果に書く。
- 大きさ: 作った 2 件の `wc -c` を対応結果に書く。似た型の recipe・template の大きさを目安にし、大きく超えるときは理由を書く。
- 検査: cli で `npm run lint:md`、`npm run lint:fm`、`npm run validate:schema`、`npm run check:kata-column` を通す。統合の後にオーケストレーターが 2 件を grade し、結果を対応結果に書く。
- CHANGELOG は変えない。個票の対応結果の「CHANGELOG に書く事項」の小節に、区分と行の文案を書く（利用者に影響が無ければ『なし』）。

- 2 回目（2026-12-20 の grade の結果）: sac-template は pass（99）。sac-recipe（76）は F012・F015（major）で、recipe の「SAC は指標だけを扱う」という書き方が、SAC を機能・非機能・障害・移行のシステム全体の合格基準とする sac-rulebook（2 章・6.2 節）と食い違うという指摘。「業務シナリオの成立条件（BAC）と、システム全体の合格基準（SAC）」の対比に直し、同じ趣旨の記述を recipe 全体で直す。minor 25 件は grade の結果（`execution/grade/results/cli/specdojo.sac-recipe.yaml`）を読み、rulebook と食い違うもの・誤読を招くものを優先して直し、直さなかったものは理由を対応結果に書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | `sac-recipe`・`sac-template` を作る | BA | done | bac の recipe・template を目安に作成 |
| 2   | sac-rulebook の recipe・template の欄と本文の「template 未整備」の記述を直す | BA | done | 欄を `specdojo:sac-recipe`・`specdojo:sac-template` に変更 |
| 3   | 検査（lint:md・lint:fm・validate:schema・check:kata-column）と 2 件の grade | BA | open | executor はコマンド実行が承認待ちで止まり実行できなかった。検査は親の検証、grade はオーケストレーターが行う |

## 5. 対応結果

### 5.1. 実施内容

- `cli:docs/ja/specdojo/recipes/sac-recipe.md` と `cli:docs/ja/specdojo/templates/sac-template.md` を `draft` で作成した。章構成は sac-rulebook の本文要件に合わせ、規則は再定義していない。
- sac-rulebook の `recipe`・`template` を作った型の id に直し、本文の「template 未整備のため」を削った。
- sac-sample との照合: sample は概要に対応表、メモに「論点・影響する受入条件・当面の扱い」の表を持つ。template はこの形に合わせたため、食い違いはない。

### 5.2. 大きさ

| ファイル | `wc -c` | 目安（bac） |
| -------- | ------- | ----------- |
| `sac-recipe.md` | 6381 | `bac-recipe.md` 6228 |
| `sac-template.md` | 2053 | `bac-template.md` 2185 |

### 5.3. 残課題

- 検査（`npm run lint:md`・`lint:fm`・`validate:schema`・`check:kata-column`）と prettier の整形は executor から実行できなかった。表の列幅は手で揃えたため、親の検証で崩れがあれば整形で直す。
- 統合の後にオーケストレーターが 2 件を grade し、結果をここへ書く。

### 5.4. CHANGELOG に書く事項

- 区分: Added
- 文案: システム受入条件仕様（SAC）の recipe と template を追加した。

## 6. 関連ドキュメント

- [[specdojo:sac-rulebook]]
- [[specdojo:sac-recipe]]
- [[specdojo:sac-template]]
- [[specdojo:sac-sample]]
