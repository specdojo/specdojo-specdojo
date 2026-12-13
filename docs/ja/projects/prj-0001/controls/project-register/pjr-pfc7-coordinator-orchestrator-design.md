---
specdojo:
  id: prj-0001:pjr-pfc7-coordinator-orchestrator-design
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: BA
  registered_at: "2026-12-13T11:44:32Z"
  due_on: "2026-12-16"
  derived_from:
    - PJR-FRTY
---

# PJR-PFC7 統括オーケストレーターの設計を決める

## 1. 概要

PJR-M9H2 で、統括オーケストレーター（coordinator-orchestrator）が利用者の代わりに各 project の登録簿を読み、実行計画を作り、利用者が 1 回承認した計画の項目にだけ autopilot を付ける形に決めた。子の todo を並べて作る前に、コマンド・記録の書式・承認つきの autopilot の付与・統括の project の設定・新しいリポジトリへの移し方を 1 本の設計の文書にまとめ、子の todo の分け方を決める。この項目では src を変えない。

## 2. 入力

- PJR-M9H2 の決定（2026-12-13、indie 承認）: ① 計画の一括承認。許す操作は読む・計画の案・承認された項目への autopilot（承認の記録への参照が必須）・起票・催促。close・reject・defer・承認の無い autopilot・成果物と src の変更・push・リリースは許さない。上限は 1 日 10 件・project ごとに同時 2 件。予約名 coordinator-orchestrator。置き場は specdojo-specdojo の prj-0000 で、新しいリポジトリへ移せる設計
- 9C2B の決定: 統括の管理の置き場は登録簿に新しい種類を足さず、統括用の project の epic・schedule（sch-milestones.yaml）・project をまたぐ todo で組む。既存の種類で表せないものが出たら、種類を足す decision を起票する
- 使える既存の仕組み: `external_projects` と project をまたぐ起票（`origin_project`・`origin_repository`）、受信箱と doctor の受信箱の行（5425）、autopilot と夜間の routine rtn-night-approved-register、epic の子の一覧 pjr-epic-items.md、dashboard、project move

## 3. 完了条件

- cli の `docs/ja/specdojo/guides/` に統括オーケストレーターの設計の文書が 1 本新しく作られ、ガイドの書き方の標準と既存のガイドの形（frontmatter・見出しの番号）に合っている。ファイル名と ID を対応結果に書いている。
- 設計の文書に次が書かれている。
  - 統括の働き（読む・計画・承認・autopilot の付与・結果を受ける）の流れと、各段で使うコマンド（既存のものと新しく足すもの）。新しく足すコマンドは名前・主なオプション・出力の形を示している。
  - 全 project の open な項目をまとめて読む方法。同じリポジトリの project と、`external_projects` の別のリポジトリの project を同じ形で読み、同じ ID の project を `origin_repository`（ERGC）の考え方で取り違えないこと。
  - 実行計画と利用者の承認の記録の書式と置き場（統括の project の中）。9C2B のとおり登録簿に新しい種類を足さずに表すか、足す必要があるならその理由。
  - 統括が autopilot を付けるときに、承認された計画への参照があること、上限（1 日 10 件・project ごとに同時 2 件）を超えないことを、どのコマンドがどう確かめて拒否するか。許さない操作（close・reject・defer・承認の無い autopilot・成果物と src の変更・push・リリース）を、どこで止めるか。
  - 予約名 `coordinator-orchestrator` の扱い（`--by` で受け付ける範囲）。
  - 統括の project `prj-0000` を specdojo-specdojo の中に置く設定の例と、新しいリポジトリへ移すときの手順（`project move`、管理する project の宣言の書き換え）。移せることを確かめる結合テストの観点。
  - 実行のされ方（夜間の routine か `exec run --register` か）と、各 project の側で有効にしておく必要のある設定。
  - 費用と起票の連鎖の深さの上限の案。
- 子の todo の分け方の案（タイトル・中身・順序と依存・難しさ）が、設計の文書と個票の対応結果に書かれている。
- 今の autopilot・routine・external_projects の実装を読んで、設計が前提にする振る舞いを確かめたことと、その根拠（ファイルと関数）が対応結果に書かれている。
- src・tests・保護された設定を変えていない。
- 親の検証（文書の検査を含む）が通る。

## 4. 作業内容

1. PJR-9C2B・PJR-M9H2 の決定と、autopilot・夜間の routine・external_projects・受信箱・dashboard の実装とガイドを読む。
2. 設計の文書を書く。
3. 子の todo の分け方の案を設計の文書と対応結果に書く。

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
