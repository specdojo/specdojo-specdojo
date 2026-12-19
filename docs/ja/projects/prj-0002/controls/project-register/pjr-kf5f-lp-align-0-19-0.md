---
specdojo:
  id: prj-0002:pjr-kf5f-lp-align-0-19-0
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: done
  priority: high
  owner: DEV
  registered_at: "2026-12-19T04:12:21Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-19T15:07:23Z"
  conclusion: "specdojo.org の始め方と機能の案内を 0.19.0 に合わせて公開した（PR #7）。両方の手順を 0.19.0 で流し、公開後の表示とリンクを確かめた"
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

- 対象は specdojo-lp の `src/components/sections/` の `GetStarted.astro`・`NextSteps.astro`・`RegisterTypes.astro`・`Roadmap.astro`・`ToolFit.astro`・`Hero.astro` と `CHANGELOG.md` に限る。`src/lib/links.ts` のリンク先は変えない。
- A（GetStarted）: 会話で進める手順では、対話式の `npx specdojo init` が provider とニックネームの 2 問だけを聞き、起動後の会話で `config init --project prj-0001 --name "LP サイト改善プロジェクト"` により project・登録簿・人の名簿を作る、と説明している。exec・Dev Container・Git hook の質問の説明は消え、必要になったときに足す（`config scaffold` など）案内になっている。コマンドだけで進める手順の初期設定は `npx specdojo init --yes --project prj-0001 --name "LP サイト改善プロジェクト" --provider claude --exec` で、起票と `exec run` より前に project と agent の実行設定ができる順になっている。コマンドと選択肢は 0.19.0 の `npx specdojo init --help`・`config init --help` と Quick Start ガイドに合っている。
- B（NextSteps）: Quick Start ガイドの紹介が「最初の todo を起票し、agent に 1 件流す」内容になり、question → decision → 仕様書 → change-request を 10 分で体験する、という説明が残っていない。
- C（RegisterTypes）: note の説明が「open のまま追記でき、使い終わったら結論を書いて閉じられる」趣旨になり、「終わらせず」などの断定が残っていない。
- D（Roadmap・ToolFit）: 型（kata）の参照・作成、grade による評定、`approach` による実行は今使えると書き、これから整えるもの（型の拡充など）と分けている。すべての型が揃ったとは書いていない。Roadmap の「準備中」の表示と ToolFit の「準備中」の行が、この区別に合わせて直っている。
- Hero: 会話・コマンドの手順の数が変わった場合、Hero のボタンの「n つの手順」が GetStarted の手順の数と一致している。
- `CHANGELOG.md` の `## Unreleased` に、0.19.0 に合わせた変更を 1 行以上書いている。
- 親の検証（specdojo-lp の format-check・lint-md・lint-ts・typecheck・build）が通る。
- 本文の各変更の根拠（0.19.0 の公開文書の章、または CLI の `--help`）を result に箇所ごとに書いている。

- （2 回目）会話の手順で、Do（AI に実行させる）より前に、オーケストレーターが AI の実行設定を足す場面がある。中身は `npx specdojo init --exec --provider claude --project prj-0001` で agent の名簿（`.specdojo/agent-members.yaml`）と `.specdojo/exec-defaults.yaml` を足し、既にある project と登録簿は残すこと。0.19.0 では、対話式 init と `config init` の後に名簿が無く、`--executor-by claude-executor` が「agent nickname not found」で止まることを orchestrator が使い捨てのリポジトリで確かめた。`config scaffold` には `--exec` が無いので使わない。場面は既存の会話（LP のリポジトリをつなぐ、または Do）に足すか、承認の聞き方（何をするか・中身・影響）にそろえた発言で書く。手順の数を変えた場合は Hero と GetStarted の「n つの手順」をそろえる。

## 4. 作業内容

| No  | 作業                                                  | 担当                  | 状態 | メモ                              |
| --- | ----------------------------------------------------- | --------------------- | ---- | --------------------------------- |
| 1   | A〜D と Hero を 0.19.0 に合わせて直す                 | DEV                   | done | Hero は手順数が変わらず変更なし   |
| 2   | 実物と公開文書で確かめ、LP の develop へ取り込む      | specdojo-orchestrator | done | LP develop 5f6d684                |
| 3   | LP の develop を push し、main への PR を利用者へ渡す | specdojo-orchestrator | done | push 済み、PR #7 を利用者が merge |
| 4   | 公開後の specdojo.org で内容とリンクを確かめる        | specdojo-orchestrator | done | 2026-12-20 に確認                 |

## 5. 対応結果

- 実施内容: sonnet-executor が A〜D を直した（1 回目）。親の検証の format-check で Roadmap.astro の書式だけが落ち、orchestrator が prettier で整えて `--resume` した。close 前の確かめで、会話の手順に AI の実行設定を足す場面が無いと分かり、完了条件を足して 2 回目を流した（Do の初めに `init --exec --provider claude --project prj-0001` のやり取りを追加）。LP の develop は 5f6d684、main への PR #7 は利用者が merge した（67e6c12）。
- 確かめたこと（0.19.0）:
  - LP の format-check・lint-md・lint-ts・typecheck・build がすべて通った。
  - 使い捨てのリポジトリで、コマンドだけの手順（`init --yes --project prj-0001 --name … --provider claude --exec` → `register add` → `build --only register` → `exec run --dry-run`）が動いた。`claude-executor` は `sonnet-executor` の別名として解決した。
  - 会話の手順を、端末を模して確かめた。対話式 `init` は provider とニックネームの 2 問で、`projects` は空、ニックネームは手元設定に入る。`config init --project prj-0001 --name …` で名簿と登録簿ができる。その直後は `--executor-by claude-executor` が名簿に無く止まり、`init --exec --provider claude --project prj-0001` を足すと登録簿を残したまま実行できる。
  - 手順の数（5 つと 4 つ）が Hero と GetStarted で揃っている。
  - 公開後の specdojo.org（2026-12-20）で、A〜D と実行設定の場面の文が表示され、docs.specdojo.org/ja/ への 7 つのリンクがすべて 200 を返した。
- 残り: なし。prj-0002 の作業ツリーでは手元設定の読み込みが止まる問題（prj-0001:PJR-01H2）を避けるため、`SPECDOJO_LOCAL_CONFIG=none` を付けて動かした。

## 6. 関連ドキュメント

- 依頼元: prj-0001:PJR-1Y83
- 前回の照合: prj-0002:PJR-C3PG
- [[specdojo:quick-start-guide|Quick Startガイド]]
- [[specdojo:register-operation-guide|登録簿運用ガイド]]
- [[specdojo:kata-guide|型の活用ガイド]]
