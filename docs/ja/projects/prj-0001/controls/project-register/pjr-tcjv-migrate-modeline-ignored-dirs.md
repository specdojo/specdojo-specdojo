---
specdojo:
  id: prj-0001:pjr-tcjv-migrate-modeline-ignored-dirs
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: low
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-20T12:03:36Z"
  completed_at: "2026-12-22T09:41:33Z"
  conclusion: modeline の移行は、git のリポジトリでは追跡中の YAML だけを書き換えるようにした。git でない場所の判定が英語の表示に頼る点は、別の issue に分けた
  derived_from:
    - PJR-2SHA
---

# PJR-TCJV modeline の移行のコマンドが git 管理外のフォルダも書き換える

## 1. 課題内容

migrate-schema-modelines.js は node_modules・.git などを除いて木全体を歩くため、tmp/ など git 管理外のフォルダの YAML も書き換える。git の管理下のファイルだけを対象にするか、除外を足す。

## 2. 入力

- prj-0001 の --dry-run（2026-12-20）で、管理下の 2,675 件に加え tmp/ の 66 件（trial の写し・テストの fixture）が対象になった。

## 3. 影響範囲

| 観点         | 影響                                                              |
| ------------ | ----------------------------------------------------------------- |
| スコープ     | cli の migrations/migrate-schema-modelines.ts の対象の選び方      |
| スケジュール | 12/26 まで                                                        |
| コスト       | 小                                                                |
| 品質         | 版を上げるときに git 管理外の写し（trial・fixture）を書き換えない |
| 関係者       | @specdojo/update で版を上げる利用者                               |

## 4. 対応方針

| 項目     | 内容                                                                                                       |
| -------- | ---------------------------------------------------------------------------------------------------------- |
| 原因     | 移行のコマンドが node_modules・.git などを除いて木全体を歩き、git の管理下かどうかを見ていない             |
| 対応策   | git のリポジトリでは `git ls-files` で管理下のファイルだけを対象にする。git でない場所では今の歩き方を保つ |
| 依存事項 | なし                                                                                                       |
| 完了条件 | 下の箇条書きのとおり                                                                                       |

- cli の `migrations/migrate-schema-modelines.ts` が、git のリポジトリの中では管理下（`git ls-files` で出る、追跡中の）YAML だけを書き換える。`.gitignore` に入ったフォルダ（`tmp/` など）と未追跡のファイルは書き換えない。git でない場所（`--root` が git の外）では今の動きを保つ。
- 単体テストを足す: git のリポジトリを作り、追跡中の YAML・`.gitignore` の下の YAML・未追跡の YAML を置き、追跡中だけが書き換わることと、`--dry-run` の件数が追跡中だけであることを確かめる。
- 確かめは親の検証（lint・typecheck・単体テスト）で通す。`CHANGELOG.md`・`package.json` と保護された設定は変えない。対応結果の「CHANGELOG に書く事項」に区分と文案を書く。

- git を起動する箇所（`git rev-parse`・`git ls-files` など）には、`src/shared/git-environment.ts` の `gitEnvironment()` を `env` として渡す。`tests/src/shared/git-environment-isolation.test.ts` が、渡していない起動を落とす（1 回目の run は統合の段の commit の前の単体テストでこれに当たった）。

## 5. 対応結果

Git 作業ツリーでは追跡中の YAML に限定し、Git 外では従来の走査を維持した。無視・未追跡ファイルと dry-run を単体テストで確認する。Git の起動には `gitEnvironment()` を使用する。lint・型検査・単体テストは親 runner が実行する。

CHANGELOG に書く事項: Fixed — schema modeline の移行時、Git 管理外の YAML を変更しないよう修正。

オーケストレーターの確かめ（2026-12-21 未明）: 1 回目は git の起動に gitEnvironment() を渡しておらず、統合の段の単体テストで止まった。完了条件に足して --force-restart で流し直し、2 回目で通った。git のリポジトリでは git ls-files --cached の追跡中の YAML だけを書き換え、git でない場所では従来どおり歩く。単体テストを足し、親の検証は通った。cli の develop に --no-ff で取り込んだ。気になる点: git でない場所かどうかを git rev-parse の stderr の英語の文（not a git repository）で判定している。git の表示が英語以外の言語の環境では、git でない場所で例外になりうる。終了コードで判定するか、LC_ALL=C で起動するように直すとよい（0.20.0 の英語版の前に直すかを indie に見てもらう）。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
