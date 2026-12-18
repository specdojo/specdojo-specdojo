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
  item_status: done
  priority: high
  owner: BA
  registered_at: "2026-12-16T14:42:34Z"
  due_on: null
  completed_at: "2026-12-18T11:14:14Z"
  conclusion: guide・standard・reference・philosophy の 50 件がすべて pass になり、手直しと採点し直しの仕組みが cli develop に入った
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

- track は `doc-grade-1216`、domain は `framework-docs`。対象は cli の `docs/ja/specdojo/` の guide・standard・reference・philosophy のうち、非推奨でなく grade の記録がないもの（2026-12-16 の時点で 47 件）と、PJR-MJBS で分ける approach のリファレンスとする。
- 登録簿の項目ではまとまりごとに直す形をやめ、成果物カタログに載せて schedule で 1 件ずつ進める（2026-12-16、indie の承認）。
- 採点の物差しになる standard を先に採点して直し、その後に guide と reference を進める。
- 直す agent と採点する agent は別のモデルにし、Claude の opus と agy の Gemini（carbon）を組み合わせる。

対象外: 型（rulebook・recipe・sample・template）、英語の翻訳、規範の決まりそのものの変更。決まりを変えないと解けない指摘は、直さずに集めて利用者の判断に回す。

## 4. 完了の判断の基準

- 対象の文書すべてに grade の記録があり、verdict が `pass` である。`pass` にならなかった文書は、残った指摘と理由が子の対応結果にあり、利用者が扱いを決めている。
- 手直しが cli の develop に入っている。
- 決まりの変更が要る指摘が 1 つの一覧にまとまり、利用者が扱いを決めている。
- 本文が変わった文書を定期に採点し直す仕組みが動く形になっている。

## 5. 子項目

子 todo は `register add --type todo --from <epic-id>` で起票する。現在の一覧と状態は `register build` が生成する epic 別ビューで確認する。

## 6. 対応結果

- 2026-12-18 時点の状態（判断は indie が行う）。
- 採点: カタログの観点を成果物用に直し（`a1969a56d`）、PJR-CW4R で `catalog validate` が同じ誤りを止めるようにしたあと、guide・standard・reference・philosophy の 50 件を採点し直した（run `docs-regrade-1218g` で 48 件、`docs-regrade-1218h` で 2 件）。50 件すべて `pass`（88〜97 点）。`--changed-only` で採点し直しの残りは 0 件。
- 手直し: 子項目（PJR-4SRV・PJR-6A5C・PJR-CT65・PJR-VD9B ほか）の手直しは cli の develop に入っている。まとまりごとの子項目（PJR-30TK・PJR-8D8B・PJR-9Y15・PJR-G6FS・PJR-NR9K）は、カタログと schedule で 1 件ずつ進める形に替えたため rejected。
- 決まりの変更が要る指摘: PJR-XFVY で indie が決定済み（2026-12-18）。
- 定期の採点し直し: PJR-BAYZ で `grade run --doc-type ... --changed-only` と `--standard-changed` を入れ、cli develop に取り込んだ。routine に載せて有効にするか（時刻・採点の agent・1 回の上限）は indie の判断待ち。

## 7. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を文書 ID で記載する。
