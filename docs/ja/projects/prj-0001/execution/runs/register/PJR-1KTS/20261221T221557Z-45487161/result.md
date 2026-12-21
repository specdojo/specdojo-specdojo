---
specdojo:
  id: prj-0001:xer-pjr-1kts-20261221t221557z-45487161
  type: exec-result
  task_id: PJR-1KTS
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-1KTS/20261221T221557Z-45487161/plan.md
  started_at: "2026-12-21T22:16:19.420Z"
  completed_at: "2026-12-21T22:33:30.483Z"
  agent: opus-executor
  block_reason: "parent validation failed: cli:lint-ts"
---

# Edit Result

## 1. 実施内容

- `cli:tests/src/orchestrator/attach.test.ts` の後片付けを、起動した子と孫のプロセスがすべて終わってから一時フォルダを消す形に直した。製品のコードは変えていない。
- executor の検証では、Linux で対象の 8 件が初回を含めて 20 回続けて通った。Windows では確認していない。
- 親の検証の `npm run lint:ts`（cli）は失敗した。`tests/src/orchestrator/attach.test.ts` の 68 行 48 列で、`@typescript-eslint/consistent-type-imports` のエラー（`import()` 型注釈は禁止）が 1 件出ている。ほかに警告が 52 件ある。
- 親の検証の `typecheck`、`test:unit`（変更に関連する 1 ファイル 97 件）、`test:integration`（全件）、`validate:schema` は通った。

## 2. 変更ファイル

- `cli:tests/src/orchestrator/attach.test.ts`: 一時フォルダを消す前に、起動した子と孫のプロセスがすべて終わるのを待つようにした。子の exit と、孫も引き継ぐ標準エラー出力のパイプの終わりの両方を待つ。待つ上限は 15 秒で、超えた場合は残ったプロセスを示して失敗する。

## 3. 申し送り

- `npm run lint:ts` の失敗が未解消。`cli:tests/src/orchestrator/attach.test.ts` の 68 行 48 列の `import()` 型注釈を、lint の規則に合う型の import に直し、再検証する必要がある。
- Windows で揺れが消える見込みの理由: Windows では、プロセスが作業フォルダにしているフォルダを消せない。実際の register の確認を動かすテストでは、子と、子の tsx が起動する esbuild(孫)が一時フォルダを作業フォルダにする。直した後は、子の exit と、孫も引き継ぐ標準エラー出力のパイプの終わりの両方を待ってから消す。
- 未確認の前提: CI の EBUSY がこの子か孫によるものかは、Windows で再現できないため確かめていない。再試行 20 回でも足りなかった理由も特定できていない。取り込んだ後の Onboarding の windows-git-bash で、同じ失敗が出ないことを確かめる。再発した場合、残ったプロセスを示す失敗なら子か孫、`rm` の EBUSY なら別の原因を調べる。
- 製品の `createWatchProcess` の `close()` は終わりを待つ形を持たないが、待つのはテストの都合だけのため製品のコードは変えなかった。テストだけの直しのため `CHANGELOG.md` に書く事項は無い。
- 作業用の `tmp/probe.mjs` と `tmp/edit.py` が project の worktree に残っている。executor の権限では削除に承認が要り、消せなかった。`git status` には出ない。worktree を片付けるときに消す。
- 適用外の検証: `npm run validate:history-links`（project の package.json に validate:history-links の script が無い）

## 4. 進め方

最初の実装は close イベントが届かず 8 件が失敗したため、待つ条件を直した。直した後は、子の exit と標準エラー出力のパイプの終わりの両方を待ってから一時フォルダを消す。
