---
specdojo:
  id: prj-0001:xer-t-full-docs-4hee-20261231t170532z-9219c11b
  type: exec-result
  task_id: T-FULL-DOCS-4HEE
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-4HEE/20261231T170532Z-9219c11b/plan.md
  started_at: "2026-12-31T17:05:45.025Z"
  completed_at: "2026-12-31T17:17:10.957Z"
  agent: sonnet-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/090-operations/opd-incident-response.md
---

# Edit Result

## 1. 実施内容

- `cli:docs/ja/product/090-operations/opd-incident-response.md` を新規に下書きした（`status` は `draft`）。agent・provider の障害で自動実行が止まった場合のエスカレーションと、block / reopen の判断の運用方針を定めている。公開物の利用停止などの他の障害は扱わない。
- 内容は `opd-index` の「体制・責任分界」と「障害対応方針」の差分とし、担当とエスカレーション、止まり方ごとの方針、block・再開・破棄の判断、reopen の判断、関連ドキュメントへの導線を記述した。
- runner の検査（`lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`validate:schema`）は、実行されたものがすべて passed だった。ほかの検査は変更の種類に当てはまらず `not_applicable` となった。
- 未決事項、仮置き、実装と文書の食い違いは、申し送りに残した。

## 2. 変更ファイル

- `cli:docs/ja/product/090-operations/opd-incident-response.md`: agent・provider 障害時の運用方針の下書きを新規に追加した。担当とエスカレーション、止まり方ごとの方針、block・再開・破棄の判断、reopen の判断、関連ドキュメントへの導線を記述した。`status` は `draft` のまま。

## 3. 申し送り

- 未決（`OPS` が案を整理し `PO` が決める）: 障害の優先度の条件・応答期限・当番、周知の条件と障害記録の置き場、`scp-RET-002` の retry・fallback の受入条件、quota で再開時刻が示された場合の自動再開、登録簿の項目を人が引き取る扱い。
- 仮置き（`_ASSUMPTION_`、`PO` の確認が必要）: `OPS` が切り分けと再開・破棄を判断して `PO` へ引き上げること、引き上げ条件の表、同じ原因の失敗が続く場合に `OPS` が自動実行を区切りで止めること。
- 食い違い: `cli:src/exec/limit.ts` は `quota_exhausted` でも provider の再開時刻を読めると `auto_resume` にする。exec運用ガイドの「レートリミット対応」は自動再開しないとし、`scp-RET-003` の検証欄も quota 除外を挙げる。本文では未決事項として残した。正しい側の確認が必要。
- 食い違いの可能性: exec運用ガイドの「blockedタスクの復帰」は `exec` の `--by` が `specdojo-orchestrator` などの予約 actor を受け付けるとする。過去の運用では名簿の人と agent だけという観測がある。本文では予約 actor に触れていない。
- 次の行動（対象外のため未編集）: `opd-index` の「関連ドキュメント導線」で `opd-incident-response` が「未作成」のままなので更新する。`sysd-cross-cutting-policy` などの「未作成」の記述も後で見直す。
- 型の気づき: `specdojo:opd-rulebook` の「本文要件」は `opd-index` の章の差分を同じ見出しで置くとするが、`opd-index` の章が大部分 `_UNDECIDED_` の場合に、分冊が具体化してよい範囲が分からない。案: 「記述ガイド」の「差分を持つ章」に、差分元が未決の項目は分冊で決めず、未決のまま実装・規範にある事実だけを補足する旨を足す。
- 適用外の検証: `specdojo catalog validate`（変更はプロダクトリポジトリの文書だけで、`docs/ja/projects/` 配下を変更していない）

## 4. 進め方と型の適用

`opd-rulebook` を構造の基準とし、`opd-access-control-sample` と `opd-incident-management-sample` を形式の参考にした。根拠は `opd-index`、`sysd-agent-settings`、`sysd-cross-cutting-policy`（`scp-RET` と `scp-STA`）、exec 運用ガイド、exec 見張りガイド、`src/exec/limit.ts`、`prj-overview` である。外部調査と、未委任の値の選定はしていない。根拠のない事項は本文で未決（`_UNDECIDED_`）または仮置き（`_ASSUMPTION_`）とし、決める担当とともに申し送りに残した。
