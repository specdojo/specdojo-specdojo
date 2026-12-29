---
specdojo:
  id: prj-0001:pjr-ngtz-lp-doc-links-check
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  registered_at: "2026-12-19T14:11:50Z"
  completed_at: "2026-12-29T16:00:40Z"
  conclusion: 公開中の LP から文書サイトへのリンク 10 件が、すべて 200 を返すことを確かめた
  derived_from:
    - PJR-556R
---

# PJR-NGTZ LP の文書リンク 6 件が ja/ で 200 を返すかを確かめる

## 1. 概要

prj-0002 の PJR-KF5F で LP の直しを公開した後に、specdojo.org の文書リンク 6 件が docs.specdojo.org の ja/ で 200 を返すことを確かめる。

## 2. 入力

- PJR-EXZS の決定: 公開後に docs.specdojo.org の 200 を確かめる。PJR-1Y83 の照合（2026-12-19）で、リンク 6 件は開発中の版の next/ja/ の形で 200 を返すことを確かめ済み。
- LP の直しはリリースの後に行う（indie、2026-12-19）。

## 3. 完了条件

- 公開中の specdojo.org から docs.specdojo.org へのリンクが、すべて 200 を返す。

## 4. 作業内容

| No  | 作業                                               | 担当 | 状態 | メモ |
| --- | -------------------------------------------------- | ---- | ---- | ---- |
| 1   | 公開中の LP の文書リンクを取り出し、応答を確かめる | PM   | done | -    |

## 5. 対応結果

2026-12-30 に、公開中の specdojo.org（日本語と英語）から docs.specdojo.org へのリンクを取り出し、応答を確かめた。`ja/` の 5 件と `en/` の 5 件が、すべて 200 を返した。残課題はない。

## 6. 関連ドキュメント

- PJR-EXZS、PJR-1Y83
