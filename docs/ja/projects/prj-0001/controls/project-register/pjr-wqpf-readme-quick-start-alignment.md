---
specdojo:
  id: prj-0001:pjr-wqpf-readme-quick-start-alignment
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-20T12:57:11Z"
  due_on: "2026-12-26"
---

# PJR-WQPF README の始め方が今の init と版の上げ方に合っていない

## 1. 課題内容

README.ja.md の手順 2 は init で exec に y を選ぶと書くが、今の対話の init は provider とニックネームの 2 問だけで exec は有効にならない。版の上げ方も README は specdojo update、Quick Start は @specdojo/update と食い違う。英語版の前に直す。

## 2. 入力

- 外部のレビュー（ChatGPT による 0.19.1 のリリースレビュー、2026-12-20）の改善提案。オーケストレーターが cli の develop の実物と照らし合わせて当たっていると確かめ、indie が起票を承認した。
- 確かめたこと: src/init/init.ts の collectInitAnswers は --project・--yes が無いとき provider と nickname だけを聞き、exec は --exec が無ければ無効。Quick Start は init --exec を案内しており正しい。README の手順 6 の exec run は agent の設定が無く止まる見込み（未確認）。

## 3. 影響範囲

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 関係者       | _TODO_ |

## 4. 対応方針

| 項目     | 内容   |
| -------- | ------ |
| 原因     | _TODO_ |
| 対応策   | _TODO_ |
| 依存事項 | _TODO_ |
| 完了条件 | _TODO_ |

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
