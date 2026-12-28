---
specdojo:
  id: prj-0001:pjr-5ye6-new-commands-review-0230
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-28T05:08:53Z"
  due_on: "2026-12-29"
---

# PJR-5YE6 0.23.0 に入れた新しいコマンドを、Fable で使う目と壊す目から確かめる

## 1. 概要

公開した後では変えにくい名前・引数・終了コードと、途中の失敗で記録が壊れる場合を、0.23.0 の公開の前に見つける。

## 2. 入力

- PJR-65DF・PJR-J54E・PJR-453M・PJR-1QEZ・PJR-3CQY・PJR-1QP2 で作った。specdojo-cli のブランチ feature/next-0230 にある

## 3. 完了条件

- 次の新しい機能を、使う人の目と、壊れたときの目で確かめてある。`register add --read-only`、`kata confirm`、`register show`、`register update` の一括の更新と `register close --complete-work`、`guarded-push --wait-checks` と `wait-checks`、状態だけの変更で採点し直さない判定
- 途中の失敗・並行の実行・登録簿の専用ブランチの有無・日本語と英語の設定で、記録が壊れたり、失敗を成功と報告したりする場合が無いかを確かめてある
- 名前・引数・終了コードが、今あるコマンドとそろっているかを確かめてある。公開した後では変えにくいものを、先に挙げてある
- 0.23.0 の公開の前に直すものの一覧が、対応結果の最初にある
- 指摘は、該当の箇所を読み直すか、使い捨てのリポジトリで再現して、正しいことを確かめてある。確かめられなかったものは、その旨を分けて書く
- 指摘ごとに、場所（ファイルと行）・起きること・重さ（公開の前に直す／次の版で直す／直さなくてよい）・直し方の案がある。言い回しや好みの指摘は載せない
- 問題が無かった観点も、何を確かめて無いと判断したかを 1 行ずつ書いてある
- 調べるだけで、個票のほかのファイルは変えない。試すときは、OS の一時の置き場に作ったリポジトリだけを使う
- 個票に場所を書くときは、製品のファイルを「specdojo-cli の `src/` の下の何」のように文で書き、`cli:` で始まる書き方を使わない
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
