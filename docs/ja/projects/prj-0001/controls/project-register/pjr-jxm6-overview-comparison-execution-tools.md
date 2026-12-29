---
specdojo:
  id: prj-0001:pjr-jxm6-overview-comparison-execution-tools
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: low
  owner: BA
  registered_at: "2026-12-29T02:52:32Z"
  completed_at: "2026-12-29T05:12:41Z"
  conclusion: 全体概要ガイドの比較表に、複数の agent の実行を管理する道具の行を日英で足した。0.23.0 に入る。
  derived_from:
    - PJR-36QG
---

# PJR-JXM6 概要ガイドの比較表に、agent の実行を管理する道具の行を足す

## 1. 概要

SpecDojo が実行の管理も担うようになったため、同じ層の道具との違いが分かるようにする。0.23.0 に入れる

## 2. 入力

- 調べた結果は PJR-36QG の「実行管理の層を持つ競合」の節（3.25〜3.29）。indie が行を足すことを承認した（2026-12-29）
- 対象は `specdojo-overview-guide` の「既存の道具との関係」（日英）
- 統合先は 0.23.0 のブランチ

## 3. 完了条件

- 表に、複数の agent の実行を管理する道具の行があり、得意なことと、SpecDojo との使い分けが 1 行で分かる。ほかの行の書き方にそろえる
- 書いた事実は、道具の公式の文書で確かめてあり、確かめた日と URL が対応結果にある。優劣や点数は書かない
- 英語版と翻訳元のハッシュが合っている。対応結果に「CHANGELOG に書く事項」がある
- 検査は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                   | 担当 | 状態 | メモ |
| --- | ---------------------- | ---- | ---- | ---- |
| 1   | 事実を確かめて行を足す | BA   | done | -    |

## 5. 対応結果

`cli` の全体概要ガイドの `既存の道具との関係` の表（日英）に、Gas City・Agent Orchestrator・Symphony などの行を足した。英語版の `translated_from` のハッシュと日付を更新した。

道具の事実は、次の公式の README で 2026-12-29 に確かめた。

| 道具               | 確かめた内容                                                         | URL                                                     |
| ------------------ | -------------------------------------------------------------------- | ------------------------------------------------------- |
| Gas City           | 作業をタスクに分け、複数の coding agent を並行で動かす               | <https://github.com/gastownhall/gascity>                |
| Agent Orchestrator | タスクごとの agent・branch・worktree で、複数の agent を同時に動かす | <https://github.com/OrchestratorInc/agent-orchestrator> |
| Symphony           | プロジェクトの作業を、隔離した自律の実装の実行にする                 | <https://github.com/openai/symphony>                    |

CHANGELOG に書く事項: 全体概要ガイドの既存の道具との比較表に、複数の agent の実行を管理する道具の行を足した（日英）。

残課題: なし。

## 6. 関連ドキュメント

- [[specdojo:specdojo-overview-guide|全体概要ガイド]]（変更した文書）
- `PJR-36QG`（調査の根拠）
