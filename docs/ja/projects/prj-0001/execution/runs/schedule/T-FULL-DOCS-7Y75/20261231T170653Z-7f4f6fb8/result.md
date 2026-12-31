---
specdojo:
  id: prj-0001:xer-t-full-docs-7y75-20261231t170653z-7f4f6fb8
  type: exec-result
  task_id: T-FULL-DOCS-7Y75
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-7Y75/20261231T170653Z-7f4f6fb8/plan.md
  started_at: "2026-12-31T17:07:06.405Z"
  completed_at: "2026-12-31T17:19:57.711Z"
  agent: sonnet-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/090-operations/opd-monitoring.md
---

# Edit Result

## 1. 実施内容

- `cli:docs/ja/product/090-operations/opd-monitoring.md` を下書きとして新規作成した（`status: draft`）。定期処理の失敗検知、agent の利用制限、登録簿の項目の期限の監視を対象にしている。
- 通知先、記録を確かめる頻度などの一部は提案として示した。当番・時間帯、初動の期限、通知手段などは PO の判断待ちで残した。
- runner の検査のうち適用されたもの（`lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`validate:schema`）はすべて passed だった。executor の `prettier --check` も passed だった。

## 2. 変更ファイル

- `cli:docs/ja/product/090-operations/opd-monitoring.md`: 運用方針・設計（監視）の下書きを新規作成した（`status: draft`、`rulebook: specdojo:opd-rulebook`）。`opd-index` の監視・アラート方針を、定期処理の失敗、agent の利用制限、登録簿の項目の期限の監視について具体化する分冊とした。公開・配布の利用可能性とバックアップの監視は、対象と閾値が未決のため具体化していない。

## 3. 申し送り

- PO の判断待ち: 監視の記録を確かめる当番・時間帯と初動の期限、メール・チャットなどへの通知の要否。
- PO の判断待ち: dashboard の推奨一覧に出ない項目（in-progress・waiting・review、先行待ち、対象外の種類、上位 10 件より後）の期限超過の扱い。仕組みで補うなら todo の起票を検討する。
- opd-index の監視の章は公開・配布とバックアップの監視の詳細を opd-monitoring に委ねているが、対象と閾値が未決のため今回は具体化していない。dct-operations.yaml のコメントはバックアップ・復元を対象外としており、opd-index のバックアップ方針との整合を確かめる必要がある。
- routine-operation-guide の prj-0001 の表は rtn-dashboard-refresh を毎時 0 分としているが、project の定義は毎日 7:00（Asia/Tokyo）。ガイドか定義のどちらを直すか確認する（本タスクでは未変更）。
- rtn-exec-watch-scan.yaml と rtn-nightly-integration-tests.yaml には全 routine を止めるというコメントが残るが、enabled は true。コメントの更新要否を確認する（本タスクでは未変更）。
- opd-index の関連ドキュメント導線は opd-monitoring を未作成としている。取り込み後に状態を更新する。
- 型の気づき: なし

## 4. 進め方と型の適用

参照した型は `opd-rulebook` と `opd-access-control-sample` で、厚さと構成の参考に `opd-monitoring-sample` も読んだ。recipe は未整備で、template は rulebook で不要とされている。事実の出どころは、`opd-index`、project の routines と `job-nightly-integration-tests`、`.devcontainer/specdojo-routine.cron`、`exec-defaults.yaml`、`routine-operation-guide`、`exec-watch-guide`、`exec-config-guide`、cli の dashboard と limit の実装である。提案として示した値は、通知先を `OPS` とすること、記録を作業日の始めに確かめること、一覧に出ない項目の期限を週 1 回確かめることである。選定理由は、`opd-index` で通知先と当番が未決であり、`OPS` が運用を担うとされていることである。反映対象の `_CONTEXT_` 指示はなかった。未決事項は申し送りに記載した。
