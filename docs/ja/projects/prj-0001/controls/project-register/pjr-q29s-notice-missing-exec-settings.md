---
specdojo:
  id: prj-0001:pjr-q29s-notice-missing-exec-settings
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: change-request
  item_status: open
  priority: medium
  registered_at: "2026-12-31T14:21:49Z"
---

# PJR-Q29S agent の実行の設定が無いことに、todo を起票しても気づけない

## 1. 変更要求

todo を起票しても、agent の名簿と exec-defaults.yaml が無いことを知らされず、任せる段で初めて分かる。起票や起動のときに気づけるようにしたい。

## 2. 入力

- 提案 1: 最初の todo を起票したとき、名簿か exec-defaults.yaml が無ければ、init --exec を 1 行で案内する
- 提案 2: orchestrator brief は、sync が有効な project では、登録簿の専用ブランチの項目も数えて段階を判定する
- 確かめたこと（2026-12-31、0.23.2）: sync が有効な project で 10 件を超える項目を起票しても、register branch-merge の前は brief が段階 2（register is empty）を返した。取り込んだ後は段階 3 になった。段階 2 の間は、missing-exec-settings の注意が後回しになる
- init の質問を 3 つに絞った決定（PJR-EVNR）は変えずに、気づく機会を足す提案である
- 仕分け（2026-12-31、specdojo-orchestrator）: 優先度の案は medium（今は medium）。理由: 0.24.0 で扱う案。提案 1 は PJR-CFMZ で新しいリポジトリでは解消する。提案 2 の段階の判定は未対応

## 3. 影響評価

<!-- 小さな変更はこの表だけで済ませる。影響調査を文書に分けたときは結論だけを書く。分ける目安と作り方は、プロジェクト登録簿 作成ルールの「変更要求と影響調査」に従う。 -->

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 運用         | _TODO_ |

## 4. 審査・決定

| 項目     | 内容                              |
| -------- | --------------------------------- |
| 審査結果 | 承認 / 条件付き承認 / 却下 / 保留 |
| 決定者   | _TODO_                            |
| 決定日   | _TODO_                            |
| 実施条件 | _TODO_                            |

## 5. 実施追跡

| 項目     | 内容   |
| -------- | ------ |
| 実施担当 | _TODO_ |
| 実施期限 | _TODO_ |
| 完了条件 | _TODO_ |
| 対応結果 | _TODO_ |

## 6. 関連ドキュメント

<!-- 影響調査を文書に分けたときは、作った影響調査へのリンクをここに書く。 -->

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
