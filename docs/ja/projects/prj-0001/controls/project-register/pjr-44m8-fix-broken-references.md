---
specdojo:
  id: prj-0001:pjr-44m8-fix-broken-references
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: easy
  owner: DEV
  registered_at: "2027-01-02T04:16:24Z"
  derived_from:
    - PJR-69MN
---

# PJR-44M8 見つかった参照切れ 189 件を直す

## 1. 概要

余分な project 名の付いた参照 151 件を正しい形に直し、指す先の無い参照 38 件を、実在する先か、リンクでない書き方に直す

## 2. 入力

- 決定: PJR-69MN の 9
- 一覧: `index broken-refs --project prj-0001`（PJR-N7JH）
- 登録簿の個票が多いため、specdojo-orchestrator が直す。ほかの実行が登録簿を書いていないときに行う

## 3. 完了条件

- `index broken-refs --project prj-0001` が 0 件・終了コード 0 になる。
- 変えたのは参照の書き方だけで、個票の結論・理由などの文は変わっていない（差分を機械で確かめる）。
- 無くなった実行の記録を指す参照は、ID を文字として残し、記録を片付けたことが分かる。
- `exec records audit` と `register build` が、直した後も違反・エラーを出さない。

## 4. 作業内容

| No  | 作業           | 担当                  | 状態 | メモ |
| --- | -------------- | --------------------- | ---- | ---- |
| 1   | 参照を直す     | specdojo-orchestrator | open | -    |
| 2   | 検査で確かめる | specdojo-orchestrator | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
