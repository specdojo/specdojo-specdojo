---
specdojo:
  id: prj-0001:pjr-qp49-coordinator-plan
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
  registered_at: "2026-12-13T12:04:30Z"
  due_on: "2026-12-24"
  derived_from:
    - PJR-FRTY
  depends_on:
    - PJR-QYGZ
---

# PJR-QP49 実行計画の decision と承認の記録（coordinator plan）を作る

## 1. 概要

coordinator plan draft・plan approve を作り、prj-0000 の decision の決定内容の表・要約値・期限で実行計画と利用者の承認を記録する

## 2. 入力

- 設計の正本: cli の feature/coordinator の specdojo:coordinator-orchestrator-guide（PJR-PFC7）の「子の todo の分け方の案」の 3 番。cli の変更は --integration-branch cli=feature/coordinator で統合する

## 3. 完了条件

- `coordinator plan draft --project <統括の project> --date <YYYY-MM-DD> --input <file>` が、統括が選んだ項目と理由の YAML を `coordinator collect` の結果と照らし、統括の project に「`<YYYY-MM-DD>` の実行計画」の decision を起票する。決定内容の表（列: 順・`ref`・`repository`・理由・難しさ）、入力の章（collect の実行時刻と各 project の読んだ commit）、`derived_from`（統括の epic）を設計の文書のとおりに書く。collect に無い項目・open でない項目・依存が止めている項目・1 日 10 件を超える案は、理由とともに拒否する。`--dry-run` がある。
- `coordinator plan approve --project <統括の project> --id <計画の ID> --by <人> --reason <text>` が、決定内容の表を正規化した sha256 を `plan-digest=sha256:<hex>` として `--reason` の先頭に入れて `register close`（`decided`）する。`--by` が名簿の人でなければ拒否する。`coordinator-orchestrator` の主体では拒否する。
- 計画の有効期間（題の日付の終わりまで）と、要約値を計算し直して一致を確かめる関数を、4 番の子（grant）が使える形で用意している。
- 上限の「project ごとに同時 2 件」は、付与して終わっていない項目の数では数えず、夜間実行の並列数に任せる（PJR-M9H2 の決定内容の追記、2026-12-13）。計画の上限の検査は 1 日 10 件だけとし、設計の文書の該当の記述（上限の表と `_UNDECIDED_`）をこの決定に合わせて直す。
- 単体テストで、起票の書式・拒否の各場合・要約値の一致と不一致・人でない承認の拒否を確かめている。
- コマンドリファレンスに `coordinator plan` の章がある。
- 親の検証（`npm test` を含む）が通る。`CHANGELOG.md` は変えず、対応結果に区分と行の文案を書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
