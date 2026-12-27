---
specdojo:
  id: prj-0001:pjr-7f1m-unreadable-ticket-names
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-27T16:38:54Z"
  due_on: null
  derived_from:
    - PJR-T9D1
  commit_type: fix
  commit_scope: register
---

# PJR-7F1M agent が読めない名前の個票を、起票と実行の前に見つける

## 1. 概要

topic に secret が入ると、守りの設定に当たって executor が個票を読めず、完了条件を知らないまま作業して止まる。先に見つけて名前の変え方を示す。0.23.0 で直す。

## 2. 入力

- 2026-12-28、PJR-T9D1（topic は `default-gitignore-secrets`）の executor が、個票を読めずに incomplete で止まった。配布する claude の許可の設定は、名前に `secret` を含むファイルの読み取りを拒む。個票のファイル名は topic から作るため、これに当たった
- 個票を読めないと完了条件が分からず、対応結果も書けない。この run は、完了条件で禁じた `CHANGELOG.md` も変えていた
- 名前を変えて避けた（`register update --topic`）。守りの設定は変えていない
- 登録簿には、ほかに `secret` を含む個票が 2 件ある（PJR-7FAS・FMA4。どちらも前の項目）

## 3. 完了条件

- 配布する許可の設定で読めない名前になる topic を、起票か `register update --topic` のときに見つけ、理由と、別の名前を付ける直し方を示す。拒むか警告にとどめるかは executor が選び、理由を対応結果に書く。
- タイトルから topic を自動で導くときは、読める名前になる。
- すでにある個票は、`exec run --register` が agent を起動する前に見つけ、名前の変え方を示して止まる。
- 判定に使う名前の決まりは、配布する許可の設定（claude・opencode など）から調べ、対象の agent ごとの違いを対応結果に書く。
- 守りの設定は変えない。許可も広げない。
- 上の動きをテストで確かめてある。
- `CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                         | 担当 | 状態 | メモ |
| --- | ---------------------------- | ---- | ---- | ---- |
| 1   | 読めない名前の決まりを調べる | DEV  | open | -    |
| 2   | 起票と実行の前に見つけて示す | DEV  | open | -    |
| 3   | テストと文書を直す           | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
