---
specdojo:
  id: prj-0001:pjr-5p8q-register-update-work-rows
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
  registered_at: "2026-12-10T21:59:21Z"
  due_on: "2026-12-17"
  commit_type: feat
  commit_scope: register
---

# PJR-5P8Q register update で作業内容の表の行と節の追記を扱えるようにする

## 1. 概要

オーケストレーターが awk・Python で作業内容の表の行や対応結果の追記を組み立てている手作業を、register update のオプション（--work-row・--work-add・--append-file など）へ移す

## 2. 入力

- 作業内容の表の状態は close の前の確かめが読むため、列の位置の決め打ちでなく見出しの名前で扱う
- 既存の --section・--section-file（節の丸ごとの差し替え）の動きは変えない

## 3. 完了条件

- `register update` で、個票の「作業内容」の表の既存の行を更新できる。`--work-row <No>` で行を指し、`--work-status <状態>`・`--work-memo <text>`・`--work-owner <担当>`・`--work-title <作業>` で列を替える。列は見出しの名前（`cli:src/register/ticket-headings.ts` の `WORK_TABLE_STATE_HEADERS`・`WORK_TABLE_NOTE_HEADERS` など）で探し、列の位置を決め打ちしない。表の解析は `cli:src/register/work-table.ts` の解析（`\|` をセルの中の文字として扱う）と共通にする。
- `--work-add <作業>` で表の末尾に行を足せる。No は既存の最大の No の次とし、`--work-owner`・`--work-status`（既定は `open`）・`--work-memo`（既定は `-`）を同時に指定できる。
- `--section <name> --append-file <path>`（または `--append <text>`）で、節の本文を消さずに末尾へ段落を足せる。既存の `--section`・`--section-file`（丸ごとの差し替え）の動きは変えない。
- 指した行・節・列が見つからないとき、`--work-row` と `--work-add` を同時に指定したときなどは、個票を書き換えずにエラーで止まる。黙って上書きしたり、別の列を書き換えたりしない。
- 書き換えた後の表は、prettier の整形（列幅の揃え）を通した形で書き、ほかの行と節は変えない。`--dry-run` は書き換えの差分を示して書かない。`--commit` は既存の update と同じく記帳・`register build`・commit を行う。
- 記帳のイベントに、変えた行の No と列、または追記した節の名前を残す。`register history` で読める。
- `--batch` の YAML でも、同じ項目（行の更新・行の追加・追記）を指定できる。
- `cli:docs/ja/specdojo/references/command-reference.md` の `register update` の節に、オプションと例を足す。運用メモ（`pm-orchestrator-playbook`）の、awk・Python で個票の表を書き換える手順が残っていれば、新しいオプションへの置き換えの案を対応結果に書く（運用メモは executor が直さない）。
- テストを `cli:tests/src/register/` に足す。少なくとも、行の更新、列の並びの違う表、セルの中の `\|`、行の追加、追記、見つからないときのエラー、`--dry-run` を確かめる。
- 親の検証で `typecheck`・`lint-ts`・`test-unit`・`test-integration`（cli）が通る。

## 4. 作業内容

| No  | 作業                                                  | 担当                  | 状態 | メモ |
| --- | ----------------------------------------------------- | --------------------- | ---- | ---- |
| 1   | 表の行の更新・追加と節の追記を register update に足す | executor              | open | -    |
| 2   | コマンドリファレンスとテストを足す                    | executor              | open | -    |
| 3   | 実物で確かめ、cli の develop へ取り込む               | specdojo-orchestrator | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
