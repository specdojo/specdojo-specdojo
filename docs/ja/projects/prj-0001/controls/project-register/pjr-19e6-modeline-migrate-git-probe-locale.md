---
specdojo:
  id: prj-0001:pjr-19e6-modeline-migrate-git-probe-locale
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: medium
  owner: DEV
  registered_at: "2026-12-22T09:41:51Z"
  completed_at: "2026-12-22T13:54:50Z"
  conclusion: modeline の移行の git rev-parse の起動だけに LC_ALL=C を渡し、git の表示が英語以外でも git でない場所を見分けられるようにした
  derived_from:
    - PJR-TCJV
---

# PJR-19E6 modeline の移行の git でない場所の判定を、表示の言語に依らないようにする

## 1. 課題内容

migrate-schema-modelines は git rev-parse の stderr の英語の文で git でない場所を判定するため、git の表示が英語以外だと例外になる。終了コードか LC_ALL=C で判定する

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

## 3. 影響範囲

| 観点         | 影響                                                                     |
| ------------ | ------------------------------------------------------------------------ |
| スコープ     | `cli:src/migrations/migrate-schema-modelines.ts` の git の判定だけ       |
| スケジュール | 0.19.2 に入れる（2026-12-22、indie の承認）                              |
| コスト       | 小さい                                                                   |
| 品質         | git の表示が英語以外の環境で、git でない場所での移行が例外になるのを防ぐ |
| 関係者       | 英語以外の表示の git を使う利用者                                        |

## 4. 対応方針

- 原因: `git rev-parse` の失敗を、stderr の英語の文 `not a git repository` で見分けている。`gitEnvironment()` は表示の言語を決めないため、翻訳を持つ git では一致しない。終了コードは、git でない場所でも所有者の問題（dubious ownership）でも 128 になりうるため、終了コードだけでは見分けられない。
- 対応策: この `git rev-parse` の起動だけに `LC_ALL=C` を渡し、表示を英語に固定する。共通の `gitEnvironment()` は、commit の hook などほかの git の起動にも効くため変えない。

完了条件:

- git の表示の言語が英語以外の環境でも、git でない場所では従来どおりフォルダを歩いて書き換える。
- git でない場所以外の理由での失敗（dubious ownership など）は、これまでどおり例外にする。
- 単体テストを `cli:tests/src/shared/schema-modeline.test.ts` に足す。手元の git は翻訳を持たないことがあるため、`LC_ALL` が `C` のときだけ英語の文を、それ以外では日本語の文を stderr に出して 128 で終わる模擬の `git` を `PATH` に置いて確かめる。直す前のコードで落ち、直した後に通ることを確かめる。Windows では模擬の `git` を使うテストを飛ばしてよい。テストの後に環境変数を元へ戻す。
- `src/shared/git.ts` など、ほかの箇所の英語の文による判定は変えない。見つけた懸念は対応結果に書く。
- `CHANGELOG.md` と保護された設定は変えず、対応結果に「CHANGELOG に書く事項」（区分と文案）を書く。
- 整形・ESLint（変えたテストも含める。型にしか使わない import は `import type` にする）・typecheck・関係する単体テストを流す。全件のテストは親の検証で確かめるので、流せないことだけを理由に incomplete にしない。全件のテストは報告の validations に載せない（`not_run` も、決まった理由のない `not_applicable` も、runner が失敗と扱う）。

## 5. 対応結果

- 解決内容: `cli:src/migrations/migrate-schema-modelines.ts` の `git rev-parse` の起動だけに `LC_ALL=C` を渡し、判定に使う文を英語に固定した。共通の `gitEnvironment()` は変えていない。
- 再発防止: `cli:tests/src/shared/schema-modeline.test.ts` に、模擬の `git` を使う単体テストを 2 件足した（Windows では飛ばす）。git でない場所ではフォルダを歩いて書き換えること、同じ終了コード 128 でも dubious ownership なら例外にすることを確かめる。環境変数は `afterEach` で元へ戻す。
- 確認結果: 足した 2 件は直す前のコードで落ち、直した後は同じファイルの 7 件がすべて通った。変えた 2 ファイルの Prettier と ESLint も通った。typecheck と全件のテストは親の検証で確かめる。
- 見つけた懸念（変えていない）: `cli:src/shared/git.ts` の `isGitDubiousOwnership` と `isGitNotRepositoryWithGitMetadata` も英語の文だけで判定する。git の表示が英語以外だと、この 2 つの一時的な失敗を見分けられず、再試行せずに失敗する。`index.lock` の取り合いの判定は、翻訳された文にも対応済みである。直すかどうかは別の項目で判断する。

CHANGELOG に書く事項:

- 区分: 不具合修正
- 文案: YAML の schema の modeline の移行（`migrate-schema-modelines`）が、git の表示の言語が英語以外の環境で、git のリポジトリでない場所に対して例外で止まる問題を直しました（PJR-19E6）。

## 6. 関連ドキュメント

- [[prj-0001:pjr-tcjv-migrate-modeline-ignored-dirs|PJR-TCJV]]: この課題の派生元。
