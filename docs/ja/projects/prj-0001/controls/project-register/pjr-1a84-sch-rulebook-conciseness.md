---
specdojo:
  id: prj-0001:pjr-1a84-sch-rulebook-conciseness
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: DEV
  registered_at: "2026-12-17T20:53:28Z"
  due_on: null
  completed_at: "2026-12-17T21:10:48Z"
  conclusion: 生成の仕組みの再掲を外し、設計ガイドへの参照に置き換えて cli の develop へ取り込んだ（769e097）。
---

# PJR-1A84 Schedule の rulebook から、生成の仕組みの再掲を外す

## 1. 概要

schedule-design-guide と重なる説明が、正本の食い違いと冗長の原因になっている

## 2. 入力

- 2026-12-18 の採点（kata-regrade-1218c）で needs-work

## 3. 完了条件

- `cli:docs/ja/specdojo/rulebooks/sch-rulebook.md` の記述ガイドのうち、生成の仕組み（approach の導出、`draft` profile の段構成、profile への写像、owner の解決順、書き込み前の検証）の再掲が、`schedule-design-guide` への参照に置き換わり、作成者が宣言すべき規則だけが残っている。
- 生成の仕組みの正本がどこかの説明が、文書の中で食い違わない。
- 指摘の正本は `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.sch-rulebook.yaml` とし、major をすべて直す。minor は同じ箇所か明らかな誤りだけを直す。誤った指摘は直さず理由を書く。
- 外した節を見出しの名前で参照する文書・実装・テストがあれば、参照先を直す。
- 分量を増やして解かない。外した説明は、参照先に同じ情報があることを確かめる。規則・要件・基準の意味、文書 ID・`status`、ほかの文書は変えない。決まりを変えないと解けない指摘は直さず、対応結果に選択肢を書く。
- `CHANGELOG.md`・依存・`package.json`・保護された設定は変えず、対応結果の「CHANGELOG に書く事項」に文案を書く。文書の検査は親の検証で、型の grade は run の後にオーケストレーターが確かめる。

## 4. 作業内容

| No  | 作業                                                   | 担当         | 状態 | メモ                                                                 |
| --- | ------------------------------------------------------ | ------------ | ---- | -------------------------------------------------------------------- |
| 1   | 生成の仕組みの再掲を外し、作成者が宣言する規則だけ残す | DEV          | done | 節「intent と owner の宣言」へ書き換えた                             |
| 2   | 外した説明が参照先にあることを確かめる                 | DEV          | done | 対応は「対応結果」の表                                               |
| 3   | 外した節を見出しの名前で参照する箇所を探す             | DEV          | done | 採点の記録のほかに参照はなく、直す箇所なし                           |
| 4   | 型の grade を採り直す                                  | orchestrator | open | executor は grade を起動できない。run の後にオーケストレーターが行う |

## 5. 対応結果

`cli:docs/ja/specdojo/rulebooks/sch-rulebook.md` だけを変えた。

### 5.1. major の対応

- F001・F002・F004・F014: 節「intent と grade からの strategy 生成」を「intent と owner の宣言」に書き換え、生成の仕組みを `schedule-design-guide` への参照に置き換えた。冒頭で guide を生成の仕組みの正本と明記し、「全体方針」にあった生成フローの参照の重複と生成の入力の列挙を外した。

外した説明の参照先は次のとおり。

| 外した説明                                       | 同じ情報がある場所                                                                                                |
| ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------- |
| approach の導出、profile への写像                | guide の「intent 宣言と approach の決定論的導出」                                                                 |
| `draft` profile の段構成、`guided-pass` の扱い   | guide の「人の文脈から始める `draft` profile」                                                                    |
| owner の解決順、scope の解決順、`--force` の扱い | guide の同じ節と、guide から案内する [[specdojo:command-reference\|CLIコマンドリファレンス]] の strategy 生成の節 |
| 書き込み前の検証の項目                           | 同上                                                                                                              |
| 横断 pass の位置                                 | guide の「成果物群を横断する直列 pass」                                                                           |

`deduplicate-across-deliverables` を使える条件と `--no-bootstrap-ordering` を付ける条件は、作成者の判断に要り、参照先だけでは足りないため rulebook に残した。

### 5.2. minor の対応

- 直した（同じ箇所）: F005（intent の宣言の規則を移動）、F006（パスの基準をリポジトリルートと明記）、F009（intent の値の正本を schema の enum と明記）、F011・F015（段構成の再掲を外して解消）。
- 直した（明らかな誤り）: F010（`local_id` を含まない例）、F012（`catalog_status` の正本の食い違い）、F013（禁止事項の空の理由 4 行）。
- 直さない: F003（禁止事項と本文の重なり）と F008（検証の手順の追記）は、対象の箇所の外にあり明らかな誤りでもない。F008 は分量も増える。
- 直さない（決まりを変える判断が要る）: F007（互換性を壊す schema 変更で上げる「版」の対象）。選択肢は、(a) schema の版（`schemas/v1`）とする、(b) データの `version` とし、`version` を持たない strategy の扱いを別に決める、の 2 つ。

### 5.3. CHANGELOG に書く事項

- 変更: スケジュール作成ルール（`sch-rulebook`）から strategy 生成の仕組みの再掲を外し、Schedule設計ガイドへの参照に置き換えました。作成者が宣言する規則の意味は変えていません（PJR-1A84）。

### 5.4. 残課題

- 型の grade の採り直し（オーケストレーター）。
- F007 の「版」の対象の決定。

## 6. 関連ドキュメント

- [[specdojo:sch-rulebook|スケジュール作成ルール]]
- [[specdojo:schedule-design-guide|Schedule設計ガイド]]
- [[specdojo:command-reference|CLIコマンドリファレンス]]
