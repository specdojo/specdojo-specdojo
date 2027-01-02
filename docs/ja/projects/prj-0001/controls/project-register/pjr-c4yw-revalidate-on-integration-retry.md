---
specdojo:
  id: prj-0001:pjr-c4yw-revalidate-on-integration-retry
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2027-01-02T00:26:07Z"
  derived_from:
    - PJR-M6XM
---

# PJR-C4YW schedule で統合だけをやり直す再開でも、取り込みの後に検査を流し直す

## 1. 概要

schedule のタスクの統合だけの再開は、統合先の変更を取り込んでも親の検証を流し直さず、commit の hook だけで統合する。登録項目の再開と同じ扱いにそろえる

## 2. 入力

- 決定: PJR-M6XM の「回答・結論」の表。案の全文は PJR-8WP9（D-01〜D-14）と PJR-V8PM（J-01〜J-07）の「人が決めること」の表
- 今の実装: cli:src/exec/run/schedule-integrate.ts（「merge integration target before integration retry」の周り）。そろえる先は登録項目の再開の処理
- 業務の文書（bps-parallel-sync-integration）は別の項目が直すので、ここでは変えない

## 3. 完了条件

- schedule のタスクを統合だけの段から再開し、統合先の変更を取り込んだとき、親の検証が流れる。検証に落ちると統合せず、理由と次の操作が残る。テストで確かめている。
- 取り込むものが無いときは、今までどおり検証を流し直さない。テストで確かめている。
- 登録項目の再開の動きは変わっていない。
- `exec-operation-guide` の「統合段だけの再開」の説明（日本語・英語）が、直した後の動きと合う。英語版の `source_hash` もそろっている。
- `CHANGELOG.md` の未公開の節に 1 行ある。全テストは親の検証で確かめる。

## 4. 作業内容

| No  | 作業                         | 担当 | 状態 | メモ |
| --- | ---------------------------- | ---- | ---- | ---- |
| 1   | 登録項目の再開と照らして直す | DEV  | open | -    |
| 2   | テストと説明を直す           | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
