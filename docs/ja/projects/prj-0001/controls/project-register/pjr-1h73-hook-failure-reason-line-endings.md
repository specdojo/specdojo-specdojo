---
specdojo:
  id: prj-0001:pjr-1h73-hook-failure-reason-line-endings
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-27T08:46:43Z"
  due_on: "2026-12-27"
  completed_at: "2026-12-27T09:04:22Z"
  conclusion: hook の失敗の理由に、Git の改行の警告を選ばないようにした
  commit_type: fix
  commit_scope: exec
---

# PJR-1H73 hook が commit を拒んだ理由が、Windows の改行の警告に隠れるのを直す

## 1. 概要

hook が commit を拒んだときに表示する理由（`cli:src/shared/git.ts` の `summarizeGitHookFailure`）が、Git の改行の警告を最初のエラーとして選ぶ。Windows の既定（`core.autocrlf=true`）では「LF will be replaced by CRLF」だけが出て、hook が拒んだ理由が隠れる。0.22.0 の候補を送った後の GitHub の Windows の検査で、PJR-SQKP のテスト 1 件が落ちて分かった。

- 落ちたテスト: `cli:tests/src/exec/commit-subject-fallback.test.ts` の `stops when the hook rejects the item title as well`
- 受け取った文: `app: commit failed: warning: in the working copy of 'src/code.ts', LF will be replaced by CRLF the next time Git touches it`

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

## 3. 完了条件

- 改行の警告（`LF will be replaced by CRLF` と `CRLF will be replaced by LF`。今の Git の文と、`warning: LF will be replaced by CRLF in <path>.` の古い形）と、同時に出る説明の行（`The file will have its original line endings in your working directory` など）が、理由に選ばれない。ほかの `warning:` の行の扱いは変えない。
- 出力が改行の警告だけのときは、空にせず、その警告を理由に使う。
- 落ちたテストは変えない。Linux でも同じ状況を再現するテスト（一時のリポジトリで `core.autocrlf` を `true` にする）と、`summarizeGitHookFailure` の単体テストを足す。
- 足したテストが、直す前の `summarizeGitHookFailure` で落ち、直した後に通ることを確かめる。流せないときは、その旨を対応結果に書く。
- 保護された設定・文書・`CHANGELOG.md` は変えない。対応結果に「CHANGELOG に書く事項」の小節を作り、文案を書く。
- 変えた範囲のテストと型検査を流す。全件のテストと lint は親の検証で確かめる。

## 4. 作業内容

| No  | 作業                             | 担当 | 状態 | メモ                                                                         |
| --- | -------------------------------- | ---- | ---- | ---------------------------------------------------------------------------- |
| 1   | 理由の選び方を直し、テストを足す | DEV  | done | `cli:src/shared/git.ts` を直し、テストを 10 件足した                         |
| 2   | 検証し、対応結果にまとめる       | DEV  | done | 変えた範囲のテストと型検査が通った。全件のテストと lint は親の検証で確かめる |

## 5. 対応結果

### 5.1. 実施内容

- `cli:src/shared/git.ts` の `summarizeGitHookFailure` が、Git の改行の警告（今の文と古い形の両方向）と、古い Git が続けて出す説明の行を除いてから理由を選ぶようにした。ほかの `warning:` の行の扱いは変えていない。
- 改行の警告のほかに理由になる行が無いとき（`exit status 1` や step の見出しだけのときを含む）は、今までどおり警告を理由に使う。
- `cli:tests/src/exec/commit-subject-fallback.test.ts` に、一時のリポジトリで `core.autocrlf` を `true` にして同じ状況を再現するテストを 1 件足した。落ちたテストは変えていない。
- `cli:tests/src/exec/worktree.test.ts` に、`summarizeGitHookFailure` の単体テストを 9 件足した。

### 5.2. 確かめたこと

- 直す前の `summarizeGitHookFailure` では、足したテストのうち、警告を理由に選ばないことを確かめる 5 件（再現のテスト 1 件と単体テスト 4 件）が落ちた。再現のテストが受け取った文は、概要にある Windows の文と同じだった。残りの 5 件は、警告だけのときとほかの `warning:` の行の扱いが変わらないことを確かめるもので、直す前から通る。
- 直した後は、2 つのファイルの 63 件がすべて通った（Linux）。型検査（`npx tsc -b --noEmit`）も通った。
- Windows での確かめは流していない。変更を送った後の GitHub の Windows の検査で確かめる。

### 5.3. CHANGELOG に書く事項

- 区分: Fixed
- 文案: hook が commit を拒んだときに表示する理由に、Git の改行の警告（`LF will be replaced by CRLF` など）が出て、本当の理由が隠れることがあったのを直しました。Windows の既定の設定（`core.autocrlf=true`）で起きていました（PJR-1H73）。

## 6. 関連ドキュメント

- [[prj-0001:pjr-sqkp-audit-fixes-linear-integration|PJR-SQKP]]（落ちたテストを足した項目）
