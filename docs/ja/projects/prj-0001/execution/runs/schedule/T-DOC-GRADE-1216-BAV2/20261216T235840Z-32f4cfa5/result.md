---
specdojo:
  id: prj-0001:xer-t-doc-grade-1216-bav2-20261216t235840z-32f4cfa5
  type: exec-result
  task_id: T-DOC-GRADE-1216-BAV2
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-BAV2/20261216T235840Z-32f4cfa5/plan.md
  started_at: "2026-12-16T23:58:52.869Z"
  completed_at: "2026-12-17T00:02:40.087Z"
  agent: carbon-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/standards/schema-versioning-standard.md
---

# Edit Result

## 1. 実施内容

- Schema 版管理標準の採点指摘 F001〜F016 を反映した。ただし F004・F012 には、古い版の CLI を「読み手」に含めるかという判断が残っている（申し送りを参照）。
- notice schema・`update`・検査の実装と関連ガイドに照らし、古い記述を直した。
- 重複していた章「値制約・判定基準」を削除し、固有の内容を「目的・適用範囲」と「基本方針」へ統合した。
- executor が実行した prettier と markdownlint は通った。runner の検査では、適用対象の `lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`test:docs`、`validate:schema` が通り、ほかは変更の種類により非適用だった。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/standards/schema-versioning-standard.md`: 採点指摘 F001〜F016 に沿って、実装や正本と合わない古い記述を直した。章「値制約・判定基準」を削除し、版の表記は「目的・適用範囲」へ、CHANGELOG に書く中身は「基本方針」へ移した。`enum` の値の追加はイベントだけを例外として書いた。`v1` を削除する版の CHANGELOG の記載先は「移行の注意」にそろえた。今の実装が対応していない事項は、「運用・見直しルール」に `_UNDECIDED_` として明示した。

## 3. 申し送り

- 判断が要る指摘（F004・F012 の残り）: 本標準は `enum` への値の追加を「読み手（検査・生成）が未知の値を許す場合に限る」とするが、読み手に古い版の CLI を含むかは決まっていない。一方 `specdojo:record-event-versioning-guide` は、`type`・`action` の追加を古い CLI が止まっても版を上げない扱いにしている。今回はイベントだけを例外として書いた。選択肢: (1) 古い CLI を読み手に含め、イベント以外の `enum` の追加は `v2` に上げる。(2) 同じ版に同梱した検査・生成だけを読み手とし、古い CLI への影響は CHANGELOG の「移行の注意」で知らせる。
- `v2` を出すまでに対応の方法を決める事項を、本文の「運用・見直しルール」に `_UNDECIDED_` として残した: Markdown の文書ごとの版の宣言と schema の選択、CLI 本体が直書きのパスで読む schema の `v1`・`v2` の読み分け、`doctor` による `v1` の参照の残りの検出。
- 章「値制約・判定基準」を削除した。版の表記は「目的・適用範囲」、CHANGELOG に書く中身は「基本方針」へ移し、`v1` を残す期間とお知らせの必須は「規範本体」の記述を正本とした。任意の章のため標準の章構成には反しない。後ろの章番号は繰り上がった。この文書の ID を参照しているのは、確かめた範囲では `CHANGELOG.md` だけで、章への参照はなかった。
- F016 は `specdojo:docs-structure-guide` と `specdojo:record-event-versioning-guide` の決まりに合わせ、`v1` を削除する版の記載先も CHANGELOG の「移行の注意」にそろえた。
- 指摘を実装・schema・正本に照らすため、対象の指摘が挙げた実装（`src/notice/notice.ts`、`src/update/run.ts`、`validate-yaml-schema.ts` など）、`notice.schema.yaml`、関連する guide・reference・standard を読み取り専用で参照した。
- rate limit後に carbon-executor から opus-executor へ切り替え、2026-12-17T00:00:03.798Z に再開

## 4. 進め方と型の適用

plan では rulebook・recipe・sample がいずれも `_MISSING_` のため、型は参照していない。採点指摘を正本とし、指摘が挙げた実装（`src/notice/notice.ts`、`src/update/run.ts`、`validate-yaml-schema.ts` など）、`notice.schema.yaml`、関連する guide・reference・standard を読み取り専用で参照して、記述を照らし合わせた。重複していた章は削除し、固有の内容だけを適切な章へ統合した。版を実際に出すまで対応方法が決まらない事項は、推測で埋めず `_UNDECIDED_` として残した。ほかの文書、ID、`status`、残した見出しの名前は変えていない。
