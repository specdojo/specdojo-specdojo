---
specdojo:
  id: prj-0001:pjr-pvn6-schedule-register-parallel
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  owner: DEV
  registered_at: "2027-01-01T06:18:27Z"
---

# PJR-PVN6 schedule の実行と、登録簿の項目の実行を、同じ project で並べて流せるようにする

## 1. 概要

schedule の exec run と exec resume は project を占有し、登録簿の項目の実行と並べられない。長い文書作りの間に不具合の修正が入ると、どちらかが待つ

## 2. 入力

- 入れる版は 0.24.0 の候補。2027-01-01 の full-docs で、0.23.5 の修正と文書作りが互いに待ち合った。indie から並行して流せないかと聞かれた

## 3. 完了条件

- schedule の `exec run`（`--auto` と `--task`）と `exec resume` を worktree で流している間に、登録簿の項目の `exec run --register --worktree --join` を始められる。逆の順でも始められる。
- 並べたときも、provider ごとの同時実行の上限、変更範囲の予約、統合の順番、親の検証の枠を全体で共有し、上限を超えない。
- in-place の実行は、今までどおりほかの実行と並べない。
- 並べた実行の片方を止めても・失敗しても、もう片方の統合と記録が壊れない。
- 並べられない理由が残る組み合わせがあれば、待つ理由を端末に示し、対応結果に書く。
- `exec slots` で、並べている実行の種類と対象が分かる。
- 文書（exec の worktree のガイドとコマンドリファレンス、日本語版と英語版のあるほう）に、並べられる組み合わせが書いてある。
- 変えた動きのテストがあり、関係するテストが通る。全件のテストは親の検証で確かめる。
- `CHANGELOG.md` は変えず、利用者への影響を「CHANGELOG に書く事項」として対応結果に書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
