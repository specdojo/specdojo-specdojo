---
specdojo:
  id: prj-0001:pjr-a13v-evidence-validation-timing
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-30T01:09:37Z"
  derived_from:
    - PJR-KFGX
---

# PJR-A13V 実行の証跡に、検証ごとの所要時間と、失敗した検証の出力の抜粋を足す

## 1. 概要

今は計測とログのファイルにしか無い情報を証跡に残し、ログを Git に入れなくても原因と時間を追えるようにする

## 2. 入力

- 決定は PJR-KD66、調べた結果は PJR-A623 の「証跡にあるものと足りないもの」にある
- 所要時間は `cli:src/exec/parent-validation.ts` の `validation-end` を書く箇所で手元にある。証跡の schema は `cli:docs/specdojo/schemas/v1/exec-evidence.schema.yaml` で、定めていない項目を許さない
- 統合先は `cli` の `feature/lighten-run-records`（`hotfix/0.23.1` から切る）。0.23.1 に入れるかは indie が決める

## 3. 完了条件

- 親の検証の結果ごとに、開始時刻・所要時間・枠を待った時間が証跡に入る
- 失敗した検証（時間切れを含む）は、要約に加えて、伏せ字にした出力の末尾が数 KB まで証跡に入る。成功した検証には入らない
- 足した項目は schema で任意とし、これまでの証跡がそのまま検査を通る
- 再開と段の引き継ぎで、足した項目が失われない
- 秘密の値が抜粋に残らないことを、自動テストで確かめてある
- 日本語と英語のガイドに、証跡から時間と失敗の原因を読む方法を書いてある
- CHANGELOG は変えず、載せる文案を申し送りに書いてある
- 全体の検査は、親の検証で確かめる

## 4. 作業内容

| No  | 作業                             | 担当 | 状態 | メモ |
| --- | -------------------------------- | ---- | ---- | ---- |
| 1   | 証跡の型・schema・書く処理を直す | DEV  | open | -    |
| 2   | 自動テストとガイドを足す         | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
