---
specdojo:
  id: prj-0001:pjr-h6xh-release-0224-independent-review
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: hard
  owner: QA
  registered_at: "2026-12-28T19:10:08Z"
  due_on: "2026-12-30"
  block_reason: "executor validation failed or not run: catalog validate, cli の test:unit / test:integration / typecheck; rate limit fallback: sol-executor -> opus-executor at 2026-12-28T19:24:43.790Z"
  derived_from:
    - PJR-93NT
---

# PJR-H6XH 0.22.4 の公開の前に、差分を実装者と別の目で確かめる

## 1. 概要

0.22.3 から 0.22.4 の候補までの差分を読み、公開を止めるべき誤りが無いかを調べる。直さず、結果だけを書く

## 2. 入力

- 対象は `cli` の版 0.22.3 のタグから、パッチ 0.22.4 の作業ブランチの先端（commit 508f3394）までの差分。変更は PJR-2R1E・PJR-A0HR・PJR-2AE7 の 3 件と、版上げ
- 調べるだけの項目。`cli` のファイルは変えない。試しは作業ツリーの外の使い捨ての場所で行い、本物のグローバルの Git 設定に触れない

## 3. 完了条件

- 3 件それぞれについて、直しが狙いどおりか、誤って止まる・見逃す・値を失う筋道が無いかを、場所と再現の筋道つきで書いてある
- 変更履歴の文が、実際の動きと合っているかを確かめてある
- 指摘ごとに、公開を止めるか・次の版でよいかと、その理由がある。指摘が無ければ、確かめた範囲を書いてある
- `cli` に変更が無い

## 4. 作業内容

| No  | 作業                           | 担当 | 状態 | メモ |
| --- | ------------------------------ | ---- | ---- | ---- |
| 1   | 差分を読んで確かめ、結果を書く | QA   | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
