---
specdojo:
  id: prj-0001:pjr-bt1w-audit-record-integrity
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2027-01-02T02:26:42Z"
  derived_from:
    - PJR-R1YT
---

# PJR-BT1W 記録を通さない書き換えと、記録の欠落を見つける検査を足す

## 1. 概要

前回のリリースなどの基準の commit と今の内容を Git で比べ、個票と event の書き換え・削除、記録の無い変更を示す。SAC-INT-07 と SAC-INT-08 を判定できるようにする

## 2. 入力

- 要件: nfr-integrity の nfr-int-007・nfr-int-008 と、受入条件 SAC-INT-07・SAC-INT-08（A〜F の 6 ケース）
- 決定: PJR-R1YT の「回答・結論」。個票は Git の履歴、タスクは run の段の記録と result と照合する
- 改ざんに数えないもの: CLI が行う記録の移行、ID の付け替え、同期での event の並べ直し（nfr-int-008）
- nfr と sac の文の直しは別の項目が行う

## 3. 完了条件

- 読み取りだけの検査が、基準の commit（タグや ref で指定）と今の内容を比べ、対象の ID・ファイル・違いを示す。違反があれば終了コード 1 を返す。
- `SAC-INT-08` の 6 ケース（個票の状態・個票の担当・登録簿の event の理由・実行 event の主体の書き換え、登録簿の event と実行 event の削除）を、それぞれテストで示せている。
- 登録簿の event が記録する項目（状態・担当など）が event なしに変わった個票と、必須項目の欠けた event を示す。分子と分母（変更の件数）を出す。
- タスクは、run の段の記録と result があるのに着手・停止・完了の event が無いものを示す。run を伴わない変更の記録し忘れは見つけられないことを、出力と説明に書いてある。
- 正しい操作（起票・更新・close・reopen、記録の移行、ID の付け替え、同期での並べ直し、`register branch-merge`）を違反に数えない。テストで確かめている。
- prj-0001 の今の登録簿に対して流した結果（件数・所要時間・誤検知の有無）が対応結果にある。
- コマンドリファレンス（日本語・英語）と `CHANGELOG.md` の未公開の節に書いてある。全テストは親の検証で確かめる。

## 4. 作業内容

| No  | 作業                                       | 担当 | 状態 | メモ |
| --- | ------------------------------------------ | ---- | ---- | ---- |
| 1   | 比べる範囲と誤検知を避ける方法を決めて作る | DEV  | open | -    |
| 2   | 今の登録簿で流して確かめる                 | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
