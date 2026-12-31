---
specdojo:
  id: prj-0001:xer-t-full-docs-mqwn-20261231t211123z-24b3c55f
  type: exec-result
  task_id: T-FULL-DOCS-MQWN
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-MQWN/20261231T211123Z-24b3c55f/plan.md
  started_at: "2026-12-31T21:11:38.795Z"
  completed_at: "2026-12-31T21:29:21.102Z"
  agent: sonnet-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/050-business-acceptance-criteria/bac-agent-config-operation.md
---

# Edit Result

## 1. 実施内容

- `cli:docs/ja/product/050-business-acceptance-criteria/bac-agent-config-operation.md`（業務受入条件（構成変更））を新規に下書きした。`status` は `draft`。
- BPS 3 件と成功基準を根拠に、BAC-01〜09 の受入条件、実装との対応表、未決事項を記述した。
- runner の適用対象の検査（`lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`validate:schema`）は成功した。変更内容に該当しない検査は非適用となった。

## 2. 変更ファイル

- `cli:docs/ja/product/050-business-acceptance-criteria/bac-agent-config-operation.md`: agent・provider 構成を含む稼働構成の変更を、評価、構成案の承認、反映、検証まで業務として進められると判断するための受入条件を新規に下書きした。BAC-01〜09、実装との対応表、未決事項を含む。

## 3. 申し送り

- 進め方と型の適用: 参照は bac の rulebook・recipe・sample・template、BPS 3 件、br-agent-config-safety-boundary、成功基準と受入条件、prj-overview、`src/exec/handoff.ts`、`src/update/run.ts`。bac-task-completion は形式の参考。`_CONTEXT_` の指示は無く、外部調査はしていない。
- 提案値: 確認者・合意者（PO・ARC・PM・QE）の割り当ては `_ASSUMPTION_`。PO が受入の合意時に確定する。
- 未決（PO）: 構成案を承認するロール。
- 未決（ARC・PO）: `specdojo update` のまとめ反映（`--apply-unmodified` と対話の all。新しい配布ファイルは確認なしで足す）を、承認した範囲の反映と認めるか。BPS `bps-config-change-apply-verify` は配布ファイルの差分を一つずつ確かめるとする。登録簿の項目はまだ無い。
- 実装の制約: `exec handoff apply` は `--register` 必須で、Schedule task の申し送りには使えず手作業の反映になる。BPS の「申し送りの適用」は対象を登録項目に限っていないため、BPS かCLI のどちらを合わせるかを ARC が判断する。
- 食い違いの候補（ARC）: 伏せ字の差分について、exec設定ガイドは手で反映するとするが、BPS の E-01 は構成案の作り直しへ戻す扱いで、br-agent-config-safety-boundary は判定不能として ARC が補うとする。BAC-08 では伏せ字のケースを期待値にしていない。
- 型の気づき: `specdojo:bac-rulebook` の「本文要件」は業務側の確認者と合意対象を示すよう求めるが、レビュー観点は文書を確かめる・承認する役割の割り当てを本文に求めないとしており、書く範囲の境目が分かりにくい。直し方の案: rulebook に「受入の合否を確かめる業務上の役割は書き、文書レビューの担当は書かない」と区別を明記する。
- 適用外の検証: `npm run validate:catalog`（成果物の変更は cli リポジトリの product 文書だけで、docs/ja/projects/ に及ばない。）
- 適用外の検証: `npm run validate:history-links`（履歴蓄積ファイルを変更していない。）

## 4. 進め方と型の適用

`bac` の rulebook・recipe・sample・template と、依存する BPS 3 件、`br-agent-config-safety-boundary`、成功基準と受入条件、`prj-overview`、実装の `src/exec/handoff.ts` と `src/update/run.ts` を参照して下書きした。`bac-task-completion` は形式の参考にした。確認者・合意者（PO・ARC・PM・QE）の割り当ては `_ASSUMPTION_` とし、PO が受入の合意時に確定する。`_CONTEXT_` の指示は無く、外部調査はしていない。未決事項は、構成案を承認するロール（PO）と、`specdojo update` のまとめ反映を承認した範囲の反映と認めるか（ARC・PO）などである。
