---
specdojo:
  id: prj-0001:pjr-qszq-read-only-parallel-test-race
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
  registered_at: "2026-12-28T07:17:53Z"
  due_on: "2026-12-31"
  derived_from:
    - PJR-15MW
---

# PJR-QSZQ 並行の実行を確かめるテストが、混んだときに落ちないようにする

## 1. 概要

読み取り専用の 2 件が並んで動くことを確かめる統合テストが、負荷の高いときに落ちる。開始の順を偶然に頼らない形に直す。

## 2. 入力

- 2026-12-28 16:07 に、`cli:tests/src/exec/register-read-only.integration.test.ts` の「run side by side when they are read-only」が 1 度落ちた。記録は start・end・start・end で、期待は start・start・end・end だった。出力に `[scope] waiting` は無く、2 件は待たされていない。同じテストは単独で 3 回とも通った
- 入れる版は 0.23.0。製品の動きは変えない

## 3. 完了条件

- 2 件が並んで動くことを、偽の agent がもう 1 件の開始を待ち合わせるなど、機械の速さに頼らない方法で確かめている。待ちには上限があり、並ばないときは理由の分かる失敗になる
- 製品の側を、並べずに順に流すよう変えたときは、このテストが落ちることを確かめてある
- 宣言しない 2 件が順に動くことを確かめるテストは、今の意味のまま通る。同じ作りのテストがほかに無いかを調べ、結果を対応結果に書いてある
- 製品のコード・`CHANGELOG.md`・保護された設定は変えない。全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
