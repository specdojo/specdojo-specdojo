---
specdojo:
  id: prj-0001:pjr-a3vv-fix-exec-guides-regrade-n2
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-25T15:17:27Z"
  due_on: "2027-01-05"
  derived_from:
    - PJR-GGN8
  commit_type: docs
  commit_scope: guides
---

# PJR-A3VV exec の設定と運用のガイドの、言い直しと詰まった段落を整理する

## 1. 概要

同じ説明の繰り返しをまとめ、論点の混ざった段落を分ける。文書の分割はしない

## 2. 入力

- indie が 2026-12-26 の就寝前に、朝までの自律的な作業と claude の枠の活用を依頼した
- 採点の結果 regrade-1225-n2（2026-12-25）の重い指摘

## 3. 完了条件

- `exec-config-guide` の、実体と別名の 2 段構成と命名規則の言い直しを 1 か所にまとめ、ほかは差分と参照だけにする（採点 `regrade-1225-n2` の F004）。
- `exec-operation-guide` の、統合の段だけを再開する扱いの繰り返しを 1 か所にまとめる（F004）。worktree の統合の扱いの段落（F018）と、reporter の入力などの段落（F019）を、論点や状況ごとに箇条書きか表に分ける。
- 配布されない文書への参照を、読者が届く参照か説明に直す（F014 の DC-001）。
- 手順・条件・コマンド・注意を落とさない。落としたものが無いことを、変更前と照らして対応結果に書く。
- 文書の分割（`exec-config-guide` の F007、`exec-operation-guide` の F009）はしない。
- 章の見出しを変えたら、参照しているリンクも直す。
- 決めた内容に無い事実や方針を新しく足さない。足さないと書けない所は、選択肢とお勧めを対応結果の「判断が要るもの」に書く。
- 保護された設定・`CHANGELOG.md`・文書の `status` は変えない。対応結果の「CHANGELOG に書く事項」に区分と文案を書く（無ければ「なし」）。
- 日本語を直した文書に英訳があれば `docs/en` も同じ内容に直し、`index stale-translations` で古い翻訳が 0 件になる。
- 変えた範囲の整形・lint が通る。全件のテストは親の検証で、`docs:build` は統合の後にオーケストレーターが確かめる。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------- | ---- | ---- | ---- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | open | -    |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | open | -    |
| 3   | 検証し、対応結果にまとめる                   | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-ggn8-size-metric-required-chapters-from-rulebook]]
