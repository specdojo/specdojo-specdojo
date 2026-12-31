---
specdojo:
  id: prj-0001:xer-t-full-docs-opr-index-020-20261231t170936z-421465f1
  type: exec-result
  task_id: T-FULL-DOCS-opr-index-020
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-opr-index-020/20261231T170936Z-421465f1/plan.md
  started_at: "2026-12-31T17:09:49.755Z"
  completed_at: "2026-12-31T17:20:30.598Z"
  agent: sonnet-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/090-operations/opr-index.md
---

# Edit Result

## 1. 実施内容

- 運用手順 `cli:docs/ja/product/090-operations/opr-index.md` を、template の 12 章構成で新規に下書きした（`status: draft`、`based_on` は `opd-index`）。
- 決まっていない事項は `_UNDECIDED_`（判断者は `PO`）、提案は `_ASSUMPTION_` で示した。
- executor は対象ファイルを Prettier で整形した。親の runner の検査では、適用された `lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`validate:schema` が通った。
- 内容の確認は文書の読み合わせだけで、手順の実行や模擬はしていない。

## 2. 変更ファイル

- `cli:docs/ja/product/090-operations/opr-index.md`: 運用手順の下書きを新規に作成した。公開、配布、変更、定期処理、障害と問い合わせへの対応について、`OPS` がいつ始め、何を実行し、何を残すかの入口とし、証跡・優先度・承認の共通規約を置いた。判断基準と目標値は `opd-index` に従い、公開可否は `PO` が判断して agent には委ねない形にした。

## 3. 申し送り

- 進め方と型の適用: `opr-index-rulebook`、template、sample の構成に従った（recipe は無し）。人が記入した `_CONTEXT_` は無く、外部調査はしていない。
- `PO` の確認が要る提案（`_ASSUMPTION_`）: P1/P2 の区分と連絡先、月次点検の項目と実施日、routine の再実行の上限（同じ失敗が 2 回）、アカウント付与・剥奪の流れ。
- `PO` が決める未決事項（本文の「概要（index）」の表）: 当番と点検の時刻、月次の周期、優先度と初動の期限、RTO・RPO と復元演習の頻度、公開済みの版の取り下げと設定変更の承認者、権限の承認と棚卸し、問い合わせの応答目標、手元の記録の保管期間。
- 既存文書との不整合（本タスクの対象外のため未変更）: `opd-index` は `opr-index` を未作成とし、問い合わせ窓口を `_UNDECIDED_` としているが、`CONTRIBUTING.md` は GitHub Issues と非公開の脆弱性報告を定めている。次に `opd-index` を直すときに反映するか `PO` が確認する。
- `opr-agent-cli-update` と `opr-docs-site-publishing` は `opr-index` を未作成とし、暫定の共通規約を持つ。本書への参照に置き換える手直しを起票する。特に前者の暫定の優先度の表と、本書の提案の区分をそろえる。
- 成果物カタログ `dct-operations` に `opr-docs-site-publishing` が無い。追加するかを確認する。
- 手順は未実行・未模擬。確定の前に、バックアップ確認の `git log --branches --not --remotes` と復元演習を実際に流して確かめる。
- 型の気づき: なし
- 適用外の検証: `npm run validate:history-links`（履歴蓄積ファイル（`pjr-*.md`、`plan.md`、`result.md`）を変更していない）
- 適用外の検証: `npm run validate:catalog`（変更は `cli` リポジトリの成果物だけで、`docs/ja/projects/` に変更が無い）

## 4. 進め方と型の適用

`opr-index-rulebook`、template、sample の構成に従って下書きした（recipe は無し）。事実は routine 定義、workflow、ガイド、`CONTRIBUTING.md`、`SECURITY.md`、運用メモ、リリースの skill、既存の分冊から取った。人が記入した `_CONTEXT_` は無く、そのため反映して消した指示も無い。外部調査はしていない。根拠で決められない事項は `_UNDECIDED_` とし、提案は `_ASSUMPTION_` として、確定した事実と区別した。提案と未決事項の一覧は申し送りに記載している。型の気づき: なし。
