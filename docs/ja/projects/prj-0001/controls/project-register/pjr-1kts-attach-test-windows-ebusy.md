---
specdojo:
  id: prj-0001:pjr-1kts-attach-test-windows-ebusy
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: DEV
  registered_at: "2026-12-19T14:12:09Z"
  due_on: "2026-12-26"
  completed_at: "2026-12-21T22:53:36Z"
  conclusion: attach のテストの後片付けで、監視の子と孫のプロセスが終わるのを待ってから一時フォルダを消すようにした。
  derived_from:
    - PJR-556R
---

# PJR-1KTS Windows で attach のテストの片付けが EBUSY で揺れて失敗するのを直す

## 1. 概要

tests/src/orchestrator/attach.test.ts の「runOrchestratorAttach with the watch in another process」の afterEach の rmSync が、Windows の CI で一時フォルダを消せず EBUSY で失敗することがある。子のプロセスの終わりを待つなどで揺れをなくす。

## 2. 入力

- 2026-12-19 の PR #6 の Onboarding の windows-git-bash で失敗し、job のやり直しで通った。maxRetries 20・retryDelay 100 でも足りなかった。12/18 の Onboarding の失敗も同じ揺れの可能性がある。

## 3. 完了条件

- `cli:tests/src/orchestrator/attach.test.ts` の「runOrchestratorAttach with the watch in another process」で、後片付けの前に、テストが起動した子のプロセスがすべて終わったことを待つ。`rmSync` の再試行の回数や待ち時間を増やすだけの直し方はしない。
- 子のプロセスを止める処理（`createWatchProcess` の `close()` など）が、終わりを待てる形をすでに持つか確かめる。製品のコードを変える場合は、終わりを待てるようにするだけに留め、利用者から見える動きを変えない。変えたら対応結果に理由を書く。
- 待つ処理に上限の時間を設け、上限を超えたら、どの子が残ったかが分かる失敗にする。テストが黙って長く止まらないようにする。
- 同じテストファイルのほかの describe や、ほかの attach のテストに同じ片付けの書き方があれば、同じ直し方にそろえる。
- Linux で、対象のテストを続けて 20 回流して通ることを確かめる（`--repeat` などを使ってよい）。Windows の CI では流せないので、Windows で揺れが消える理由を対応結果に書く。
- `CHANGELOG.md` は変えない（テストだけの直しなら書く事項は無いと対応結果に書く）。一時ファイルを残さない。
- typecheck・lint・関係する単体テストを流す。全件のテストは親の検証で確かめるので、流せないことだけを理由に incomplete にしない。

## 4. 作業内容

| No  | 作業                                                                 | 担当 | 状態 | メモ                                        |
| --- | -------------------------------------------------------------------- | ---- | ---- | ------------------------------------------- |
| 1   | 子のプロセスを止める処理と、ほかの attach のテストの片付けを確かめる | DEV  | done | 製品のコードは変えない                      |
| 2   | 後片付けの前に子と孫の終わりを待ち、上限を超えたら残ったものを示す   | DEV  | done | `cli:tests/src/orchestrator/attach.test.ts` |
| 3   | Linux で対象のテストを続けて 20 回流す                               | DEV  | done | 8 件とも 20 回通った                        |
| 4   | 親の検証で出た ESLint の誤り（`import()` の型注釈）を直す            | DEV  | done | 直した後に作業 3 を流し直した               |

## 5. 対応結果

変更したのは `cli:tests/src/orchestrator/attach.test.ts` だけである。

- テストの中で `fork` を包み、起動した子を記録する。`afterEach` は、すべての子の `exit` と、子の標準エラー出力のパイプが閉じることの両方を待ってから、一時フォルダを消す。
- 待つ上限は 15 秒とした。超えたら残った子を止め、pid・コマンド・「子が残っている」か「子は終わったが、その子が起動したプロセスが残っている」かを示して失敗する。
- 上限で残った子を示すことと、孫の終わりまで待つことを確かめるテストを 1 件ずつ足した。
- 消す処理は `rmSync` から非同期の `rm` へ替えた。再試行は 20 回から 5 回へ減らし、終わった後の短い遅れへの備えとしてだけ残した。

製品の `createWatchProcess` の `close()` は、SIGKILL を送るだけで終わりを待つ形を持たない。待つのはテストの後片付けだけの都合のため、製品のコードは変えなかった。

Windows で揺れが消えると見込む理由は次のとおり。

- Windows では、プロセスが作業フォルダにしているフォルダを消せない。「runs the real register check in the watch process」では、子が一時フォルダを作業フォルダにして動く。子の `tsx` が使う esbuild も、同じ作業フォルダで別のプロセス（孫）になる。
- 以前は、子と孫が終わる前に消し始めることがあった。子だけを待っても孫が残りうる。esbuild は標準エラー出力を子から引き継ぐため、パイプが閉じるまで待てば孫の終わりも分かる。

_ASSUMPTION_: CI の失敗がこの子か孫によるものかは、Windows で再現できないため確かめていない。再試行 20 回でも足りなかった理由も特定できていない。ほかの原因なら、待つ処理は通って `rm` の EBUSY として現れる。子か孫が終わらないことが原因なら、残ったプロセスを示す失敗になる。

ほかの attach のテストには、直す片付けは無かった。

- 同じファイルの「status file (PJR-CYD9)」と `attach-version.test.ts` は、子のプロセスを起動しない。
- `attach-watch.test.ts` は `fork` を差し替えており、一時フォルダも使わない。
- `attach-fetch.integration.test.ts` は Git の終わりを待ってから片付ける。途中で止めるテストは Windows では流さない。

テストだけの直しのため、`CHANGELOG.md` に書く事項は無い。

最初の実行は、親の検証の `cli:lint-ts` が `@typescript-eslint/consistent-type-imports` の誤り 1 件で失敗した。`import()` の型注釈を `import type` に替え、このファイルの ESLint が誤りも警告もなく通ることを確かめた。typecheck・全体の lint・全件のテストは親の検証で確かめる。

残課題:

- 取り込んだ後の Onboarding の windows-git-bash で、同じ失敗が出ないことを確かめる。
- 作業用の `tmp/probe.mjs` と `tmp/edit.py` が、この task の project の worktree に残っている。executor の権限では消せなかった。Git の対象外で commit には入らない。worktree を片付けるときに消す。

## 6. 関連ドキュメント

- [[prj-0001:pjr-556r-release-v0-19-0|PJR-556R]]: 起票の元。
- [[prj-0001:pjr-wwvv-attach-watch-blocks-relay|PJR-WWVV]]: 監視を別のプロセスにした項目。
