---
specdojo:
  id: prj-0001:pjr-fcgr-operations-kata-fixes
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: medium
  owner: ARC
  registered_at: "2026-12-28T12:02:19Z"
  due_on: "2026-12-29"
  block_reason: "parent validation failed: cli:validate-schema"
  derived_from:
    - PJR-8X6J
---

# PJR-FCGR 運用の型の指摘を直し、応答目標の語と、切替手順の分担の決定を反映する

## 1. 概要

運用の型 8 種の指摘 7 件を直す。切替直後の運用の「SLA」を「応答目標」に変え、cop-index と cop の書く内容を分ける。

## 2. 入力

- 直すことの一覧と選択肢の全文は、PJR-8X6J の対応結果の F1〜F7 と D1〜D3。決定は同時に起票した decision（題「直しの済んだ型 12 種を確定し、運用の型の決まり 3 件を決める」）で、D1 は A、D2 は B、D3 は B
- D2 の範囲は、内部の応答や復旧の目安を指す「SLA」だけ。対象は `otp-index`・`otp`（rulebook・sample）と、`mip-index` のハイパーケア方針（rulebook・template・sample 2 件）。外部との約束を指す SLA（`opd-index`・`nfr-*`・`etc-index` など）は変えない
- `issue-*` は `opd`・`opr` のほか `dmd-rulebook` の `based_on` の例にもある。同じ直し方を当てる
- 入れる版は 0.23.0

## 3. 完了条件

- 指摘 F1〜F7 が案に沿って直っている。案と違う直し方にしたものは、理由を対応結果に書いてある
- 内部の目安を指す「SLA」が、見出し・列名・本文・sample とも「応答目標」にそろい、残した「SLA」は外部との約束だけを指す。残した箇所と理由を対応結果に書いてある
- 分冊があるときに `cop-index` と `cop` のそれぞれに書く内容が、両方の rulebook から同じように読み取れる。sample 2 件は時刻の基準・担当・連絡先がそろい、同じ手順を二重に書いていない
- 必須の章の数・順と表の列の数を変えていない（D2 の名前の変更を除く）
- 直しで、rulebook・recipe・sample・template の間に新しい食い違いが出ていない。変えた見出しを指す参照も直してある
- 確定済み（`ready`）の型は、参照の整合に要る行だけを直す
- 英語版を同じ内容に直し、翻訳元のハッシュを更新してある
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。対応結果に「CHANGELOG に書く事項」を、作成済みの文書で直す見出しと列名を含めて書く。検査は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
