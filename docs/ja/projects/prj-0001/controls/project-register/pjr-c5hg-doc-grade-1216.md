---
specdojo:
  id: prj-0001:pjr-c5hg-doc-grade-1216
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: epic
  track: doc-grade-1216
  item_status: open
  priority: high
  owner: BA
  registered_at: "2026-12-16T14:42:34Z"
  due_on: null
  commit_type: docs
  commit_scope: guides
---

# PJR-C5HG guide・standard・reference・philosophy を grade し、指摘を直す

## 1. 概要

仕組みはあるのに採点していなかった 47 件を、standard から順に採点し、指摘を直して pass にする

## 2. 入力

- 2026-12-16、indie が、epic を起票して grade から手直しまでを一気に進めること、Claude だけでなく agy も使うことを依頼した
- push とリリースは含まない。決まりの意味を変える直しは利用者の判断に回す
- grade の仕組みは PJR-100S で入れたが、実際の採点は specdojo-philosophy の 1 件だけだった

## 3. 範囲（track と domain）

- track は `doc-grade-1216`。対象は cli の `docs/ja/specdojo/` の guide・standard・reference・philosophy のうち、非推奨でなく grade の記録がないもの（2026-12-16 の時点で 47 件）と、PJR-MJBS で分ける approach のリファレンスとする。
- 子 todo は、採点の物差しになる standard を先に済ませ、その後に guide と reference を進める。
- 採点する agent と直す agent は別のモデルにする。Claude の opus と agy の Gemini（carbon）を組み合わせる。

| 子                        | 件数 | 採点                     | 手直し            |
| ------------------------- | ---- | ------------------------ | ----------------- |
| standard と philosophy    | 16   | `carbon-review-executor` | `opus-executor`   |
| guide（はじめに・型・流） | 10   | `opus-review-executor`   | `carbon-executor` |
| guide（技の運用）         | 9    | `opus-review-executor`   | `carbon-executor` |
| guide（exec と schedule） | 8    | `carbon-review-executor` | `opus-executor`   |
| reference                 | 5    | `opus-review-executor`   | `carbon-executor` |
| 定期の採点に入れる        | -    | -                        | `opus-executor`   |

対象外: 型（rulebook・recipe・sample・template）、英語の翻訳、規範の決まりそのものの変更。決まりを変えないと解けない指摘は、直さずに集めて利用者の判断に回す。

## 4. 完了の判断の基準

- 対象の文書すべてに grade の記録があり、verdict が `pass` である。`pass` にならなかった文書は、残った指摘と理由が子の対応結果にあり、利用者が扱いを決めている。
- 手直しが cli の develop に入っている。
- 決まりの変更が要る指摘が 1 つの一覧にまとまり、利用者が扱いを決めている。
- 本文が変わった文書を定期に採点し直す仕組みが動く形になっている。

## 5. 子項目

子 todo は `register add --type todo --from <epic-id>` で起票する。現在の一覧と状態は `register build` が生成する epic 別ビューで確認する。

## 6. 対応結果

_TODO_: 完了を判断した根拠と残課題を記載する。未完了の場合は `-` とする。

## 7. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を文書 ID で記載する。
