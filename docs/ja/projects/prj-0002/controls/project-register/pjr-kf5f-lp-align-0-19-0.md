---
specdojo:
  id: prj-0002:pjr-kf5f-lp-align-0-19-0
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: open
  priority: high
  owner: DEV
  registered_at: "2026-12-19T04:12:21Z"
  due_on: "2026-12-24"
  derived_from:
    - prj-0001:PJR-1Y83
---

# PJR-KF5F 0.19.0 に合わせて LP の導入手順と機能案内を更新する

## 1. 概要

prj-0001 の PJR-1Y83 の照合で見つけた 4 点（GetStarted の init の手順、NextSteps の Quick Start の紹介、RegisterTypes の note、Roadmap・ToolFit の型と品質評価の準備中の表現）を 0.19.0 に合わせて直し、公開する。

## 2. 入力

- 入力 A（`GetStarted.astro` の `initStep`、会話とコマンド両方の後続手順）: 対話式 `npx specdojo init` は provider とニックネームの 2 問だけ。オーケストレーター本文・skill・起動 script と空の `projects` を作り、ニックネームは Git 管理外の手元設定へ保存する。起動後の会話で `config init --project prj-0001 --name "LP サイト改善プロジェクト"` により project・登録簿・人の名簿を作り、exec・Dev Container・Git hook は必要時に追加する。旧説明の「exec に はい」「Dev Container の質問」「Git hook の質問」はこの対話式 init の案内から外す。コマンドだけで進める例は `npx specdojo init --yes --project prj-0001 --name "LP サイト改善プロジェクト" --provider claude --exec` にして project と agent の実行設定を先に作る。根拠: `cli:src/init/init.ts` の `collectInitAnswers` / `runInit`、[[specdojo:quick-start-guide|Quick Startガイド]] §1.1、[[prj-0001:pjr-evnr-onboarding-stages-decision|段階的オンボーディングの決定]]。起票・exec の前に必要な設定ができている順序に直す。
- 入力 B（`NextSteps.astro` の `nextLinks` と節の導入文）: 現行 Quick Start の最初の 10 分は「最初の todo を起票し、agent に 1 件流す」。question → decision → 仕様書 → change-request を 10 分で体験するガイドという紹介は置き換える。根拠: [[specdojo:quick-start-guide|Quick Startガイド]] §1.2、§3 の todo・issue・decision の例。
- 入力 C（`RegisterTypes.astro` の note の本文）: 「観測や分析を open のまま追記でき、使い終わったら結論を記して閉じられる」とする。`register close --conclusion <text>` で `done` にでき、`reopen` も可能。根拠: [[specdojo:register-operation-guide|登録簿運用ガイド]] §2.1。「終わらせず」と断定しない。
- 入力 D（`Roadmap.astro` の「作り方も、磨いていく」と `ToolFit.astro` の型と品質評価の行）: 既存の型・評定・流全体を未提供と読める「準備中」を直す。現在提供する kata の参照・作成、grade、`approach` による実行と、今後の型の整備を分けて表現する。すべての型が完成しているとは案内しない。根拠: [[specdojo:specdojo-overview-guide|全体概要ガイド]] §1.5・成果物から実行管理への展開、[[specdojo:kata-guide|型の活用ガイド]]、[[specdojo:ryu-guide|流（進め方）ガイド]]、CLI の `register add --approach`。
- 完了条件案: A〜D を反映し、会話・コマンドどちらの手順でも起票と exec に必要な設定が先に作られることを確認する。手順数を変える場合は Hero の CTA も揃える。LP の既定の検査を通し、0.19.0 の公開文書と再照合して公開する。
- 照合の基準: 公開済み LP 4b2543c（develop ac5aab4 と sections・links.ts の差分なし）と 0.19.0 向け cli develop 0bb4722。LP の 6 件の文書リンクは公開前の /next/ で 200 を確かめた（2026-12-19、prj-0001 のオーケストレーター）。公開後の ja/ の 200 はリリースの手順で確かめる。
- 期限: 0.19.0 のリリース（2026-12-24 予定）に合わせて公開する。担当は prj-0002 で決める。
- 仕分け（2026-12-19、specdojo-orchestrator）: 理由: 着手する。公開文書が 0.19.0 になり LP と食い違っているため、0.19.0 への更新の後に exec で流す（indie の承認、2026-12-19）

## 3. 完了条件

- _TODO_: 完了と判断できる具体的な条件を記載する。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
