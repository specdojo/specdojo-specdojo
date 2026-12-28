---
specdojo:
  id: prj-0001:pjr-8je9-kata-confirm-business
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: decision
  item_status: decided
  priority: high
  owner: PO
  registered_at: "2026-12-28T10:55:05Z"
  due_on: "2026-12-28"
  completed_at: "2026-12-28T10:55:45Z"
  conclusion: bes-index・cdfd-uc・sf-index を確定する。dmd-index の見出しから「（必須）」を外し、画面とコマンドの索引は ID だけを先に決める。
  derived_from:
    - PJR-Y7TN
---

# PJR-8JE9 業務・データ・画面の型 3 種を確定し、索引と見出しの決まりを決める

## 1. 背景

確定の前の見直し（PJR-Y7TN）で、業務・データ・画面の型 9 種のうち 3 種は確定してよい、3 種は直してから確定、3 種は利用者の判断が要ると分かれた。入れる版は 0.23.0。

## 2. 検討した選択肢

| 決めること                                 | 候補                                                                                                       | 採った案 |
| ------------------------------------------ | ---------------------------------------------------------------------------------------------------------- | -------- |
| `bes-index`・`cdfd-uc`・`sf-index`         | 確定する / 見送る                                                                                          | 確定する |
| `dmd-index` の「関連ドキュメント（必須）」 | A: 今のまま / B: 「（必須）」を外す                                                                        | B        |
| `uis`・`clis` が指す索引                   | A: 型は後で作り、ID（`uis-index`・`clis-index`）だけを決めて書く / B: 今のまま / C: 「作る場合は」と弱める | A        |

## 3. 決定内容

- `bes-index`・`cdfd-uc`・`sf-index` を確定（`ready`）する。
- `dmd-index` の見出しを「関連ドキュメント」に改めてから確定する。
- `uis` と `clis` の命名の章に、索引の ID（`uis-index`・`clis-index`）を予約として書いてから確定する。索引の型は後で作る。
- `bps`・`dmd`・`cdsd` は、見直しの F1〜F6 を直してから確定を伺う。

## 4. 採択理由

- _TODO_: 判断根拠を記載する。

## 5. 承認

- 承認者: indie（2026-12-28）。対話で、オーケストレーターのお勧めのとおりと答えた。

## 6. 影響範囲とフォローアップ

| 項目       | 内容   |
| ---------- | ------ |
| 影響範囲   | _TODO_ |
| 必要な対応 | _TODO_ |
| 追跡先     | _TODO_ |

## 7. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
