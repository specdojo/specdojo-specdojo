---
specdojo:
  id: prj-0001:pjr-jtfm-agent-git-state-refs-hooks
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
  registered_at: "2026-12-26T08:29:26Z"
  due_on: "2027-01-05"
  derived_from:
    - PJR-E5GJ
  commit_type: fix
  commit_scope: exec
---

# PJR-JTFM agent の起動前後の Git の比較に、ほかの branch・tag・stash・hook を加える

## 1. 概要

今の比較は HEAD と local の設定だけのため、agent がほかの参照や hook を変えても統合の前に止まらない

## 2. 入力

- 権限の監査（PJR-E5GJ）の指摘。indie が 2026-12-26 の会話で、残りの作業を自律的に進めることを認めた の F-02（重さ high、読んで推測したもの）
- PJR-0ETK で、agent の中の specdojo git は読み取りだけになった。ここでは、それでも変えられたときに見つける層を足す

## 3. 完了条件

- agent の起動の前後で、HEAD と local の設定に加えて、branch・tag・stash・hook の置き場の内容・global の設定の変化を比べる。比べないものがあれば、理由を対応結果に書く。
- agent が統合先の branch や tag を動かした場合、hook のファイルを変えた場合に、統合の前に止まり、何が変わったかが分かる。
- 並行するほかの run・runner・登録簿の同期・人の操作が普通に変えるもので止まらない。区別の仕方と、区別できずに残る範囲を対応結果に書く。
- global の設定は値を記録・表示しない。読むのは変化の有無だけにする。
- 止まる場合と、並行の作業で止まらない場合の両方のテストがある。確かめは一時のリポジトリだけで行う。
- agent の設定の仕様と、利用者向けのガイドの説明が実装に合っている。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 保護された設定の変更が要るときは、案を対応結果に書き、報告の `handoff` にも書く。
- 日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------- | ---- | ---- | ---- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | open | -    |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | open | -    |
| 3   | 検証し、対応結果にまとめる                   | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
