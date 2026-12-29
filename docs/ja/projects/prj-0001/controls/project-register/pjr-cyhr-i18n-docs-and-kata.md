---
specdojo:
  id: prj-0001:pjr-cyhr-i18n-docs-and-kata
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: epic
  track: i18n-docs
  item_status: done
  priority: medium
  owner: BA
  registered_at: "2026-11-15T13:25:05Z"
  completed_at: "2026-12-29T16:15:00Z"
  conclusion: 文書と型の英語版を docs/en にそろえた
  derived_from:
    - PJR-BRCG
  depends_on:
    - PJR-DD33
---

# PJR-CYHR SpecDojo の文書と型を英語化する（英語版 第 2 段）

## 1. 概要

入り口の文書から順に英語化し、型は設計までの型が確定してから訳す

## 2. 入力

- PJR-BRCG の決定（indie が 2026-11-15）: 文書も型も日本語を正本にし、英語は rtn-translate-updated-docs で更新された文書を訳して追う。訳には元の文書の版（hash）を記録し、古くなった訳を見つけられるようにする。訳語の正本は用語集の englishName
- 訳す順番: 入り口（README・LP、Quick Start、ユースケース別ガイド、コマンドリファレンス）を先にし、型（rulebook・recipe・sample・template）は後
- 始める条件: 設計までの型（kata-wave-1・2 と、その差し戻しの手直し）が確定した後

## 3. 範囲（track と domain）

track `i18n-docs`。v0.20.0 で、`docs/ja/specdojo` の文書と型のすべて（`trash/` を除く）の英語版を `docs/en` に置く。README と文書サイトの入口の文書も含める。正本は日本語のまま。CLI の表示とエラーは対象外とし、PJR-C0HH で扱う。

- 量の目安（2026-12-17）: `docs/ja/specdojo` は 515 ファイル、日本語の文字は約 127 万。`docs/en` は 34 ファイル。
- 訳す順番: 対訳表と照合の検査を用意する → 種類ごとに 1〜2 件、計 10 件ほどを試しに訳し、利用者が訳の質を確かめる → 残りを schedule で一気に訳す。
- 始める時期: 対訳表・検査・試しの訳は 0.19.0 の作業と並べて始めてよい。全件の翻訳は、訳し直しを避けるため 0.19.0 のリリースの後に始める。

## 4. 完了の判断の基準

- 対象の文書と型のすべてに、`docs/en` の同じ相対パス・同じ id の英語版があり、文書サイトで読める。
- 訳した文書に元の文書の版が記録され、古くなった訳を見つけられる。
- `rtn-translate-updated-docs` で、更新された文書の訳を追える。
- 訳語が対訳表と用語集の `englishName` にそろっている。
- 見出しの数、id、リンク、コード、表の行数が原文と食い違わないことを、検査で確かめられる。
- rulebook と standard の必須・禁止・推奨の強さが原文と変わっていないことを、訳した agent とは別の agent が突き合わせている。
- 英語の型（`kata_locale` を英語にした状態）で実際に成果物を作り、型として使えることを確かめている。
- 試しの訳の質を、全件の翻訳の前に利用者が確かめている。

## 5. 子項目

子 todo は `register add --type todo --from <epic-id>` で起票する。現在の一覧と状態は `register build` が生成する epic 別ビューで確認する。

## 6. 対応結果

2026-12-30 に完了を判断した。indie が了承した。

- 根拠: 子の 79 件がすべて done である。docs/ja/specdojo の文書のうち、英語版が無いのは非推奨のものだけである。英語の型での成果物の作成は PJR-AW40 で確かめた。更新を追う routine は用意済みで、有効にはしていない。
- 残課題: なし。

## 7. 関連ドキュメント

- [[prj-0001:pjr-brcg-english-edition-approach]]
