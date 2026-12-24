---
specdojo:
  id: prj-0001:pjr-qfjm-regrade-1224-fix-a
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: DEV
  registered_at: "2026-12-23T22:50:24Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-24T00:11:00Z"
  conclusion: 18 文書の major 57 件を仕分け、当たっている 55 件を直した。採点のし直しは PJR-TZA8 で流す。判断が要る 5 件は選択肢を付けて残した
  derived_from:
    - PJR-TZA8
---

# PJR-QFJM 再採点で見つかった当たっている指摘を直す（業務フロー・データ・業務プロセス）

## 1. 概要

2026-12-24 の再採点で要修正になった文書の重い指摘を本文と照らし、当たっているものだけを直す

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。親の項目は PJR-TZA8 で、2026-12-24 の採点の結果を使う。採点はオーケストレーターが流すので、executor は流さない。

- 対象の文書は次のとおりである。
  - `cli:docs/ja/product/010-business-specs/010-data-flow/cdfd-exec-cycle.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/cdfd-exec-cycle.yaml`）
  - `cli:docs/ja/product/010-business-specs/010-data-flow/cdfd-routine.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/cdfd-routine.yaml`）
  - `cli:docs/ja/product/010-business-specs/010-data-flow/cdfd-schedule.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/cdfd-schedule.yaml`）
  - `cli:docs/ja/product/010-business-specs/010-data-flow/cdfd-uc-register.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/cdfd-uc-register.yaml`）
  - `cli:docs/ja/product/010-business-specs/010-data-flow/cdfd-uc-schedule.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/cdfd-uc-schedule.yaml`）
  - `cli:docs/ja/product/010-business-specs/020-data-model/bdd-exec-event.yaml`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/bdd-exec-event.yaml`）
  - `cli:docs/ja/product/010-business-specs/020-data-model/bdd-routine-definition.yaml`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/bdd-routine-definition.yaml`）
  - `cli:docs/ja/product/010-business-specs/020-data-model/bdd-worktree-branch.yaml`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/bdd-worktree-branch.yaml`）
  - `cli:docs/ja/product/010-business-specs/020-data-model/ccd-project-planning.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/prj-0001.ccd-project-planning.yaml`）
  - `cli:docs/ja/product/010-business-specs/020-data-model/stsd-deliverable.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/stsd-deliverable.yaml`）
  - `cli:docs/ja/product/010-business-specs/020-data-model/stsd-register-entry.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/stsd-register-entry.yaml`）
  - `cli:docs/ja/product/010-business-specs/030-business-model/bps-deliverable-evaluation.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/bps-deliverable-evaluation.yaml`）
  - `cli:docs/ja/product/010-business-specs/030-business-model/bps-derived-project-scoped.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/bps-derived-project-scoped.yaml`）
  - `cli:docs/ja/product/010-business-specs/030-business-model/bps-init-required.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/bps-init-required.yaml`）
  - `cli:docs/ja/product/010-business-specs/030-business-model/bps-routine-register-schedule-cycle.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/bps-routine-register-schedule-cycle.yaml`）
  - `cli:docs/ja/product/010-business-specs/030-business-model/bps-task-completion.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/bps-task-completion.yaml`）
  - `cli:docs/ja/product/010-business-specs/030-business-model/bps-task-judgment-integration.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/bps-task-judgment-integration.yaml`）
  - `cli:docs/ja/product/010-business-specs/030-business-model/bps-task-verification.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/bps-task-verification.yaml`）
- 各文書の採点結果にある major の指摘を 1 件ずつ、本文と関係する文書・コードに照らし、「当たっている」「当たっていない」「事実を新しく決めないと直せない」に分けてある。minor は、当たっていて同じ箇所の直しで済むものだけを扱う。
- 当たっている指摘だけを直してある。コードと文書が食い違うときは、今のコードの動きに文書を合わせ、コードは変えない。コードの側が誤っていると思われるものは、直さずに一覧にする。
- 確定済み（`status: ready`）の文書の決まりの意味を変える直しと、事実を新しく決める直しは、変えずに一覧にし、選択肢とお勧めを書く。
- 点数を上げるためだけの言い回しの追加や、文書の量を増やすだけの直しはしない。
- 指摘ごとの仕分け・直した箇所・直さない理由が、対応結果の表にある。
- ID・`depends_on`・リンク・用語集の訳語を変えない。`docs/en/` に対になる英語版がある文書は、英語版も同じ意味に直し、`translated_from` を更新する。
- 整形・lint が通る。流せない検査は親の検証とオーケストレーターに任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。全件のテストと `docs:build` も validations に載せない。
- `CHANGELOG.md` と保護された設定は変えない。一時ファイルを残さない（消せなかったものは、パスを申し送りに書けばよい）。

## 4. 作業内容

| No  | 作業                                                            | 担当         | 状態 | メモ                                                                                                        |
| --- | --------------------------------------------------------------- | ------------ | ---- | ----------------------------------------------------------------------------------------------------------- |
| 1   | 18 文書の major 57 件を本文・関係文書・コードと照らして仕分ける | DEV          | done | 当たっている 55、当たっていない 1、事実を新しく決めないと直せない 1                                         |
| 2   | 当たっている指摘を直す                                          | DEV          | done | 16 文書を変更。`ccd-project-planning`・`stsd-register-entry` は変更なし                                     |
| 3   | 直さない理由と、選択肢・お勧めを一覧にする                      | DEV          | done | 「対応結果」に記載                                                                                          |
| 4   | 直した文書を採点し直す                                          | Orchestrator | done | 採点は cli の develop の版を見るため、i18n ブランチの取り込みの後に PJR-TZA8 で流す（ここでは流していない） |

## 5. 対応結果

対象の 18 文書に `docs/en/` の対になる英語版はない。コードは変えていない。コードの側が誤っていると断定できるものは見つからなかった。

### 5.1. major の仕分けと直した箇所

| 文書                                  | major の指摘                       | 仕分け                         | 直した箇所・直さない理由                                                                                                                                                   |
| ------------------------------------- | ---------------------------------- | ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `cdfd-exec-cycle`                     | F003                               | 当たっている                   | 評価が成果物へ注記・grade を書く記述を、データストアの表、評価の図と注記、入出力の表から除いた。grade は成果物へ書かない（`src/grade/apply.ts`、ドキュメントメタ情報標準） |
| `cdfd-exec-cycle`                     | F014                               | 当たっている                   | Job が止まったときに失敗と理由を job run に残して返すことを、主要例外と状態遷移の参照に加え、`P-07-04` の結果から失敗を外した（`src/exec/run/job.ts`）                     |
| `cdfd-routine`                        | F003、F004、F009、F013、F015、F017 | 当たっている（同じ原因）       | lease の取得と完了の印、取れないときの例外 `E-05-09`、流し直し規則の分岐を加えた（`src/routine/routine.ts`、`stsd-routine-run`）                                           |
| `cdfd-schedule`                       | F008、F010                         | 当たっている                   | `E-04-01` の検出条件から配布物のままの Kata を除き、停止範囲を戦略全体に直した（`src/schedule/approach.ts`・`schedule.ts`）                                                |
| `cdfd-uc-register`                    | F008                               | 当たっている                   | 実行サイクルの役割に、審査待ちからの遷移は人間が担うことと、統合後の自動レビューの例外を加えた                                                                             |
| `cdfd-uc-schedule`                    | F006                               | 当たっている                   | 他の章・正本と重なる文を削った。図の説明 1 文は作成ルールが求めるため残した。倍率は再採点で確かめる                                                                        |
| `bdd-exec-event`                      | F002、F003、F005、F006             | 当たっている（同じ原因）       | ファイル名の説明を、task ごとのディレクトリと `<UTC日時>-<乱数>.json` に直した（`src/exec/events.ts`）                                                                     |
| `bdd-routine-definition`              | F003、F005、F007、F008、F013、F014 | 当たっている（同じ原因）       | `lease`・`lease_ttl` の意味と前提、busy・lease のスキップの扱い、流し直し待ちの条件を直した                                                                                |
| `bdd-worktree-branch`                 | F001、F009                         | 当たっている                   | 同期ブランチに routine の lease と日次報告を加え、lease は統合しないと書いた                                                                                               |
| `bdd-worktree-branch`                 | F002、F010                         | 当たっている                   | 旧来の同期ブランチを 0.19.0 で廃止済みと明記した                                                                                                                           |
| `bdd-worktree-branch`                 | F004、F007                         | 当たっている                   | push してよい範囲を project リポジトリと product リポジトリに分けた（`src/git/guarded-push.ts`）                                                                           |
| `bdd-worktree-branch`                 | F006                               | 当たっている                   | 一意なのは同じリポジトリの中だけと明記した。複合キーにする案は新しい設計のため「変えずに残したもの」に書いた                                                               |
| `ccd-project-planning`                | F003                               | 事実を新しく決めないと直せない | 照合先の業務データ辞書が未作成で、確かめずに仮定を外せない                                                                                                                 |
| `stsd-deliverable`                    | F002、F003、F008                   | 当たっている（同じ原因）       | 後継のない運用終了の遷移 `T-05` を図と表に加え、未決事項から外した（ドキュメントメタ情報標準）                                                                             |
| `stsd-register-entry`                 | F005                               | 当たっていない                 | 大きさは 43 の遷移の図・条件と CLI との対応から来ており、削ると許可経路の判定基準が失われる                                                                                |
| `bps-deliverable-evaluation`          | F002、F009                         | 当たっている（同じ原因）       | 評価コンテキストに完了条件を加えた（`src/grade/targets.ts`）                                                                                                               |
| `bps-derived-project-scoped`          | F005                               | 当たっている                   | project を明示しない要求では、登録簿の置き場がない project を除外して続けると書いた（`src/build/build.ts`）                                                                |
| `bps-init-required`                   | F001、F002、F008、F010、F011、F012 | 当たっている（同じ原因）       | 対話の入口の 3 段（担当・入力・書き込むもの・完了・再開）と、受入の行を加えた（`src/init/init.ts`）                                                                        |
| `bps-routine-register-schedule-cycle` | F016                               | 当たっている                   | lease の取得、例外 `E-06`、流し直しの分岐を加えた                                                                                                                          |
| `bps-task-completion`                 | F001、F006                         | 当たっている                   | 適用範囲を Schedule task に限り、登録項目と Job を対象外と書いた                                                                                                           |
| `bps-task-completion`                 | F004、F007、F012                   | 当たっている                   | 照合は PM、完了・差し戻しの判断は PO と分け、成果物の `ready` と差し戻しの記録を出力に加えた                                                                               |
| `bps-task-judgment-integration`       | F003、F011                         | 当たっている                   | 停止時は runner が成否と理由だけを書くと直した                                                                                                                             |
| `bps-task-judgment-integration`       | F004                               | 当たっている                   | 統合先の変更を取り込んだ再開は、成果検証のすべての検査からやり直すと直した                                                                                                 |
| `bps-task-verification`               | F001、F009                         | 当たっている                   | 完了条件と Kata の検証基準を `S-01` の入力に加え、検査で確かめられない条件は `P-11-01` で照合すると書いた                                                                  |
| `bps-task-verification`               | F004、F008、F011                   | 当たっている                   | 適用外の申告を受け入れる条件を、exec設定ガイドの「検証結果の判定」に合わせた                                                                                               |

### 5.2. 同じ箇所で直した minor

| 文書                     | 直した内容                                                                             |
| ------------------------ | -------------------------------------------------------------------------------------- |
| `cdfd-exec-cycle`        | F012（レビュー対象の Job の `P-07-04` の起動条件）、F015（着手の拒否を中断に数えない） |
| `cdfd-routine`           | 実行サイクルから戻る結果の用語を `cdfd-exec-cycle` に合わせた                          |
| `bdd-routine-definition` | F015（状態を更新しないスキップと、完了の印を送れなかった旨は履歴だけに残る）           |
| `bps-task-completion`    | F005・F016・F017（担当の併記）、F008（verdict の正本）、F021（入力名）                 |

### 5.3. 変えずに残したもの

| 対象                                     | 内容                                                                        | 選択肢                                                                 | お勧め                                            |
| ---------------------------------------- | --------------------------------------------------------------------------- | ---------------------------------------------------------------------- | ------------------------------------------------- |
| `ccd-project-planning` の `_ASSUMPTION_` | 照合先の業務データ辞書が未作成                                              | A: 辞書を作って照合する。B: 対応表から未作成の辞書を外す               | A。辞書ができるまで据え置く                       |
| `bdd-worktree-branch` のキー             | `branch_name` だけではリポジトリをまたぐと一意にならない                    | A: リポジトリの項目を加えて複合キーにする。B: 今回の説明のまま据え置く | A。辞書の項目を増やす決定が要る                   |
| `bac-task-completion`（`ready`）         | BAC-02 と共通前提の評価コンテキストが「依存先・Kata」だけで、完了条件がない | A: 完了条件を加える。B: 例示とみなして据え置く                         | A。今のコードは完了条件の変化も再評価の対象にする |
| `cdfd-overview`（対象外の文書）          | 評価結果の置き場に、成果物へ grade を埋め込む説明が残る                     | A: 評価結果の置き場だけにする。B: 据え置く                             | A                                                 |
| `cdfd-project-config`（対象外の文書）    | `P-01-01` は書く前に条件を一組に定めるとし、対話の入口の 3 段と合わない     | A: 対話の経路を加える。B: 一括の経路だけの記述と明記する               | A                                                 |

### 5.4. 残課題

- 直した文書の再採点はオーケストレーターが流す。

## 6. 関連ドキュメント

- [[prj-0001:pjr-tza8-regrade-changed-deliverables]]
- [[cdfd-exec-cycle]]
- [[cdfd-routine]]
- [[stsd-routine-run]]
- [[bac-task-completion]]
- [[specdojo:document-metadata-standard]]
