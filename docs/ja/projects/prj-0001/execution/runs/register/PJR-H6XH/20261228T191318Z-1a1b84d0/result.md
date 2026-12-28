---
specdojo:
  id: prj-0001:xer-pjr-h6xh-20261228t191318z-1a1b84d0
  type: exec-result
  task_id: PJR-H6XH
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-H6XH/20261228T191318Z-1a1b84d0/plan.md
  started_at: "2026-12-28T19:13:32.855Z"
  completed_at: "2026-12-28T19:31:45.782Z"
  agent: sol-executor
  block_reason: "executor validation failed or not run: catalog validate, cli の test:unit / test:integration / typecheck; rate limit fallback: sol-executor -> opus-executor at 2026-12-28T19:24:43.790Z"
---

# Edit Result

## 1. 実施内容

- 0.22.3 から 0.22.4 候補（508f3394）までの差分を確認し、結果を個票に記録した。公開を止める指摘は 2 件で、どちらも PJR-2R1E の修正漏れとして run の処理で再現した。次の版でよい指摘は 4 件、0.23.0 の前に取り込む指摘は 1 件。PJR-A0HR と PJR-2AE7 に公開を止める誤りは見つからなかった。

## 2. 変更ファイル

- なし

## 3. 申し送り

- 指摘 1（公開を止める）: 登録簿の同期が有効な schedule の run では、global-config・local-config で止めた後に spawnBlock（src/exec/run/mode-shared.ts）が別プロセスで exec block を起動する。Git を拒む状態が子に渡らず、子の git status・add・commit で agent の書いた filter が動いた。
- 指摘 2（公開を止める）: agentGitPointerChanged（src/exec/agent-git-state.ts）は .git の変化を見つけるとグローバルと共有の設定を比べずに戻る。同時に変えると git-dir だけで止まり、主の作業ツリーの Git は拒まれず、書かれたコマンドが動いた。
- 次の版でよい指摘 3〜6: XDG 側のグローバルの設定の見逃し、core.attributesFile の中身だけの変化、統合で競合した個票に知らない欄の変更が入らないこと、枝の名前と同じパスが宣言したリポジトリだけにあると範囲から落ちること。指摘 3 は指摘 1・2 と一緒に直すのが望ましい。
- 指摘 7: feature/next-0230 に 0.22.4 の知らない欄の許容が入っていない。0.23.0 の公開の前に取り込む。
- 未決: 指摘 1・2 を 0.22.4 で直すか、変更履歴の合わない文を直して公開するか。直すことを勧める。
- 次の行動: 直す場合は、同期を有効にした run と、.git と設定を同時に変えた場合のテストを足す。指摘 3〜7 を起票するかを決める。
- 片づけの残り: 試しの project/tmp/h6xh/ と、作られていれば /tmp/h6xh-vitest-cache は、削除が許可の設定で拒まれたため残っている。project/tmp/pjr-h6xh-review.mjs は自分が作ったものではなく、触っていない。
- 適用外の検証: `npm run validate:history-links`（Missing script で終了した。個票に Markdown リンクは書いていない。）
- 適用外の検証（runner の判定）: `npm run lint:md / npm run lint:fm`（変更に Markdown ファイル（`*.md`） がない）
- rate limit後に sol-executor から opus-executor へ切り替え、2026-12-28T19:24:43.790Z に再開

## 4. 進め方

差分と個票に記録された試しの結果を確認した。試し 7 件は最後まで動作し、指摘 1〜6 の挙動を出力で確認した。cli は変更していない。
