---
specdojo:
  id: prj-0001:pjr-19e6-modeline-migrate-git-probe-locale
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: in-progress
  priority: medium
  owner: DEV
  registered_at: "2026-12-22T09:41:51Z"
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

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
