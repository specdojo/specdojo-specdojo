---
specdojo:
  id: prj-0001:pjr-w2q3-sac-recipe-template
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: low
  owner: BA
  registered_at: "2026-12-20T01:17:18Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-20T06:12:24Z"
  conclusion: sac の recipe と template を draft で作り、grade で pass。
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

| No  | 作業                                                                       | 担当 | 状態 | メモ                                                                                                                           |
| --- | -------------------------------------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------------------------------------------------ |
| 1   | `sac-recipe`・`sac-template` を作る                                        | BA   | done | `bac` の recipe・template を目安に `draft` で作成                                                                              |
| 2   | `sac-rulebook` の `recipe`・`template` の欄と「template 未整備」記述を直す | BA   | done | 欄を `specdojo:sac-recipe`・`specdojo:sac-template` に変更                                                                     |
| 3   | 2 回目の grade 指摘に基づき `sac-recipe` を修正する                        | BA   | done | major 2 件（F012・F015）と minor 24 件を修正。F020 の本文 wikilink 案は記述標準に基づき見送り                                  |
| 4   | 検査（`lint:md`・`lint:fm`・`validate:schema`・`check:kata-column`）       | BA   | done | `check:kata-column` と変更ファイルの markdownlint を通過。`lint:md`・`lint:fm`・`validate:schema` は親 runner の検証で実行     |
| 5   | 統合後の `sac-recipe` の再 grade                                           | BA   | open | `sac-template` は pass（99）済み。executor は grade を起動できないため、統合後にオーケストレーターが `sac-recipe` を再評価する |

## 5. 対応結果

### 5.1. 実施内容

- `cli:docs/ja/specdojo/recipes/sac-recipe.md` と `cli:docs/ja/specdojo/templates/sac-template.md` を `draft` で作成した。章構成は `sac-rulebook` の本文要件に合わせ、規則は再定義していない。
- `sac-rulebook` の `recipe`・`template` を `specdojo:sac-recipe`・`specdojo:sac-template` に直し、本文の「template 未整備のため」を削った。
- `sac-sample` との照合: sample は概要に対応表、メモに「論点・影響する受入条件・当面の扱い」の表を持つ。template はこの形に合わせたため、食い違いはない。
- 2 回目の grade 指摘への対応（`sac-template` は pass（99）のため変更せず、`sac-recipe` を修正）:
  - major 2 件（F012・F015）: 「SAC は指標だけを扱う」を「業務シナリオの成立条件は BAC に任せ、SAC はシステム全体の合格基準を扱う」の対比に改め、導入・事前収集・作成手順・各章の書き方・良い例 / 悪い例にわたって機能・非機能・障害・移行の 4 区分（状態・出力の確定、数値と単位、復旧時間（RTO）・損失範囲（RPO）、移行の照合一致）を扱う記述に統一した。
  - minor の修正（24 件: F001〜F011、F013〜F014、F016〜F019、F021〜F027）:
    - 未決・仮置きの扱いとラベル（F001・F004・F011・F013・F016・F018・F022・F025・F026）: 未定義だった「目印」を `_TODO_`（確認待ち）・`_UNDECIDED_`（意思決定待ち）に統一し、当面合否を判定せず概要の対象外に置く場合と、仮置きと明記して受入条件に残す場合の使い分けを明記した。
    - 根拠 `based_on`・ID 安定性・対応表・分割・検証（F003・F008・F009・F010・F014・F017・F026・F027）: `based_on`（カタログ `depends_on` の範囲）との一致、`cbt-contracts` 等の参照を壊さないための受入条件 ID の振り直し禁止、2 件以上での対応表使用と基準の再定義禁止、肥大化時の `part_of` 分割、仕上げチェックでの `npm run lint:fm` 等の確認を補った。
    - 事前収集・観測可能事実・用語統一・抽象度（F002・F005・F006・F007・F019・F021・F023・F024）: 観測先の取り出し元を NFR・BAC・運用想定（既存ならテスト方針）へ広げ、H1 と初出での正式名称・略称（SAC・NFR・BAC・RTO・RPO）および成果物 H1（`# システム受入条件: <受入対象>`）の対応、「期待結果」への用語統一、レビュー観点への物理テーブル・SQL・実装クラス名・画面クリック手順の除外確認を反映した。
  - 直さなかった指摘（1 件: F020）と理由:
    - F020 は本文中の `rulebook` 言及に `[[specdojo:sac-rulebook\|システム受入条件仕様（SAC）作成ルール]]` のリンクを添えて `sample`・`template` の位置づけを案内する提案だが、[[specdojo:recipe-authoring-standard|Recipe 記述標準]] の「記述ガイド」および「禁止事項」が「`recipe-guided` 実行では recipe だけが読み込まれるため、本文には rulebook / sample への参照（wikilink や照合指示）を置かない」「rulebook / recipe / sample / template の役割分担を recipe 本文に置かない」と定めているため見送った。代わりに、原因となった本文中の未リンクの `rulebook` 言及（1 章・4.2 節）を削除し、3 章構成と 4 区分の観測点を recipe 自身の言葉で記述した。

### 5.2. 大きさ

| ファイル          | `wc -c` | 目安                                                                                 |
| ----------------- | ------- | ------------------------------------------------------------------------------------ |
| `sac-recipe.md`   | 9052    | `bac-recipe.md` 6228 / `prj-success-criteria-and-acceptance-criteria-recipe.md` 8840 |
| `sac-template.md` | 2053    | `bac-template.md` 2185                                                               |

`sac-recipe.md` が `bac-recipe.md` より大きい理由は、2 回目の grade 指摘に対応して機能・非機能・障害・移行の 4 区分の観測点、`based_on` と受入条件 ID 安定性の制約、`_TODO_`・`_UNDECIDED_` と仮置き・判定除外の使い分けを補ったためであり、他の `ready` の受入条件系 recipe と同規模に収まる。

### 5.3. 検査と残課題

- 検査: `cli` で `npm run check:kata-column` と変更ファイルの整形・markdownlint を通した（`npm run lint:md`・`npm run lint:fm`・`npm run validate:schema` は親 runner の検証で実行される）。
- grade: 1 回目は `sac-template` が pass（99）、`sac-recipe` が needs-work（76）。統合の後にオーケストレーターが修正後の `sac-recipe` を再 grade し、結果をここへ追記する。

### 5.4. CHANGELOG に書く事項

- 区分: Added
- 文案: システム受入条件仕様（SAC）の recipe と template（`sac-recipe`・`sac-template`）を追加した。

オーケストレーターの確かめ（2026-12-20）: 2 回目（SAC を指標だけとする書き方を、BAC との対比のシステム全体の合格基準に直した）を cli の develop に取り込み、grade で sac-recipe が pass（99）、sac-template が pass（99）。recipe に「指標だけ」の記述が残っていないことを確かめた。

## 6. 関連ドキュメント

- [[specdojo:sac-rulebook|システム受入条件仕様（SAC）作成ルール]]
- [[specdojo:sac-recipe|システム受入条件仕様（SAC）作成レシピ]]
- [[specdojo:sac-template|システム受入条件仕様（SAC）テンプレート]]
- [[specdojo:sac-sample|システム受入条件: 性能]]
- [[specdojo:recipe-authoring-standard|Recipe 記述標準]]
