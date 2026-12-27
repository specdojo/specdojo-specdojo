---
specdojo:
  id: prj-0001:pjr-a4zy-agent-git-state-coverage
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-27T16:55:58Z"
  due_on: null
  derived_from:
    - PJR-W3MW
  commit_type: fix
  commit_scope: exec
---

# PJR-A4ZY Git の状態の比較の、見落としと誤って止める場合を直す

## 1. 概要

include 先や .git/info の変更を見落とし、gh の設定や退避した hook では誤って止まる。両方を直す。

## 2. 入力

- 由来: Fable の監査（PJR-W3MW、2026-12-28）の S-07・P-03・P-04（重さ 中・低）
- 根拠と再現の手順は、PJR-W3MW の対応結果にある

## 3. 完了条件

- local の設定が include するファイル、`.git/info/attributes`、`.git/info/exclude`、起動の前からある branch の upstream の変更で止まる。
- `gh` が書く `remote.<name>.gh-resolved` と、hook の置き場の `<name>.old` では止まらない。ほかのキーと、hook になりうる名前のファイルは今までどおり止める。
- 並べて流した run と、人の普通の操作で止まらないことをテストで確かめてある。
- index の扱いは、止めるか残すかを決めて理由を書く。
- lefthook の hook の中のパスの扱い（PJR-V4KJ）は、この項目では変えない。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。保護された設定の変更が要るときは、差分の案を対応結果と報告の `handoff` に書く。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- agent に許す範囲を広げない。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ |
| --- | -------------------------------------- | ---- | ---- | ---- |
| 1   | PJR-W3MW の対応結果を読み、再現を試す  | DEV  | open | -    |
| 2   | 直してテストを足す                     | DEV  | open | -    |
| 3   | 文書を日英で合わせ、対応結果にまとめる | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
