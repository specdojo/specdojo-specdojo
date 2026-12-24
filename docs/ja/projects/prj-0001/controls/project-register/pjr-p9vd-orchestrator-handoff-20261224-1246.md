---
specdojo:
  id: prj-0001:pjr-p9vd-orchestrator-handoff-20261224-1246
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: handoff
  item_status: done
  priority: medium
  owner: PO
  registered_at: "2026-12-24T12:46:15Z"
  due_on: null
  completed_at: "2026-12-24T12:57:57Z"
  conclusion: 0.20.0 の本文で起動したセッションのオーケストレーターが受け取った。PJR-TZA8 の採点を regrade-1224d-01 の残りから続ける
---

# PJR-P9VD オーケストレーターの引き継ぎ（2026-12-24 12:46 UTC）

## 1. 引き継ぎ元と先

Claude Code のセッション（Opus 5.6、2026-12-22 から継続）から、0.20.0 の本文で起動し直すオーケストレーターへ引き継ぐ。0.20.0 は 2026-12-24 に npm へ公開し、このリポジトリの依存と配布の写しも 0.20.0 にした（PJR-RZN9・PJR-5T5A）。

## 2. 有効な承認の範囲

- PJR-TZA8（変わった文書と要修正の文書の採点し直しと手直し）の実行。期限は 2027-01-05。見つかった不具合の修正は、内容を indie に見せてから進める。
- 含まないもの: push、公開、保護された設定・skill の変更、decision の代行、prj-0002 の作業。都度 indie の承認を得る。

## 3. 進行中

- 流している列（`exec queue`）:
  - それより前に止まった列: 2 件（`exec queue status` で見る）
- review の項目:
  - [[prj-0001:pjr-6xyd-oss-outreach-plan|PJR-6XYD]] v0.10.0 の後の普及の計画を作る
  - [[prj-0001:pjr-ap49-kill-stale-vscode-terminal-safety|PJR-AP49]] kill-stale-vscode.sh がターミナルで流している実行を止めうる
  - [[prj-0001:pjr-h7kr-orchestrator-skill-guide|PJR-H7KR]] オーケストレーターの skill の活用ガイドを技に作る
  - [[prj-0001:pjr-r2se-kinuya-accounting-run1|PJR-R2SE]] きぬやの会計システムの通しの文書を型だけで作る（1 周目）
  - [[prj-0001:pjr-v681-bes-task-ready-selected-refine-grade|PJR-V681]] 代表の bes-task-ready-selected を、grade の指摘で磨き込む
  - [[prj-0001:pjr-y2x4-sysd-critical-flows-conformance|PJR-Y2X4]] 重要フローの実装・運用への適合を確かめる（sysd-critical-flows の CF-U02〜04）
  - [[prj-0001:pjr-z195-cmdref-exec-structure|PJR-Z195]] コマンドリファレンス: exec の章立てを目的とサブコマンドの小見出しで整える

## 4. 判断待ち

- 開いている question:
  - [[prj-0001:pjr-mxqb-gui-wireframe-design-rules|PJR-MXQB]] GUI のワイヤーフレームとデザインのルールをどの型で定めるか
  - [[prj-0001:pjr-pst5-docs-site-auth-and-delivery|PJR-PST5]] 文書サイトの閲覧の認証と配信（構築環境・配信先・公開範囲）をどうするか

## 5. 注意点

### 採点の続け方（PJR-TZA8）

- 276 件を 60 件ずつ 5 回に分けて流している。1 回目（`regrade-1224d-00`）は 60 件が終わり、合格 40 件、要修正 20 件だった。2 回目（`regrade-1224d-01`）の途中で引き継ぐ。
- 前のセッションの採点が止まっていることを確かめてから、`bash tmp/orchestrator/batch1253/regrade.sh` を background で流す。同じ run-id で再開するので、採点済みの分はやり直さない。対象の一覧は `tmp/orchestrator/batch1253/part-00`〜`part-04`。
- `specdojo-philosophy` は、一覧を作った後に PJR-6K3C で変えたため、対象から外してある。最後に足して採点する。
- 採点の後は、要修正の指摘を本文と照らし、当たっているものだけを直す。事実を新しく決める必要があるものと、確定済みの文書の意味を変えるものは indie に聞く。
- 採点の取り込みの間は `.git/index.lock` が取られ、merge が止まることがある。少し待って流し直す。

### push と環境

- 未 push の commit は、`specdojo-specdojo` の `project/prj-0001/develop` が約 1,200 件、cli の `develop` が 8 件（PJR-6K3C・PJR-SXJS）。
- 公開スクリプトは `--phase merge` と `--phase publish` に区切れる。`main` の検査を待ってタグを打つ本番は、次のリリースで初めて流す。
- 公開前の検査は、隣のリポジトリも自分の設定も無い複製で流す。手順は skill `prj-0001-release` にある。

### indie が決めたこと（2026-12-24）

- macOS での導入の確認は、割り当て待ちで取り消されることがあるが、しばらく様子を見て変えない。
- 理解の負債の英語は `comprehension debt` のままとする。

### 公開の後に回した判断（indie に一覧で聞く）

- PJR-FJVR No 9 は案 B（docs-lint の警告）、No 18 は案 C（`docs/en` の project を `base_path` から引く）、No 20 は案 B（生成物の置き場を除く設定）を勧める。
- PJR-93PN: `exec claim` などの `--lock-timeout-ms` の既定 10 秒を延ばすか。
- PJR-56WX F19: 設定と `package.json` が別の場所にある構成は、案 A（対応せず警告）を勧める。
- PJR-JQYA: No 10（stage の控えの置き場）と No 11 の残り（端末の無い実行の認証と時間の上限）は、どちらも案 1 を勧める。
- 文書の決めごと: PJR-QFJM の 5 件、PJR-K0E2 の 9 件、PJR-HK1P の J-01〜J-05。HK1P で直した確定済みの `prj-scope`・`prj-charter` などの差分も見てもらう。
- PJR-PXTA: 業務の問い 8 件、一式を `develop` に入れるか（入れないことを勧める）、改善案 K-01〜K-09（K-01・K-04・K-02 を先に）。2 回目の試行の食い違いは、通読で残った 1 件と採点で見つかった 6 件の合わせて 7 件。
- PJR-GPHK: Windows の PC で agent まで動かして確かめられるか。

### 起票していない候補

- CBT の `src/test-docs/cbt/run-report.ts` が、読めない `failure` の要素を合格と読む（コードを読んだだけで未確認）。
- 言語の指定の無い `localeCompare` が dashboard・catalog・exec・build に残る。
- 読めないカタログを黙って飛ばす所が残る（plan の生成、register の approach、`catalog plan`、ID の検査）。
- 同じ観点の指摘の一部だけが外れたとき、判定が良くなりうる（PJR-V6AS の残り）。
- `exec-backup/` のブランチを一覧・掃除するコマンドが無い。
- 登録簿の書く側と `src/routine/sync.ts` が `FETCH_HEAD` を読む。
- `exec plan` だけを流すと、次の `exec validate` が記録の欠落を警告する。
- worktree で `doctor` を流すと、フォルダの名前の違いで `devcontainer.json` が変わったと示すことがある（原因は推定）。
- 英語版を作った実績を note にまとめる（indie の返事は未確認）。

### 片付け

- 使い終えた worktree: `prj-bump-0200`・`cli-release-0200`・`prj-bump-0192`・`prj-release-skill`・`cli-release-0192`・`cli-ks-test`。`cli-verify-1229` は lefthook の実体が使われているので、入れ直すまで消さない。

## 6. 関連ドキュメント

- [[prj-0001:pjr-tza8-regrade-changed-deliverables]]: 採点と手直しの対象・完了条件
- [[prj-0001:pjr-rzn9-release-0-20-0]]: 0.20.0 の公開の記録
