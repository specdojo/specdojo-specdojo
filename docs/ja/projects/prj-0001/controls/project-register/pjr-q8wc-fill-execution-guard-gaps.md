---
specdojo:
  id: prj-0001:pjr-q8wc-fill-execution-guard-gaps
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  owner: DEV
  registered_at: "2026-12-29T02:52:14Z"
  completed_at: "2026-12-29T04:00:58Z"
  conclusion: in-place で runner が commit する経路に範囲と ready への昇格の確かめを足し、止めた記録と機構名をそろえた。0.23.0 に入る。文書の反映は別の項目で行う。
  derived_from:
    - PJR-7QG0
---

# PJR-Q8WC 実行の守りの欠け（runner の in-place の commit と、止めた記録）を直す

## 1. 概要

設計の照合で分かった守りの欠けを実装で直す。0.23.0 に入れる

## 2. 入力

- 設計 `sysd-execution-security` の「仕様・要件との照合と案」の食い違い 2〜5 と `Q-02`。案を採ることを indie が承認した（2026-12-29）
- 仕様は `sf-execution-guard`。文書の直しは別の項目で行い、この項目では変えない
- 統合先は 0.23.0 のブランチ

## 3. 完了条件

- 登録簿の run を in-place で流し、runner が commit するとき、commit の前に、agent による `ready` への昇格と、範囲の外の変更を確かめて止まる。起動の前からあった利用者の変更では止めない
- review の段が product を変えて止めたとき、`ready` への昇格で止めたとき、範囲の外の変更で止めたときに、機構名・対象・理由が標準エラーに出て、result の申し送りに残る。機構名は標準エラーと申し送りで 1 つにそろえる。見張りが読む `commit-scope:` の行の先頭は変えない
- job の親が設定の変化で止めたとき、理由が job の実行の記録に残る
- 人の実行と、runner が commit しない in-place の実行の動きは変えない
- 上の場合分けのテストがある。ガイドとリファレンスの説明（日英、翻訳元のハッシュを含む）が実際の動きに合う
- 決めた機構名と、仕様・設計で直すべき行を対応結果に書く
- `CHANGELOG.md` と保護された設定は変えない。対応結果に「CHANGELOG に書く事項」がある。全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                                  | 担当 | 状態 | メモ                                                                                                 |
| --- | ------------------------------------- | ---- | ---- | ---------------------------------------------------------------------------------------------------- |
| 1   | in-place の commit の前の確かめを足す | DEV  | done | `--register-commit` の commit の前に、範囲の外の変更と `ready` への昇格を確かめる。統合テスト 7 件   |
| 2   | 止めた記録と機構名をそろえる          | DEV  | done | 機構名 3 つを標準エラーと申し送りでそろえ、job の親の理由を job run の記録に残す。テストは親の検証で |

## 5. 対応結果

### 5.1. 実施内容

- **in-place の commit の前の確かめ（`Q-02`）**: 登録簿の run を in-place で流し、`--register-commit` で runner が commit するとき、commit の前に、範囲の外の変更と `ready` への昇格を確かめて止める。止めた run は commit せず、理由を標準エラーと result の申し送りに残し、result を `blocked`、項目を `waiting` にする。変更は作業ツリーに残る
  - 範囲は、worktree の登録簿の edit と同じ規則で判定する。止めるのは、対象 run 以外の実行記録の変更と、置いてよい場所の外の新規ファイルである
  - 確かめるのは、agent の起動の後に生じた変更だけである。起動の前から作業ツリーにあったパスと、利用者が前から `ready` にしていた文書では止めない。runner が管理するパス（plan・result・派生ビュー）は確かめず、agent が本文を書く個票だけは `ready` への昇格を確かめる
  - `--register-commit` を付けない in-place の実行、人の実行、worktree の実行の判定は変えていない
- **範囲の外の変更（食い違い 2）**: 止めた行を標準エラーにも 1 行で出す。申し送りの機構名を `agent-commit-scope` から `commit-scope` に変え、標準エラーの行の先頭と同じにした。標準出力と `integrate.log` の `commit-scope: integration blocked;` の行は変えていない
- **`ready` への昇格（食い違い 3）**: 機構名 `ready-promotion` を付け、昇格したパスと次の操作を result の申し送りに残す
- **review の段による product の変更（食い違い 4）**: 機構名 `review-product-write` を付け、変わったパス（`<repo>:<パス>`）と次の操作を result の申し送りに残す
- **job の親（食い違い 5）**: 子の終了の後の比較と、統合の前の比べ直しで親が止めたとき、理由を worktree の job run の記録（`job-run.json` の最後の試行の `reason`）に残す。記録は Git を使わずファイルだけを読み書きする
- 見張りの分類（`out_of_commit_scope`）が、`commit-scope: integration blocked` と `commit-scope: commit blocked` の行も拾うようにした

### 5.2. 決めた機構名

機構名は、標準エラーの行の先頭と、result の申し送りの自動記録で同じ文字列である。標準エラーの行は、機構名、対象（`paths=`）、理由の順の 1 行とした。

| 守り   | 機構名                 | 標準エラーの行                                                                                                                                                                                                       |
| ------ | ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `G-11` | `commit-scope`         | worktree: `commit-scope: integration blocked; paths=<パス>; <件数> non-target changes (worktree kept)`。in-place: `commit-scope: commit blocked; paths=<パス>; <件数> non-target changes (left in the working tree)` |
| `G-12` | `ready-promotion`      | `blocked: ready-promotion: status promotion to "ready" detected; paths=<パス>; promotion to "ready" is human-only and must not be done by an agent run`                                                              |
| `G-07` | `review-product-write` | `blocked: review-product-write: review stage changed product repositories; paths=<repo>:<パス>; product repositories are read-only in a review stage`                                                                |

- `commit-scope:` の行は、見張りが行の先頭を読むため `blocked:` を前に付けていない。ほかの 2 つは、既存の `agent-config-write`・`agent-git-state-write` と同じく `blocked:` に続けて出す
- job の親が止めたときの機構名は、既存の `agent-git-state-write` のままである

### 5.3. 仕様・設計で直すべき行

文書はこの項目では変えていない。別の項目で次を直す。

| 文書                                                                           | 直すべき行                                                                                                                                                                                                                      |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `sf-execution-guard` の「止めたときの表示と記録」                              | `G-07` の機構名を `review-product-write`、`G-12` の機構名を `ready-promotion` にする。`G-11` の「標準エラーに示す対象」に 1 行の形を足す。job の親は result を持たないため、記録先を job run の記録と標準エラーとする注記を足す |
| `sf-execution-guard` の「守りの一覧」                                          | `G-11`・`G-12` の「確かめる時点」に、in-place で runner が commit する登録簿の run の commit の前を足す。`G-11` の「対象」に、in-place では agent の起動の後に生じた変更だけを見ることを足す                                    |
| `sf-execution-guard` の「前提条件と事後条件」の適用範囲                        | runner が commit しない in-place の実行は、人が commit の前に差分を確かめる前提で、`G-11`・`G-12` を適用しないことを足す                                                                                                        |
| `sf-execution-guard` の「入出力」                                              | 出力「止めた守りの機構名・対象・理由」の提供先に、job の親の job run の記録を足す                                                                                                                                               |
| `sf-execution-guard` の「検証・受入観点」                                      | `V-06`・`V-09` の対象条件に in-place の `--register-commit` を足す。`V-11` に `G-07`・`G-12` の機構名と job run の記録を足す                                                                                                    |
| `sf-execution-guard` の「未決事項」                                            | `Q-02` と、`Q-03` のうち `G-07`・`G-12` の申し送りの形を、決定済みとして外す                                                                                                                                                    |
| `sysd-execution-security` の「設計方針・採用理由」                             | 「commit の前に、もう一度確かめる」の境界（in-place の実行には worktree の commit が無い）を、runner が commit する in-place の経路では commit の前に確かめる、に直す                                                           |
| `sysd-execution-security` の「責務分担・境界」                                 | 「worktree の commit」の行に in-place の commit（`src/exec/run/register-inplace-guards.ts`）を足す。「止めた記録」の行に `G-07`・`G-11`・`G-12` の記録と job run の記録（`src/job/job.ts`）を足す                               |
| `sysd-execution-security` の「全体構成・主要フロー」                           | 図の「worktree の commit の前」に in-place の commit の前を足す。永続化点に job run の記録を足す                                                                                                                                |
| `sysd-execution-security` の「守りごとの設計」                                 | `G-11`・`G-12` の「残る範囲」から、in-place の実行で runner が commit する経路の欠けを外す。`G-10` の in-place の扱いは変わらない                                                                                               |
| `sysd-execution-security` の「脅威・要件・守り・テスト・コードの対応」         | `nfr-sec-010`・`nfr-sec-013`・`nfr-sec-017` の「対応」と、コード・テストの欄を直す。`nfr-sec-017` は `G-14`（食い違い 6）が残る                                                                                                 |
| `sysd-execution-security` の「仕様・要件との照合と案」「残る弱点」「未決事項」 | 食い違い 2〜5 と `Q-02` を実装済みにする。申し送りの機構名 `agent-commit-scope` の記述を `commit-scope` に直す。「守りの無い経路」「止めた記録の欠け」と、機構名の未決の行を外す。`Q-04` の例外運用へ足す対象から 3 件を見直す  |

### 5.4. CHANGELOG に書く事項

`CHANGELOG.md` は変えていない。0.23.0 に次を足す。

- 追加: in-place の登録簿の run で `--register-commit` を付けたとき、commit の前に、agent が生じさせた範囲の外の変更（`commit-scope:`）と `ready` への昇格（`ready-promotion:`）を確かめて止める。実行前からあった利用者の変更では止めない
- 追加: `ready` への昇格と、review の段による product のリポジトリの変更で止めたとき、対象のパスと次の操作を result の申し送りに自動で残す
- 追加: worktree で流す job の親が Git の設定の変化で止めたとき、理由を job run の記録（`job-run.json` の最後の試行の `reason`）に残す
- 変更: 範囲の外の変更で止めた行を標準エラーにも出す。申し送りの機構名を `agent-commit-scope` から `commit-scope` に変えた（result の文字列を読む道具に影響する）
- 変更: `ready` への昇格の停止の文を `ready-promotion: status promotion to "ready" detected; paths=...` に、review の段の停止の文を `review-product-write: review stage changed product repositories; paths=...` に変えた（前の文 `Deliverable status promotion to "ready" is human-only ...`・`review stage changed product repositories that are read-only: ...` を読む道具に影響する）

### 5.5. 検証と残課題

- executor が流したのは、変更したファイルの Prettier と、ガイド・リファレンス 6 件の markdownlint だけである。型検査・lint・全件のテストは親の検証で確かめる。足したテストは executor では流していない
- 足したテスト（`cli`）: `tests/src/exec/run/register-inplace-guards.integration.test.ts`（in-place の場合分け 7 件）、`tests/src/exec/review-product-write.integration.test.ts`（2 件）、`tests/src/job/run-stop.test.ts`（3 件）、`tests/src/exec/protection-handoff.test.ts`（3 件を追加）、`tests/src/exec/watch-scan-classify.test.ts`（1 件を追加）。`tests/src/exec/worktree-ops.integration.test.ts` と `tests/src/exec/pipeline-e2e-resume-integrate.integration.test.ts` は、新しい文と機構名に合わせた
- ガイドとリファレンス（日英）: `exec-config-guide`、`register-operation-guide`、`command-reference-exec`。英語版の `translated_from.source_hash` を、整形後の日本語版の SHA-256 に合わせた
- _ASSUMPTION_: job の親の理由は、job run の記録に新しい項目を足さず、最後の試行の `reason` に足した。`job-run.schema.yaml` は最上位の追加の項目を受け付けず、項目を足すと schema とデータモデルの文書の変更が要るためである。専用の項目が要るなら別の項目で決める
- _ASSUMPTION_: in-place の範囲の確かめは、worktree の commit が黙って commit から外すパス（`tmp/`・手元の実行記録・`.specdojo/doc-index.json` など）を判定しない。in-place の commit がこれらを含めるかどうかは、これまでと変えていない
- 残る範囲: in-place の commit の前に、保護対象の再検査（`G-10`）は足していない（各試行の `G-06` と `G-08` が止める）。`--register-commit` は project のリポジトリだけを commit するため、確かめるのも project のリポジトリだけである。起動の前から変更のあったパスへ agent が重ねた変更は、commit されず、確かめもしない
- 残る範囲: job の子が記録を作る前に止まったときは、親の理由は標準エラーだけに残る。`G-14`（食い違い 6）は、設計の案のとおり標準エラーだけのままである
- 次の作業の案: 見張りに `ready-promotion`・`review-product-write` の分類は足していない（決まった分類に当たらない止まりとして扱われる）。要るなら別の項目で足す

## 6. 関連ドキュメント

- [[prj-0001:pjr-7qg0-security-guard-design|PJR-7QG0]]: 設計の照合と案（派生元）
- [[prj-0001:pjr-wnf1-recheck-git-config-before-commit|PJR-WNF1]]: commit と統合の直前の比べ直し（食い違い 1）
- `cli:docs/ja/product/040-system-design/sysd-execution-security.md`: 「仕様・要件との照合と案」の食い違い 2〜5 と `Q-02`
- `cli:docs/ja/product/010-business-specs/050-system-functions/sf-execution-guard.md`: 守りの一覧と「止めたときの表示と記録」
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`: 「commit 対象の許可リスト」と「親 runner が実行する設定と Git 状態の変更ガード」
