---
specdojo:
  id: prj-0001:pjr-x74g-samples-needs-work-fixes
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: low
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-26T13:36:50Z"
  due_on: "2027-01-05"
  commit_type: docs
  commit_scope: sample
---

# PJR-X74G 要修正の完成例 9 件の重い指摘を直す

## 1. 概要

スライド・受入試験・試験の計画などの完成例で、隣の完成例と合わない値や抜けを直す

## 2. 入力

- indie が 2026-12-26 夜に、朝まで自律的に進めることを任せた。その範囲でオーケストレーターが起票した
- 2026-12-24〜26 の採点で要修正（needs-work）のまま残っている文書

## 3. 完了条件

- 対象は完成例の `sld-sample`・`atc-sample`・`atc-index-sample`・`imp-test-sample`・`itc-index-sample`・`utc-index-sample`・`stc-index-sample`・`etc-index-sample`・`tsp-index-sample` の 9 件である。
- 隣り合う完成例（状態・受入基準・データの影響調査など）と、値・期限・状態・受入基準の対応が合っている。どちらを正とするかは、型の決まりと、根拠になる完成例から決め、理由を書いてある。
- 完成例が示すべき書き方を減らしていない。
- 採点の結果（`execution/grade/results/cli/` の各文書の結果）の重い指摘（major 以上）を 1 件ずつ確かめ、直すか、直さない理由を対応結果の表に書いてある。軽い指摘は、同じ箇所を直すついでに済むものだけでよい。
- 事実・決まり・業務の判断は変えない。業務の判断が要る指摘と、文書を分ける・統合する提案は直さず、選択肢とお勧めを対応結果に書く。
- `_TODO_`・`_ASSUMPTION_` の印は、根拠のある文書で解けるものだけを解く。根拠が無いものは残す。印を消すために事実を作らない。
- 見出しを変えたら、日英の文書・型・skill・ソースからの参照を直す。英訳があれば同じ内容に直し、翻訳元のハッシュを更新する。
- 変更履歴のファイル・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作って書く（無ければ「なし」）。
- 整形・markdownlint・関係する文書の検査を流す。全件のテストと lint は親の検証で確かめる。採点し直しはオーケストレーターが行うので、未完了にしない。

## 4. 作業内容

| No  | 作業                           | 担当 | 状態 | メモ |
| --- | ------------------------------ | ---- | ---- | ---- |
| 1   | 重い指摘と根拠の文書を確かめる | DEV  | open |      |
| 2   | 直して、参照と英訳をそろえる   | DEV  | open |      |
| 3   | 検証し、対応結果にまとめる     | DEV  | open |      |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
