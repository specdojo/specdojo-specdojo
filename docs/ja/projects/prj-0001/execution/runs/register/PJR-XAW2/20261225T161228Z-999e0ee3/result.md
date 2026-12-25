---
specdojo:
  id: prj-0001:xer-pjr-xaw2-20261225t161228z-999e0ee3
  type: exec-result
  task_id: PJR-XAW2
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-XAW2/20261225T161228Z-999e0ee3/plan.md
  started_at: "2026-12-25T16:15:12.994Z"
  completed_at: "2026-12-25T16:29:35.836Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- 登録簿・定期実行・実行の列・引き継ぎについて、文書と実装・--help の食い違い 15 件（実際に確かめたもの 5 件、読んで推測したもの 10 件、うち重いもの 2 件）を個票 PJR-XAW2 の対応結果に表でまとめた。コード・文書・設定は変えていない。変更ファイルは個票 1 件。

## 2. 変更ファイル

- なし

## 3. 申し送り

- 重いもの 2 件（I1: sync が有効で lease を使う routine は busy で skip した回にも完了の印を push し、次の `routine run --due` が流し直さない。I2: routine の lock は 1 時間で古いとみなされ更新されないため、長い実行の間に並行に動き、状態の書き戻しで同じ回がもう一度流れうる）は読んで推測したもので、再現は未実施。手順と期待する結果は個票の「重いものの再現の手順」にある。オーケストレーターが確かめる。
- 完了条件は「書くのは本書の対応結果だけ」と定めるが、plan の指示に従い個票の「作業内容」の表の状態とメモも実績に合わせた。No 2（直して、テストと文書をそろえる）は完了条件が直しを禁じるため `open` のまま理由をメモに書いた。
- 読んでいない実装がある: `register update` の本体（`update-command.ts`）、別のリポジトリへの委譲（`external-project.ts`）、`branch-push.ts`・`branch-refresh.ts`・取り込みと守り、`register changes` の読み取り、`renumber.ts`、`history.ts`、`exec run --register` の個票の転送、`orchestrator night` と `inbox-triage`。英語の文書（`docs/en`）と外部仕様（`docs/ja/product` の BPS・CDFD）も照らしていない。続きの監査が要るかはオーケストレーターが判断する。
- 開いている項目との重なりは、全個票の題と PJR-NGHM から派生した 5 件（PJR-29J1・PJR-N6Q2・PJR-19Y8・PJR-E5GJ・PJR-PZVF）の本文だけを語で探した。題に語を含まない個票の本文と登録簿の一覧は読んでいないため、見落としはありうる。
- I9（runner だけが落ちて段の子プロセスが生きているときの `exec queue run` の再起動）は、2 つ目の process が busy で止まるか並行に流れるかを確かめていない。
- 作業用の `tmp/audit/help.sh` が作業ツリーに残っている（削除のコマンドに承認が要り、実行できなかった）。`tmp/` 配下のため commit には入らない。
- 直しは指摘ごとに別の項目で扱う想定である。起票はしていない。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に `validate:history-links` の script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-XAW2` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch         | exec branch              | state     | PR             | commit snapshot             | recorded at              |
| ------------------- | ---------- | -------------------------- | ------------------------ | --------- | -------------- | --------------------------- | ------------------------ |
| `prj-0001:PJR-XAW2` | `cli`      | `feature/night-1226-audit` | `exec/prj-0001-PJR-XAW2` | unchanged | not applicable | not applicable (no changes) | 2026-12-25T16:30:15.809Z |
| `prj-0001:PJR-XAW2` | `vscode`   | `develop`                  | `exec/prj-0001-PJR-XAW2` | unchanged | not applicable | not applicable (no changes) | 2026-12-25T16:30:15.809Z |

<!-- markdownlint-enable MD013 -->
