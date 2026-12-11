---
specdojo:
  id: prj-0001:pjr-5p8q-register-update-work-rows
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-10T21:59:21Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-11T11:12:00Z"
  conclusion: register update に --work-row・--work-add・--append(-file) を足し、cli の develop へ取り込んだ（9a8a5c1）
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

| No  | 作業                                                  | 担当                  | 状態 | メモ                                                                                       |
| --- | ----------------------------------------------------- | --------------------- | ---- | ------------------------------------------------------------------------------------------ |
| 1   | 表の行の更新・追加と節の追記を register update に足す | executor              | done | `cli:src/register/ticket-edit.ts` ほかに実装                                               |
| 2   | コマンドリファレンスとテストを足す                    | executor              | done | リファレンスと `work-rows.test.ts` を追加                                                  |
| 3   | 実物で確かめ、cli の develop へ取り込む               | specdojo-orchestrator | done | 実物で確かめ、cli の develop へ 9a8a5c1 で取り込んだ。tests/src/register は 691 件が通った |

## 5. 対応結果

実施内容:

- `register update` に `--work-row <No>`（`--work-title`・`--work-owner`・`--work-status`・`--work-memo`）、`--work-add <作業>`、`--section <名前> --append <text>` / `--append-file <path>` を追加した。表の列は見出しの名前で探し、`\|` はセルの中の文字として扱う（解析は `work-table.ts` の `locateWorkTable`・`splitTableRow` を共通化）。
- 指した行・列・章が無い、`--work-row` と `--work-add` の同時指定、`--topic` との併用は、個票を書き換えずにエラーにする。書き換えた表は表示幅をそろえて書き、`--dry-run` は `-`/`+` の差分だけを示す。
- 記帳は `field: section` に `作業内容 row 1: 状態`・`作業内容 row 3 added`・`対応結果 appended` を残す。`--batch` は `work_rows`・`work_adds`・`appends` を受ける。既存の `--section`・`--section-file` の動きは変えていない。

成果物:

- `cli:src/register/ticket-edit.ts`（新規）、`cli:src/register/work-table.ts`、`cli:src/register/ticket-headings.ts`、`cli:src/register/update.ts`、`cli:src/register/create-commands.ts`、`cli:src/register/batch.ts`。
- `cli:docs/ja/specdojo/references/command-reference.md` の `register update` にオプションと例を追記。
- `cli:tests/src/register/work-rows.test.ts`（行の更新、列の並びの違う表、セルの中の `\|`、行の追加、追記、見つからないときのエラー、`--dry-run`）。`tests/src/register` は 42 ファイル 691 件が通った。

残課題:

- 親の検証（`typecheck`・`lint-ts`・`test-unit`・`test-integration`）は親 runner の結果を正とする。executor の手元では `tsc --noEmit` と `tests/src/register` の全件が通った。
- 運用メモ（`pm-orchestrator-playbook`）に、awk・Python で個票の表を書き換える手順は残っていなかった（`awk` の記載は `exec queue status` の EPIPE 回避のみ）。置き換えは不要。今後の手順は `register update --work-row`・`--work-add`・`--append-file` を案内するとよい。
- 表の整形は prettier 本体ではなく `displayWidth` による自前の列幅そろえ。全角・半角混在の表は prettier の結果と一致することをテストで確かめたが、特殊な文字幅では差が出うる。close の前の `lint:md` で確かめる。
- 作業 3（実物での確かめと cli の develop への取り込み）は orchestrator の担当で `open` のまま。

- オーケストレーターの確かめ（2026-12-11）: cli の `feature/register-update-work-rows` を一時の worktree で組み立て、この個票に `--dry-run` で当てた。`--work-row 3 --work-status done --work-memo`（セルの中の `\|` を含む）は行 3 だけを替えて列幅をそろえ直し、`--work-add` は No 4 の行を足し、`--section 対応結果 --append` は末尾に足した。無い行（`--work-row 9`）・無い節・`--work-row` と `--work-add` の同時指定は、書き換えずにエラーで止まった。作業 3 のメモとこの追記は、組み立てた CLI の `--work-row --work-memo --commit` と `--append-file --commit` で実際に書いた。
- 気づいたこと: `cli:src/register/create-commands.ts` は 1,058 行から 1,165 行（`max-lines` の数え方）に増えた。PJR-QKGN の分ける対象に入っている。
- cli の develop への取り込みは、register のコードのため利用者の承認を待つ。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
