---
specdojo:
  id: prj-0001:xer-t-full-docs-598q-20270101t000443z-936ced3a
  type: exec-result
  task_id: T-FULL-DOCS-598Q
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-598Q/20270101T000443Z-936ced3a/plan.md
  started_at: "2027-01-01T00:04:57.491Z"
  completed_at: "2027-01-01T00:23:53.559Z"
  agent: sonnet-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/070-system-acceptance-criteria/sac-integrity.md
---

# Edit Result

## 1. 実施内容

- システム受入条件（完全性）の `sac-integrity` を `status: draft` で新規に下書きした。登録簿、タスクの状態、実行の記録、文書の参照の正確さと一致、および変更の追跡と改ざん検知を、`nfr-integrity` の基準で判定する内容である。
- `nfr-int-001`〜`nfr-int-008` に `SAC-INT-01`〜`SAC-INT-08` を同じ末尾番号で対応させ、8条件がすべて合格なら合格とした。基準値は `nfr-integrity` を正本とする暫定値である。
- 現状の手段では `SAC-INT-05` が未確認、`SAC-INT-08` が不合格となる見込みで、解消するまで本書は合格にならない。その旨は文書にも記した。
- runner が実行した検査のうち、対象となったもの（`lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`validate:schema`）はすべて合格した。

## 2. 変更ファイル

- `cli:docs/ja/product/070-system-acceptance-criteria/sac-integrity.md`: 完全性のシステム受入条件を新規に下書きした。`SAC-INT-01`〜`SAC-INT-08` の受入条件と合否判定を定め、対象と対象外、仮定、未決事項、残作業を記した。`based_on` は `nfr-integrity` と `prj-0001:prj-success-criteria-and-acceptance-criteria` である。

## 3. 申し送り

- 進め方と型の適用: `sac-rulebook` の章構成、`sac-template` の雛形、`sac-recipe` の手順に従い、`sac-sample` は形式だけを参考にした。外部調査と新しい閾値の追加はない。`_CONTEXT_` の指示はなかった。根拠は `nfr-integrity` と `prj-success-criteria-and-acceptance-criteria`。重複 ID の拒否と event の照合範囲は `cli:src/register/events.ts` と `cli:src/register/item.ts` の記述でも確認した。
- 提案した仮定 (`_ASSUMPTION_`): 全記録の検査は `prj-0001` の記録とプロダクト文書を対象にする。`QE` が確定する。
- 未決 (`_UNDECIDED_`): 完全性要件の基準値の承認 (`PO`)、本書の合格を初期公開の GO 条件にするか (`PO`)、`SAC-INT-08` を過去の内容と比べる検査で満たすか監査レビューで代えるか (`ARC` が案を出し `PO` が決める)。
- 次のアクション: `DEV` は文書の参照切れを全件数える手段を用意する (`SAC-INT-05`)。`QE` は `cbt-contracts` に `nfr-int-001`〜`nfr-int-008` の行とテストを足す。
- 範囲外の古い記述: `nfr-index` と `nfr-reliability` は `nfr-integrity` を未作成としている。`cbt-policy` も完全性の `nfr-*` を未作成としている。`nfr-integrity` の関連ドキュメント導線は `sac-integrity` を未作成としている。それぞれの文書の次の改訂で直す。
- 型の気づき: なし
- 適用外の検証: `npm run validate:history-links`（変更は product の成果物 1 件だけで、`pjr-*.md`、`plan.md`、`result.md` を変更していない）
- 適用外の検証: `npm run validate:catalog`（成果物の変更は `cli` の `docs/ja/product/` だけで、`docs/ja/projects/` に及ばない）

## 4. 進め方と型の適用

`draft` の進め方で、`sac-rulebook` の章構成、`sac-template` の雛形、`sac-recipe` の手順に従い、`sac-sample` は形式だけを参考にした。根拠は `nfr-integrity` と `prj-success-criteria-and-acceptance-criteria`（`AC-02` と `AC-04`）で、重複 ID の拒否と event の照合範囲は `cli:src/register/events.ts` と `cli:src/register/item.ts` の記述でも確認した。外部調査と新しい閾値の追加はなく、本文へ反映する `_CONTEXT_` の指示もなかった。仮定と未決事項は申し送りに示すとおりである。
