---
specdojo:
  id: prj-0001:pjr-v4kj-parallel-run-lefthook-hook-drift
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-27T15:19:11Z"
  due_on: null
  derived_from:
    - PJR-T7VV
  commit_type: fix
  commit_scope: exec
---

# PJR-V4KJ 並べて流した run の準備で、hook が変わったと誤って止まらないようにする

## 1. 概要

lefthook を使うプロダクトの run を並べると、別の run の準備が共有の hook を書き直し、agent が変えたと誤って判定される。比べ方の判断を待つ。

## 2. 入力

- 起きたこと（2026-12-28、specdojo 0.22.0）: 2 本の列で並べて流した PJR-T7VV が、executor が作業を終えた後に `agent-git-state-write`（`fields=cli:hooks`）で止まった。agent の操作の記録 254 件を調べ、hook を変える操作が無いことを確かめた
- 原因: 依存に lefthook があるプロダクトでは、`npm ci` の postinstall が `lefthook install` を流し、本体と worktree が共有する `.git/hooks` を書き直す。hook の中には、書いた lefthook の実行ファイルの絶対パスが入る。使う lefthook の置き場が変わるたびに、中身が変わる
- 再現: 使い捨てのリポジトリで、`specdojo-cli` と `specdojo-specdojo` の lefthook を順に `install` すると、hook の違いは実行ファイルのパスの 2 行だけだった
- 並べて流した別の run の worktree の準備や、その間にオーケストレーターが流した git の hook でも書き直しが起きる。`cli:src/exec/agent-git-state.ts` は「同じ hook の入れ直しは変化とみなさない」としているが、中身のパスの違いは想定していない
- 0.22.0 で hook の比較を加えたことによる退行（PJR-94X6 の後の変更、変更履歴の「agent の起動前後の Git の状態の比較」）。止まると executor からのやり直しになりうる
- 回避: 1 件ずつ流す

## 3. 完了条件

- 始める前に、比べ方を indie が決めてある（守りの検査をゆるめる変更のため）。
- 並べて流した別の run の準備で、lefthook の実行ファイルのパスだけが変わったときは、run が止まらない。
- hook の中身のほかの変化、hook の追加と削除、実行の権限の変化、知らない形のパスへの変化は、今までどおり止める。
- lefthook の版の違いで中身がほかにも変わる場合の扱いを決め、理由を対応結果に書く。
- 上の場合分けを、実際の lefthook が書いた hook の写しを使ったテストで確かめてある。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                       | 担当  | 状態 | メモ |
| --- | -------------------------- | ----- | ---- | ---- |
| 1   | 比べ方を決める             | indie | open | -    |
| 2   | 判定を直し、テストを足す   | DEV   | open | -    |
| 3   | 検証し、対応結果にまとめる | DEV   | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
