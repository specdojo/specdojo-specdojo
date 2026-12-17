---
specdojo:
  id: prj-0001:xer-t-doc-grade-1216-ddcd-20261217t031045z-26e5c9fd
  type: exec-result
  task_id: T-DOC-GRADE-1216-DDCD
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-DDCD/20261217T031045Z-26e5c9fd/plan.md
  started_at: "2026-12-17T03:10:57.492Z"
  completed_at: "2026-12-17T03:17:13.258Z"
  agent: opus-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/remote-host-development-guide.md
---

# Edit Result

## 1. 実施内容

- 常時稼働ホスト運用ガイドの採点の指摘を直した。major の F005・F008・F010・F011・F017 はすべて対応し、minor と note は F007 を除いて対応した。
- tmux の位置は配布スクリプトの実装（コンテナ内の tmux）に合わせ、構成図・コマンド・前提確認をそろえた。
- 初回接続を番号付きの手順にし、cron の登録・確認と、コンテナの再起動・再作成後の復旧手順を追加した。
- preset 表や親ディレクトリ名の制約などの再掲は、command-reference への参照に置き換えた。F005 で指摘された一部の記述は、参照元が本書を指しているため残した。
- 変更したのは 1 ファイルだけで、既存の見出し名・ID・status は変えていない。cron の手順は実コンテナでは実行していない。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/remote-host-development-guide.md`: tmux の配置を構成図・コマンド・前提確認でコンテナ内にそろえ、初回接続を番号付き手順にした。cron の登録・確認・復旧の手順を追加し、devcontainer の仕様の再掲を command-reference への参照に置き換えた。2.1 の下に H4、5 章の下に H3 を追加した。

## 3. 申し送り

- 実ホストでの確認は未実施。Docker を使えるホストで、`ssh &lt;host&gt;-tmux` による接続、crontab の登録、`docker start` 後の cron の復旧を確かめる必要がある。
- 判断が要る指摘（F007。F001 も関連）: 「生成した Dev Container をホストで実地確認する」は SpecDojo 本体の開発者だけの検証手順で、常時稼働ホストの運用とは読者も利用時点も異なる。選択肢は (a) 本体の開発者向け文書へ移して案内だけを残す、(b) 本書に残す。文書の分割は本タスクの範囲外のため (b) のままとし、F001 には対象読者への追記で対応した。
- F005 の指摘のうち、VS Code 拡張と整形設定、Emacs 設定の配置、本体スクリプトの対応 OS・ラッパー・`SPECDOJO_NODE_BIN` は残した。command-reference の `devcontainer` の章が、これらの参照先を本書の「Dev Container を生成する（任意）」としており、参照に置き換えると情報が失われるため。参照元が壊れないよう、すべて同じ節の中に置いた。
- 根拠の範囲: plan の `evidence_refs` は空だが、フェーズ指示の「実装・schema・ほかの正本に照らしてから直す」に従い、cli の `src/devcontainer/scaffold.ts`・`src/devcontainer/host-script.ts`・`src/doctor/doctor.ts`・`templates/devcontainer/`、command-reference、routine運用ガイド、exec運用ガイド、exec設定ガイド、登録簿運用ガイド、project の `.devcontainer/` を読み取り専用で参照した。
- cron の例の環境変数（`PATH`・`GIT_CONFIG_GLOBAL`・`CLAUDE_CONFIG_DIR`）は、scaffold の `containerEnv` と、このリポジトリの `.devcontainer/specdojo-routine.cron` を根拠にした。`.devcontainer/specdojo-routine.crontab` と `logs/specdojo-routine.log` は、利用者が手で作るファイルの例として新しく決めた名前である。
- 実装の改善候補: scaffold の cron は `postAttachCommand` だけで起動するため、`docker start` で起こしたコンテナでは止まったままになる。本書には手で起動する手順を書いた。自動で起動させるかは別の項目で判断が要る。
- ほかの文書の不一致（未変更）: quick-start-guide は本書を「常時稼働ホストでの開発ガイド」と表示しており、H1 の「常時稼働ホスト運用ガイド」と合わない。routine運用ガイドの「devcontainerでのcron設定」の cron の例は `dist/specdojo.js` を起動するが、実際の `.devcontainer/specdojo-routine.cron` は `node_modules/.bin/specdojo` を起動し、環境変数も設定している。quick-start-guide はホストの tmux も使う場合に `doctor --devcontainer --tmux` を案内している。本書はコンテナ内の tmux だけを使う前提のため `doctor --devcontainer` とした。
- 未使用の作業用ファイル `tmp/edit-guide.py` が project の worktree に残っている。削除コマンドが承認待ちになり消せなかった。`tmp/` 配下のため commit の対象外。
- 人の確認が必要: `connect to a generated Dev Container via the host script and register the crontab on a real host`（Docker を使えるホストで、`ssh &lt;host&gt;-tmux` による接続、crontab の登録、`docker start` 後の cron の復旧を確かめる）

## 4. 進め方と型の適用

plan 上の rulebook・recipe・sample はいずれも `_MISSING_` で、既存の対象成果物を基準に、指摘のある箇所を磨き込んだ。記述の裏付けには、cli の実装と template、command-reference と各運用ガイド、project の `.devcontainer/` を読み取り専用で参照した。`evidence_refs` は未指定で、参照範囲の根拠は plan のフェーズ指示（実装・schema・ほかの正本に照らして直す）である。 未解消の指摘は F007（本体開発者向けの実地確認の節が、本書の読者・利用時点と異なる）である。文書の分割は本タスクの範囲外のため節は本書に残し、関連する F001 には対象読者への追記で対応した。次のアクションは、本体開発者向け文書へ移して案内だけを残すか、本書に残すかの判断である。 F005 のうち、VS Code 拡張と整形設定、Emacs 設定の配置、本体スクリプトの対応 OS・ラッパー・`SPECDOJO_NODE_BIN` は残した。command-reference の `devcontainer` の章がこれらの参照先を本書としており、参照に置き換えると情報が失われるためである。 検査は、cli の `lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`test:docs`、`validate:schema` が親の実行で成功した。
