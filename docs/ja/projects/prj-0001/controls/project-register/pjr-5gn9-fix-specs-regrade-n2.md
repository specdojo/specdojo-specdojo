---
specdojo:
  id: prj-0001:pjr-5gn9-fix-specs-regrade-n2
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
  registered_at: "2026-12-25T15:17:04Z"
  due_on: "2027-01-05"
  derived_from:
    - PJR-GGN8
  commit_type: docs
  commit_scope: specs
---

# PJR-5GN9 採点し直しで残った、全体概要・実行・全体設計の仕様の食い違いと再掲を直す

## 1. 概要

図に無い読み取りの流れ、正本の再掲、完了済みの項目を指す追跡先を直す

## 2. 入力

- indie が 2026-12-26 の就寝前に、朝までの自律的な作業と claude の枠の活用を依頼した
- 採点の結果 regrade-1225-n2（2026-12-25）の重い指摘

## 3. 完了条件

- `cdfd-overview` の図と説明文に、Orchestrator が型（agent 向けの skill）を読む流れと、schedule 系が定期実行の定義を読む流れを足し、`cdfd-orchestrator` などの詳細 CDFD の「データストア」と一致させる（採点 `regrade-1225-n2` の F002・F010）。描かない理由が本文にあるものは、足さずに理由を対応結果に書く。
- `cdsd-execution` の、共通の正本にある運用の記述の再掲を参照に置き換え、業務の検証に文書の品質の検査を混ぜない（F012）。
- `sysd-index` の、正本の再掲と同じ判断の言い直しを減らす（F007）。設計の判断・未決の事項・追跡先は落とさない。大きさの指標の上限に収めることは求めない。
- `cdsd-sharing` の未解決の印は、追跡先の項目が開いているかを確かめる（F013）。答えは作らない。
- `ifx-cmd-ai-provider-cli` と `ifx-file-agent-evidence` が、完了済みの PJR-39AB・PJR-TN43 を未決の追跡先にしている所を、実態に合う書き方に直す。まだ未決で追跡する項目が無いものは、対応結果に起票の候補として書く。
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
