---
specdojo:
  id: prj-0001:pjr-v6a8-coordinator-skill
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
  registered_at: "2026-12-13T12:05:03Z"
  due_on: "2026-12-24"
  derived_from:
    - PJR-FRTY
  depends_on:
    - PJR-4H83
---

# PJR-V6A8 統括の本文（skill）と agent の設定を作る

## 1. 概要

統括オーケストレーターの skill と、書き込みと Bash を絞る agent の設定の案、運用メモを作る

## 2. 入力

- 設計の正本: cli の feature/coordinator の specdojo:coordinator-orchestrator-guide（PJR-PFC7）の「子の todo の分け方の案」の 5 番。cli の変更は --integration-branch cli=feature/coordinator で統合する

## 3. 完了条件

- 統括オーケストレーターの skill の本文の案（`coordinator-orchestrator` が何をどの順で行うか: `coordinator collect` を読む → 期限・優先度・依存・epic の `due_on`・`sch-milestones.yaml` から 1 日分を選ぶ → `plan draft` の `--input` の YAML を書く → 利用者に計画を示して承認を求める → 承認後に `coordinator grant` → 翌朝の `collect` で結果を読む。許さない操作と上限。困ったときに question を起票する先）が、cli の `templates/` 配下の配布の雛形として新しく作られている。保護された設定（`.agents/skills/`・`.claude/` など）の中には置かない。
- 統括の agent の設定の案（書き込みを統括の project の `base_path` に限る、`git push`・`guarded-push`・`git tag`・`npm publish`・`register close`・`coordinator plan approve` を Bash で拒否する）が、配布の雛形または設計の文書に書かれている。各環境（claude・codex など）でどう表すかを示している。
- 対話型のオーケストレーターの本文に足す文の案（会話で利用者が承認した計画を `coordinator plan approve --by <人>` で記録する、予約名 `coordinator-orchestrator` の説明。PJR-GZHN の対応結果の文案を含む）が、個票の対応結果と報告の `handoff` に書かれている。本文と各環境のラッパーは保護された設定を含むため executor は変えない。
- 統括の運用メモの雛形（`playbook scaffold` の形に合わせる）がある。
- 設計の文書の「子の todo の分け方」と本文の該当の節が、作ったものに合わせて直されている。
- 親の検証（`npm test` を含む）が通る。`CHANGELOG.md` は変えず、対応結果に区分と行の文案を書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
