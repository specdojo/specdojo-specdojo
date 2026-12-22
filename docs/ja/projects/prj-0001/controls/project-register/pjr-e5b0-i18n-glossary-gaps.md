---
specdojo:
  id: prj-0001:pjr-e5b0-i18n-glossary-gaps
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
  registered_at: "2026-12-22T16:12:23Z"
  derived_from:
    - PJR-CYHR
---

# PJR-E5B0 全件の英訳の前に、用語集に無い語の訳をそろえる

## 1. 概要

ready の文書と型から用語集に無い語を洗い出し、英訳を用語集に足す

## 2. 入力

- 2026-12-23 に indie が、英訳を順次進めるよう依頼した

## 3. 完了条件

対象は cli の `feature/v0.20.0-i18n` の版とする。全件の英訳の途中で「用語集に無い語は訳さず日本語のまま残す」ことが起きないように、先に訳語をそろえる。

- `cli:docs/ja/specdojo/` のうち `status` が `ready` の文書と型（`trash/` を除く）から、くり返し使う SpecDojo・業務仕様・設計・管理の用語で、`cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` の `term`・`aliases` に無いものを洗い出してある。洗い出し方（コマンドと、語を選んだ基準）を対応結果に書く。
- 選んだ語が、内容に合う `gl-*.yaml` に `englishName` と定義つきで足してある。同じ語を 2 つの用語集で重ねて定義しない。一般の英語の辞書で迷わず訳せる語は足さない。完成例（きぬや）の業務の語は `cli:docs/ja/specdojo/samples/gl-sample.yaml` に足す。
- rulebook・recipe・template の章の見出しと表の列名で、複数の文書に出るものは、訳が 1 つに決まる（用語集にある、または足してある）。
- 訳が 2 通り以上考えられ、どちらでも意味が変わりうる語は、仮の訳を `englishName` に入れ、対応結果の表に、語・仮の訳・ほかの候補・理由を書く。indie が後で確かめる。
- 今の訳語（とくに 2026-12-23 に決めた done criteria・process area・open question・Ryu・Waza・finalize・recording など）は変えない。
- 日本語の文書の本文と英語版の文書は変えない。範囲の外の文書・`CHANGELOG.md`・保護された設定は変えない。
- 用語集の schema と参照の検査、整形、関係する単体テストが通る。全件のテストは報告の validations に載せない。一時ファイルを残さない。

## 4. 作業内容

| No  | 作業                                     | 担当 | 状態 | メモ |
| --- | ---------------------------------------- | ---- | ---- | ---- |
| 1   | 語を洗い出し、訳を用語集に足して検査する | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
