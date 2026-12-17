---
specdojo:
  id: prj-0001:pjr-bayz-doc-grade-periodic
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-16T14:44:38Z"
  due_on: null
  derived_from:
    - PJR-C5HG
  depends_on:
    - PJR-VD9B
  commit_type: feat
  commit_scope: grade
---

# PJR-BAYZ guide・standard などを、文書を並べずに選んで定期に grade できるようにする

## 1. 概要

本文が変わった guide などが定期の採点から漏れるため、種類でまとめて選べるようにする

## 2. 入力

- 2026-12-16、indie が、epic を起票して grade から手直しまでを一気に進めること、Claude だけでなく agy も使うことを依頼した。push とリリースは含まない

- 版の計画（indie、2026-12-17）: 0.19.0 に含める

## 3. 完了条件

- 前提: guide・standard・reference・philosophy は、成果物カタログ（`dct-framework-docs.yaml`）に載せてある（PJR-VD9B）。カタログから選ぶ `--target deliverable` で足りる部分は作らない。
- `grade list` と `grade run` の `--target deliverable` の自動の選び方が、カタログにある、SpecDojo のメタ情報を持たない文書（例: `typescript.instructions.md`）1 件で全体を止めない。その文書を警告に出して飛ばし、残りを選ぶ。`--path` で明示したときは今のとおり止める。当たる例のテストがある。
- guide・standard・reference・philosophy のうち、本文が変わったものと記録のないものを、文書を 1 件ずつ書き並べずに選べる。今は `--path` で明示する必要がある。選び方（`grade` の引数か、job の入力か）は executor が決め、理由を対応結果に書く。非推奨の文書は選ばない。
- 今の `--target kata`・`--target deliverable` の既定の選び方は変えない。
- `<type>-authoring-standard` の本文が変わったとき、その種類の文書を採点し直す対象として選べる。
- 定期の採点（`rtn-grade-recheck` などの今の routine と job）に入れる定義の案を、対応結果に書いている。有効にするかと時刻・評価者・1 回の上限は利用者が決めるため、routine は `enabled: false` のままにする。
- 1 回に採点する件数の上限を指定できる（今の引数で足りるならそれを使う）。
- 単体テストがあり、コマンドリファレンスの `grade` の節が実装に揃っている。
- `CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」に区分と行の文案を書く。依存、`package.json`、保護された設定は変えない。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。

## 4. 作業内容

| No  | 作業                                                 | 担当               | 状態 | メモ |
| --- | ---------------------------------------------------- | ------------------ | ---- | ---- |
| 1   | 完了条件の内容を直す                                 | DEV                | open | -    |
| 2   | 差分を読み、実物で確かめて cli の develop へ取り込む | オーケストレーター | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
