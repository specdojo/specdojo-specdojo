---
specdojo:
  id: prj-0001:pjr-3wfm-git-transient-failure-locale
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: medium
  owner: DEV
  registered_at: "2026-12-22T13:55:08Z"
  completed_at: "2026-12-22T14:10:09Z"
  conclusion: 再試行付きで起動する git に LANGUAGE=C を渡し、git の表示が英語以外でも一時的な失敗を見分けて再試行するようにした
  derived_from:
    - PJR-19E6
---

# PJR-3WFM git の一時的な失敗の見分けを、表示の言語に依らないようにする

## 1. 課題内容

src/shared/git.ts の isGitDubiousOwnership と isGitNotRepositoryWithGitMetadata は git の英語の文だけで判定するため、git の表示が英語以外だと一時的な失敗を見分けられず、再試行せずに失敗する

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

## 3. 影響範囲

| 観点         | 影響                                                                                       |
| ------------ | ------------------------------------------------------------------------------------------ |
| スコープ     | `cli:src/shared/git.ts` の `gitResult`・`gitResultAsync` が git に渡す環境                 |
| スケジュール | cli の develop に取り込む（2026-12-22、indie の承認）                                      |
| コスト       | 小さい                                                                                     |
| 品質         | git の表示が英語以外でも一時的な失敗を再試行する。specdojo が出す git のエラーは英語になる |
| 関係者       | 英語以外の表示の git を使う利用者                                                          |

## 4. 対応方針

- 原因: `isGitDubiousOwnership` と `isGitNotRepositoryWithGitMetadata` は git の英語の文だけで判定する。`gitResult`・`gitResultAsync` は表示の言語を決めずに git を起動するため、翻訳を持つ git では一致せず、再試行しない。
- 対応策: `gitResult` と `gitResultAsync` が git に渡す環境に `LANGUAGE=C` を足し、表示の翻訳だけを止める。`LC_ALL=C` は使わない。日本語のファイル名などの文字の扱い（`LC_CTYPE`）と、git が起動する commit の hook の環境まで変えるためである。2026-12-22 に手元の `ls` の翻訳で、`LC_ALL=ja_JP.UTF-8 LANGUAGE=C` のとき、英語の文になり日本語のファイル名がそのまま出ることを確かめた。

完了条件:

- `gitResult` と `gitResultAsync` の両方で、`LC_ALL` が `C` 以外で `LANGUAGE` が `ja` の環境でも、git に `LANGUAGE=C` が渡る。`LC_ALL`・`LC_CTYPE`・`LANG` は変えない。呼び出し側の `extraEnv` はこれまでどおり最後に効く。
- 共通の `gitEnvironment()` と、判定の正規表現は変えない（`index.lock` の日本語の文への対応も残す）。
- `isGitDubiousOwnership`・`isGitNotRepositoryWithGitMetadata`・`transientGitFailureReason` を使うのに `gitResult`・`gitResultAsync` を通らない git の起動が `src` に無いかを調べ、あれば同じように直し、無ければその旨を対応結果に書く。
- 単体テストを `cli:tests/src/shared/git.test.ts` に足す。`LANGUAGE` が `C` のときだけ英語の文を、それ以外では日本語の文を stderr に出す模擬の `git` を `PATH` に置き、1 回目は一時的な失敗（dubious ownership）、2 回目は成功を返させて、同期版と非同期版の両方で再試行して成功することを確かめる。直す前のコードで落ち、直した後に通ることを確かめる。待ち時間でテストが遅くならないようにする。Windows では模擬の `git` を使うテストを飛ばしてよい。環境変数はテストの後に元へ戻す。
- `CHANGELOG.md` と保護された設定は変えず、対応結果に「CHANGELOG に書く事項」（区分と文案）を書く。
- 整形・ESLint（変えたテストも含める。型にしか使わない import は `import type` にする）・typecheck・関係する単体テストを流す。全件のテストは親の検証で確かめるので、流せないことだけを理由に incomplete にしない。全件のテストは報告の validations に載せない（`not_run` も、決まった理由のない `not_applicable` も、runner が失敗と扱う）。

## 5. 対応結果

- 解決内容: `cli:src/shared/git.ts` の `gitResult` と `gitResultAsync` が、共通の `gitEnvironment()` の後、`extraEnv` の前に `LANGUAGE=C` を足して git を起動するようにした。`LC_ALL`・`LC_CTYPE`・`LANG`、`gitEnvironment()`、判定の正規表現は変えていない。
- 他の起動の調査: `isGitDubiousOwnership`・`isGitNotRepositoryWithGitMetadata`・`transientGitFailureReason` と、それを使う `runGitWithTransientRetry`・`runGitWithTransientRetryAsync` を `cli:src` で検索した。使う箇所は `src/shared/git.ts` の中だけで、`src/exec/worktree.ts` は再公開のみである。`gitResult`・`gitResultAsync` を通らずにこれらの判定を使う git の起動は無い。
- 確認結果: `cli:tests/src/shared/git.test.ts` に、翻訳を持つ模擬の `git` を使うテストを足した。同期版と非同期版の再試行の 2 件は、直す前のコードで落ち（終了コード 128）、直した後に通った。`LC_ALL`・`LC_CTYPE`・`LANG` が変わらないことと、`extraEnv` の `LANGUAGE` が最後に効くことも確かめた。再試行の待ちはテストの中でなくした。ESLint・typecheck・全件のテストは親の検証で確かめる。
- 再発防止策: 上のテストが、git に渡す表示の言語の環境が変わったことを検出する。
- 残る影響: `LANGUAGE=C` は git が起動する hook にも引き継がれるため、`gitResult`・`gitResultAsync` で動く hook の表示も、`LANGUAGE` に従うものは英語になる。文字の扱いは変わらない。

CHANGELOG に書く事項:

- 区分: 不具合修正
- 文案: 「git の表示が英語以外の環境で、git の一時的な失敗（dubious ownership・not a git repository）を見分けられず、再試行せずに失敗する問題を直しました。SpecDojo が再試行付きで起動する git の表示は英語になります。日本語のファイル名などの文字の扱いは変わりません（PJR-3WFM）。」

close の後の手直し（2026-12-22、オーケストレーター）: 0.19.2 のリリース前の検査（全件のテスト）で、`cli:tests/src/shared/git-environment-isolation.test.ts` が 1 件落ちた。git に渡す環境を補助の関数にまとめたため、「git の起動はすべて `gitEnvironment()` を使う」ことをソースから確かめる検査が、隔離していない起動と判定した。動きは変えず、`gitResult`・`gitResultAsync` の中に `{ ...gitEnvironment(), LANGUAGE: "C", ...extraEnv }` を直接書く形に直した。親の検証は `related: true` で関係するテストだけを流し、ソースの全体を読むこの検査は選ばれなかったため、取り込みの前に見つからなかった。

## 6. 関連ドキュメント

- 起票の元: [[prj-0001:pjr-19e6-modeline-migrate-git-probe-locale]]
