---
specdojo:
  id: prj-0001:pjr-3wfm-git-transient-failure-locale
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: in-progress
  priority: medium
  owner: DEV
  registered_at: "2026-12-22T13:55:08Z"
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

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
