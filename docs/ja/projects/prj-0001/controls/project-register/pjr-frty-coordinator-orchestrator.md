---
specdojo:
  id: prj-0001:pjr-frty-coordinator-orchestrator
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: epic
  track: coordinator-orchestrator
  item_status: open
  priority: high
  owner: BA
  registered_at: "2026-12-13T11:41:48Z"
  due_on: null
  derived_from:
    - PJR-M9H2
---

# PJR-FRTY 統括オーケストレーターを作る

## 1. 概要

PJR-M9H2 の決定に沿って、利用者の代わりに各 project の登録簿を読み、実行計画を作り、承認された計画の項目に autopilot を付ける統括オーケストレーター（coordinator-orchestrator、prj-0000）を作る

## 2. 入力

- PJR-M9H2 の決定（2026-12-13、indie 承認）: ① 計画の一括承認。許す操作は読む・計画の案・承認された項目への autopilot（承認の記録への参照が必須）・起票・催促。close・reject・defer・承認の無い autopilot・成果物と src の変更・push・リリースは許さない。上限は 1 日 10 件・project ごとに同時 2 件。予約名 coordinator-orchestrator。置き場は specdojo-specdojo の prj-0000 で、新しいリポジトリへ移せる設計
- 進め方（2026-12-13、indie）: cli は feature/kata と同じく長く使うブランチ feature/coordinator（作業ツリー worktrees/cli-feature-coordinator）で進め、子の run は --integration-branch cli=feature/coordinator で統合する。区切りで develop へ取り込む

- 版の計画の見直し（indie、2026-12-19）: 統括のコマンドは experimental として 0.19.0 に入る。この項目の確かめは 0.19.0 のリリースの後に行い、リリースを止めない。期限は外す。

## 3. 範囲（track と domain）

_TODO_: Frontmatter の `track` が担う範囲と対象 domain、対象外の境界を記載する。

## 4. 完了の判断の基準

- 全 project の open な項目をまとめて読むコマンド、実行計画の書式と承認の記録、承認された計画の項目に限って統括が autopilot を付ける仕組み（上限の検査を含む）、予約名 `coordinator-orchestrator` と統括の本文（skill）がそろい、cli の develop に取り込まれている。
- specdojo-specdojo に統括の project `prj-0000` が置かれ、prj-0001 と prj-0002 を管理する設定になっている。
- 統括の project を新しいリポジトリへ移せることが結合テストで確かめられている。
- 統括が 1 日分の実行計画を作り、利用者の承認を経て、prj-0001 の項目が 1 件以上実行されるところまで、実際に通して確かめている。

## 5. 子項目

子 todo は `register add --type todo --from <epic-id>` で起票する。現在の一覧と状態は `register build` が生成する epic 別ビューで確認する。

## 6. 対応結果

_TODO_: 完了を判断した根拠と残課題を記載する。未完了の場合は `-` とする。

## 7. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を文書 ID で記載する。
