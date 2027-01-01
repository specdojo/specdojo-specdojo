---
specdojo:
  id: prj-0001:pjr-rga9-fix-docs-contradicting-implementation
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  owner: PM
  registered_at: "2027-01-01T10:28:31Z"
  derived_from:
    - PJR-1HKX
---

# PJR-RGA9 実装と食い違う仕様の文書を直す

## 1. 概要

今回の文書作りの対象外だった文書に、今の実装や新しい文書と合わない記述が残っている。正しいほうにそろえる

## 2. 入力

- `bps-init-optional` と `cdfd-project-config`: provider を選ばないときの配置と、すでにある名簿への追記。実装と PJR-CFMZ の決定に合わせる
- `cxd-specdojo`・`ifx-index`・`ifx-cmd-git-cli`: 「SpecDojo は `gh` を起動しない」は誤りで、`wait-checks` と `guarded-push --wait-checks` が読み取りのために起動する
- `dct-business-model-br.yaml` の `br-routine-action-routing` の説明が、古い種類の名前のまま
- `bps-routine-register-schedule-cycle` の `S-02`: 複数の段を持つ Job は待つ
- `cbt-policy`: 文書サイトの案内先の確認は、npm の承認の前に行う

## 3. 完了条件

- 入力の 1 件ごとに、両方の文書と実装を読んで正しいほうを確かめ、直してある。
- 直した文書を採点し直し、同じ食い違いの指摘が残っていない。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
