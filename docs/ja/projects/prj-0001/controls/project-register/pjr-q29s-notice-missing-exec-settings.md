---
specdojo:
  id: prj-0001:pjr-q29s-notice-missing-exec-settings
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: change-request
  item_status: waiting
  priority: medium
  registered_at: "2026-12-31T14:21:49Z"
  block_reason: "parent validation failed: cli:test-integration"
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

| 観点         | 影響                                                                                                      |
| ------------ | --------------------------------------------------------------------------------------------------------- |
| スコープ     | `register add` の案内と、`orchestrator brief` の段階の判定。質問を 3 つに絞った決定（PJR-EVNR）は変えない |
| スケジュール | 0.24.0 に入れる                                                                                           |
| コスト       | 小さい。案内の 1 行と、項目を数える場所の変更                                                             |
| 品質         | 同期を有効にした project で、起票済みなのに「登録簿が空」と言われなくなる                                 |
| 運用         | 設定が足りないことに、任せる前に気づける                                                                  |

## 4. 審査・決定

| 項目     | 内容                                              |
| -------- | ------------------------------------------------- |
| 審査結果 | 承認                                              |
| 決定者   | indie                                             |
| 決定日   | 2027-01-01                                        |
| 実施条件 | 0.24.0 の実装の順番に含めて進める（会話での承認） |

## 5. 実施追跡

| 項目     | 内容                     |
| -------- | ------------------------ |
| 実施担当 | DEV                      |
| 実施期限 | 0.24.0 の公開まで        |
| 完了条件 | 次の一覧のすべてを満たす |
| 対応結果 | -                        |

完了条件:

- `register add` で `todo` を起票したとき、agent の名簿か `exec-defaults.yaml` が無ければ、足りないものと用意するコマンドを 1 行で案内する。そろっているときと、ほかの type の起票では出さない。起票の成否と `--commit` の動きは変えない。機械向けの出力があるときは、その形を壊さない。
- `orchestrator brief` は、`sync` が有効な project では、手元に取り込んでいない登録簿の専用ブランチの項目も数えて段階を判定する。同期ブランチが無い・読めないときは、今までどおり手元の項目で判定し、失敗で止まらない。
- `sync` が無効な project の判定は変わらない。
- 変えた動きのテストがあり、関係する文書（日本語と、英語版のあるもの）を直してある。全体のテストは親の検証で確かめる。
- 利用者への影響を `CHANGELOG.md` の `[Unreleased]` に書いてある。

## 6. 関連ドキュメント

<!-- 影響調査を文書に分けたときは、作った影響調査へのリンクをここに書く。 -->

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
