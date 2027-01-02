---
specdojo:
  id: prj-0001:pjr-44m8-fix-broken-references
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: easy
  owner: DEV
  registered_at: "2027-01-02T04:16:24Z"
  completed_at: "2027-01-02T07:21:02Z"
  conclusion: 参照切れ 179 件をすべて直し、検査が 0 件になった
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
| 1   | 参照を直す     | specdojo-orchestrator | done | -    |
| 2   | 検査で確かめる | specdojo-orchestrator | done | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

### 直したことと確かめ（specdojo-orchestrator、2027-01-02）

| 直し方                                                                         | 対象                                     |
| ------------------------------------------------------------------------------ | ---------------------------------------- |
| プロダクト文書の ID から、余分な project 名を外す                              | 141 件（個票、schedule の 2 ファイル）   |
| 片付けた実行の記録は、ID を文字で残し「記録は片付け済み」と書く                | 個票と、cli の業務手順書 4 件            |
| 名前が変わった個票・型の ID を、今の ID に直す。無くなった型の ID は文字にする | 個票                                     |
| 自分自身を指す `supersedes` を消す                                             | PJR-0119                                 |
| 記法の説明の `[[id]]` を、参照切れに数えない                                   | cli の `index broken-refs`（テストあり） |

- `index broken-refs --project prj-0001` は 0 件・終了コード 0（2,757 文書、20,572 件の参照）。
- 個票の差分を機械で比べ、参照の書き方のほかに変わったのは、上の ID の直しと `supersedes` の 2 行だけだった。
- `exec records audit` は違反 0 件（92 件の変更）。`register build` を含む記帳と取り込みにエラーは無い。
- 途中で、対象・入力・説明の 23 か所（22 項目）を、記録を残さずに直していた。`exec records audit` が見つけたので、元に戻し、理由を付けて `register update` で直し直した。
- 直し直すとき、YAML の成果物を正しい ID で対象に指定できない不具合が見つかった。同じブランチで直し、テストと変更履歴を足した（cli の `3331faaa`）。
- cli の変更は全テスト（12,792 件）が通り、`develop` に取り込んだ（`3f361221`）。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
