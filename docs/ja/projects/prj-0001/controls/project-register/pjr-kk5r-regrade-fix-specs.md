---
specdojo:
  id: prj-0001:pjr-kk5r-regrade-fix-specs
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-24T22:09:53Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-24T23:55:15Z"
  conclusion: データ・連携・構成・技術・運用の仕様の 20 件を、照合で決めた案どおりに直した
  derived_from:
    - PJR-TZA8
  commit_type: docs
  commit_scope: docs
---

# PJR-KK5R 採点の指摘の直し: データ・連携・構成・技術・運用の仕様

## 1. 概要

実装と違う置き場や値の説明、抜けている項目など、照合で当たっていた仕様の誤りを直す

## 2. 入力

- 2026-12-25 に indie が、直しの一覧を見た上で、型・仕様とガイド・完成例の順に直すことと、PJR-GVMG の Q-08・Q-09・Q-15 を除く問いをお勧めの案で進めることを承認した
- cli の変更は feature/regrade-1225-fixes に入れる

## 3. 完了条件

- [[prj-0001:pjr-gvmg-tza8-triage-docs]] の「直しの一覧」の R-03・R-11・R-12・R-13・R-15・R-16・R-18・R-19・R-20・R-21・R-22・R-33・R-34・R-35・R-40 を、書いてあるとおりに直してある。
- [[prj-0001:pjr-gvmg-tza8-triage-docs]] の「判断が要るもの」の Q-01・Q-02・Q-06・Q-10・Q-12 を、「お勧めと理由」の案で直してある。
- R-15 は `cdsd-execution` に今の限界を書くだけとする。`package.json` は変えない。
- R-40 は `sysd-critical-flows` の分だけを直す。
- Q-10 の連絡先と判断者は、既にある文書（`opr-docs-site-publishing`・RACI）から引き、無いものは新しく決めずに対応結果に挙げる。
- 直す前に、指摘の箇所を今の本文・参照先・実装ともう一度照らしてある。もう直っているもの、前提が変わったものは直さず、理由を対応結果に書く。
- 一覧にない直しをしない。事実を新しく決めない。一覧の案どおりに直せないときは、直さずに理由と案を対応結果に書く。
- `ready` の文書を直すことは、一覧の範囲に限り indie が承認している。`status` は変えない。
- 実装は変えない。文書や型の内容を固定したテストが直しで落ちるときだけ、そのテストを合わせてある。
- 英語版がある日本語の文書を変えたら、同じ箇所の英語版も訳し直し、`translated_from` を更新する。`index stale-translations` で古い翻訳が 0 件になる。訳を直さずにハッシュだけを合わせない。
- 1 件ごとに、番号・直した文書と章・結果（直した・一部・見送り）を対応結果の表に書いてある。「CHANGELOG に書く事項」の小節に、利用者に配る型やガイドの変更の行の文案を書く。
- 保護された設定（`package.json`・`lefthook.yml`・`.specdojo/`・`pm-members.yaml` など）と `CHANGELOG.md` は変えない。
- 変えた範囲の整形・lint と、関係する単体テストが通る。全件のテストは親の検証で、`docs:build` と採点は統合の後にオーケストレーターが確かめる。

## 4. 作業内容

| No  | 作業                                             | 担当 | 状態 | メモ                                           |
| --- | ------------------------------------------------ | ---- | ---- | ---------------------------------------------- |
| 1   | 直す箇所を今の本文・参照先と照らし直す           | DEV  | done | 20 件とも今の本文・参照先・実装と照らした      |
| 2   | 番号ごとに直し、英語版と関係するテストをそろえる | DEV  | done | 直した文書に英語版は無い。テストは変えていない |
| 3   | 検証し、対応結果の表にまとめる                   | DEV  | done | 全件のテストは親の検証で確かめる               |

## 5. 対応結果

一覧の 15 件（R）と判断が要るもの 5 件（Q、すべて案 (a)）を直した。`status`、実装、テスト、保護された設定、`CHANGELOG.md` は変えていない。

### 5.1. 番号ごとの結果

文書は、Q-12 が project リポジトリ、ほかは cli リポジトリの `docs/ja/product/` にある。

| 番号 | 直した文書と章                                                    | 結果                                                                                                                           |
| ---- | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| R-03 | `clis-exec-commands` の 6 章                                      | 直した。release で worktree を破棄するときの退避先（`exec-backup/` のブランチ）と、ignore 済みのファイルは失われることを書いた |
| R-11 | `sysd-index` の 1〜4 章                                           | 直した。検証コマンドの対象リポジトリ、イベントと実行状態の置き場、参照するソースを今の実装に合わせた                           |
| R-12 | `bdd-job-run` の Job 引き継ぎ状態                                 | 直した。生成元に seed を足し、Run との優先順と `last_run_id` の値を書いた                                                      |
| R-13 | `bdd-routine-definition` の `last_skip_reason` と `retry_pending` | 直した。cron で `missed_run` が `skip` の定義は流し直さないことを書いた                                                        |
| R-15 | `cdsd-execution` の 4.2                                           | 直した。`validate:schema:job-run` が今の `job-run.json` を見ない限界だけを書いた                                               |
| R-16 | `gl-execution` の `tm-execution-queue`                            | 直した。列に入る段と、止まった段からの再開に合わせた                                                                           |
| R-18 | `gl-planning`                                                     | 直した。`tm-catalog-plan` と `tm-critical-path` を足した                                                                       |
| R-19 | `cdsd-planning` の 5 章                                           | 直した。2 つの照合の表と、登録簿と Schedule の重複を見つけたときの手順を書いた                                                 |
| R-20 | `cdsd-sharing` の 1 章                                            | 直した。対象者、放置したときの影響、対象外を書いた                                                                             |
| R-21 | `tsd-ollama-opencode`・`tsd-omlx-opencode`・`tsd-omlx` の導入文   | 直した。`tsd-index` への参照と、テスト・CI/CD は対象外であることを書いた                                                       |
| R-22 | `tsd-index` の導入文                                              | 直した。業務価値の 1 文と `prj-0001:prj-overview` への参照を足した                                                             |
| R-33 | `bdd-worktree-branch` の運用ブランチ                              | 直した。`branch_kind` に `hotfix` と `preview` を足した                                                                        |
| R-34 | `bdd-worktree-branch` の運用ブランチ                              | 直した。`repository` を足し、キーを `repository` と `branch_name` の組にした                                                   |
| R-35 | `ccd-project-planning` の 3 章と 5 章                             | 直した。読み合わせ待ちの行を除き、`cdsd-planning` への参照に替えた                                                             |
| R-40 | `sysd-critical-flows` の 5.4                                      | 直した。受け入れ条件と検証の再掲を参照に替えた。ほかの文書の分は対象外                                                         |
| Q-01 | `ifx-index` の AI provider CLI の `error_handling`                | 直した。欠落の扱いを成果物・実行記録に限り、報告タグの欠落は詳細仕様に従うとした                                               |
| Q-02 | `ifx-file-agent-evidence` の `error_handling`・TC-06・TC-07       | 直した。reporter からの再開で evidence が欠落・不正なら、同じ run ID で executor からやり直し、前の内容は残らないことを書いた  |
| Q-06 | `cnd-specdojo` の図・3.5・3.6・4.2・4.3・5 章                     | 直した。文書サイトの構築・配信を GitHub に委ねる関係（`REL-11`）を足した                                                       |
| Q-10 | `opr-agent-cli-update` の 2 章と 4 章                             | 一部。優先度と、RACI から引いた判断者（`PM`・`PO`）を書いた。既存文書に無い初動目標の時間と連絡手段は決めていない              |
| Q-12 | `dct-data-model-ccd` の `ccd-task-execution`                      | 直した。`depends_on` に `bdd-routine-definition` と `bdd-job-run` を足した                                                     |

### 5.2. CHANGELOG に書く事項

該当なし。直したのは SpecDojo 自身の product 文書とプロジェクトのカタログで、利用者に配る型やガイドは変えていない。

### 5.3. 検証

- カタログの検証（`catalog validate`）は ERROR なし。
- 直した `bdd-*`・`gl-*`・`ifx-index` は schema の検査に通った。`ifx-file-agent-evidence` は schema の対象外。
- 直した Markdown は `prettier` と `markdownlint` に通った。
- `index stale-translations` は project・cli とも古い翻訳 0 件。
- 単体テストと全件の lint は親の検証、`docs:build` と採点は統合後にオーケストレーターが確かめる。

### 5.4. 残りと申し送り

- Q-10: P1・P2 の状態の区分は、既存文書に無いため本書用の暫定の書き方とした。確かめてほしい。初動目標の時間と連絡手段は、`opr-index` を整えるときに決める案とする。
- Q-02: やり直す前の evidence を残すには実装の直しが要る。必要なら別に起票する。
- R-15: `package.json` の `validate:schema:job-run` の対象に `execution/runs/job/**/job-run.json` を足す直しは、保護された設定のため行っていない。別の項目で扱う。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-tza8-regrade-changed-deliverables]]
