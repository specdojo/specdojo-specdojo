---
specdojo:
  id: prj-0001:pjr-pz06-reflect-decisions-business-flow-4
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2027-01-02T00:28:41Z"
  completed_at: "2027-01-02T01:17:11Z"
  conclusion: 決定 J-01〜J-07 と残る直しを 4 分野目の文書に反映した
  derived_from:
    - PJR-M6XM
---

# PJR-PZ06 業務の流れの 4 分野目の文書に、決定 J-01〜J-07 を反映する

## 1. 概要

PJR-M6XM の決定を文書に書き、解けた未決の印を消す。承認済みの bds-progress-report に残る古い 2 行も直す

## 2. 入力

- 決定: PJR-M6XM の「回答・結論」の表。案の全文は PJR-8WP9（D-01〜D-14）と PJR-V8PM（J-01〜J-07）の「人が決めること」の表
- 残る直し: PJR-V8PM の N-01・N-02（bds-progress-report）、N-03（bps-parallel-sync-integration）
- cdfd-schedule と D-01〜D-14 は PJR-70QY が直すので触らない。cdfd-overview は P-13 の担当の行だけを直す
- J-07 は PJR-C4YW が、J-05 は PJR-4ZVF が実装を直す。文書には直した後の動きを書く

## 3. 完了条件

- J-01〜J-07 の 1 件ごとに、変えた文書と章、変えなかった場合はその理由が、対応結果の表にある。
- 決定で解けた `_UNDECIDED_`・`_ASSUMPTION_` が、対象の文書から消え、本文の規則・判定例・受入観点・図と説明が決定と合う。決定で解けない印は残し、残した理由が表にある。
- 決めた内容に関わるほかの文書（`stsd-deliverable`・`bac-deprecation`・システム化機能など）に、決定と食い違う記述が無い。読んで変えなかった文書も書いてある。
- `bds-progress-report` の「メモ / 将来課題」の 2 行が、今の状態（`bds-index` がある、Job の定義へ反映済み）と合う。
- 型（`docs/ja/specdojo`）と、文書の `status` は変えていない。決定に無い規則を足していない。足す必要があると分かった点は、残課題に書く。
- `catalog validate` と lint は親の検証で確かめる。

## 4. 作業内容

| No  | 作業                                 | 担当 | 状態 | メモ                                                 |
| --- | ------------------------------------ | ---- | ---- | ---------------------------------------------------- |
| 1   | 決定ごとに関わる文書を洗い出して直す | DEV  | done | J-01〜J-07 を 11 文書とカタログの概要 1 行へ反映した |
| 2   | 残る直しを直す                       | DEV  | done | N-01〜N-03 を直した                                  |

## 5. 対応結果

### 5.1. 決定ごとの反映

| ID   | 変えた文書と章                                                                                                                                                                                                                  | 変えなかった文書と理由                                                                                                                                                                                |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| J-01 | `bps-deprecation-storage`（前提条件、処理 `S-01`、例外 `E-03`、受入観点、未決事項）、`cdfd-deprecation`（未決事項）、`bac-deprecation`（実装との対応の表、BAC-04 に C-22 を追加、BAC-05、メモ）                                 | `cdfd-deprecation` の `E-13-07`、`stsd-deliverable`、`sf-index` の `SF-DEPR-01` は、もとから警告だけで続けると書いている                                                                              |
| J-02 | `cdfd-deprecation`（`P-13-01` の主な担当、図の人と `P-13-01` の枠）、`cdfd-overview`（`P-13` の主な担当の行だけ）、`bps-deprecation-process`（`S-05` の担当に起票と管理の PM を足す、未決事項）、`bac-deprecation`（PM の役割） | `cdfd-orchestrator`・`bes-index` は `P-13` の担当を書いていない                                                                                                                                       |
| J-03 | `br-deprecation-route-selection`（変更の種類、表の後の文、判定例 16、メモ）                                                                                                                                                     | `bps-deprecation-process`・`stsd-deliverable` は、切り出しにも改訂と再定義の基準にも触れていない                                                                                                      |
| J-04 | `br-branch-integration-direction`（対象外、`R-04`、判定例 5、出力、`E-02`、メモ）、成果物カタログ `dct-business-model-br`（同書の `overview`）                                                                                  | `bps-parallel-sync-integration` の同書への参照は、決定と合う                                                                                                                                          |
| J-05 | `bps-reporting-monitoring-detection`（処理の後の文）、`bac-reporting`（システムの支えの表、集計の表示の未決の範囲）                                                                                                             | `cdfd-schedule` は PJR-70QY が直す。`bps-reporting-consistency-delegation`・`bps-reporting-conditional`・`sf-index` に食い違う記述は無い                                                              |
| J-06 | `bps-parallel-main-promotion`（概要に ID を残す決定を書き、未決事項の章を外す）、`bps-parallel-sync-integration`（対象外、未決事項の昇格の行）                                                                                  | 報告の 3 文書には ID と名称の食い違いの記述も未決も無い                                                                                                                                               |
| J-07 | `bps-parallel-sync-integration`（`T-02` の後の文、受入観点、未決事項）                                                                                                                                                          | 同書の `E-03`、`bps-task-verification`、`bps-task-judgment-integration`、`bac-task-execution`、`sf-task-execution` は、取り込んだら検査を流し直すと書いており、そのまま合う。ガイドは PJR-C4YW が直す |

`cdfd-overview` の図に `P-13` と登録簿の線は足していない。この項目で直す範囲が担当の行だけのためである。

### 5.2. 残る直し

- N-01・N-02: `bds-progress-report` の「メモ / 将来課題」の 2 行を、`bds-index` が作成済みであることと、`job-weekly-report` の定義へ反映済みであることに合わせた。後者は今の定義の `task.agent`・`task.review`・`task.description` で確かめた。
- N-03: J-07 の反映で、`bps-parallel-sync-integration` の `T-02` が schedule のタスクも含むようになり、`E-03` は変えずに合う。

### 5.3. 残した未決の印

決定で解けた印は、`bps-deprecation-storage`・`cdfd-deprecation`・`bps-deprecation-process`・`br-deprecation-route-selection`・`br-branch-integration-direction`・`bps-parallel-main-promotion`・`bac-deprecation` で 1 つずつ、`bps-parallel-sync-integration` で 2 つ消した。対象の文書に `_ASSUMPTION_` は無かった。次の印は J-01〜J-07 では解けないため残した。

| 文書                                 | 残した論点                                                                        | 理由                                                         |
| ------------------------------------ | --------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| `bps-deprecation-storage`            | 保管の要求に当たる業務イベント、保管後の削除・復元の方針                          | 決定の対象外                                                 |
| `cdfd-deprecation`                   | カタログ更新の失敗時に文書を自動で戻すか                                          | 決定の対象外                                                 |
| `bps-deprecation-process`            | 非推奨化の反映を確かめる仕組み                                                    | 決定の対象外                                                 |
| `br-deprecation-route-selection`     | 下書きを削除するときのカタログと参照元の扱い                                      | 決定の対象外。D-15 により、この印だけでは `ready` を妨げない |
| `bps-parallel-sync-integration`      | カタログの `overview` に同期の範囲を書くか                                        | J-06 は ID を変えないことだけを決めた                        |
| `bps-reporting-monitoring-detection` | 入力の同じ時点への固定、停滞の検知の置き場                                        | J-05 とは別の論点。J-05 の差は未決の行でなく本文にあった     |
| `bac-deprecation`                    | 下書きの削除、別リポジトリの保管の完了、自動の取り消し、探索から外れる確認の 4 点 | 決定の対象外                                                 |
| `bac-reporting`                      | 7 点。集計の表示は、要対応のほかの章に範囲を狭めて残した                          | J-05 は要対応の記録だけを決めた                              |
| `stsd-deliverable`                   | 3 点                                                                              | 決定の対象外                                                 |

### 5.4. 判断したこと

- `br-deprecation-route-selection` の承認の条件の段落を消した。切り出しの解釈は J-03 で確認が済み、残る未決の扱いは D-15 で型ごとの決まりに従うためである。同書の「、、」の誤字も直した。
- `bac-deprecation` の「根拠の BPS 2 件は `draft`」は、`bps-deprecation-process` が `ready` になって古いため、状態を書かない文にした。
- カタログの `overview` は J-04 と食い違っていたため直した。

### 5.5. 残課題

- J-05 と J-07 は直した後の動きを書いた。PJR-4ZVF と PJR-C4YW が入るまで、実装とは食い違う。
- `bds-progress-report` の残る確認（過ぎた週で 1 回流し、review の判定と統合を確かめる）には登録項目が無い。PJR-9QKS は完了しているため、起票するか PJR-3TMC に含めるかを PM が決める。
- `bps-parallel-sync-integration` に残る未決は「PJR-AK5V の照合で決める」と書くが、PJR-AK5V は完了している。決める人と時機を決め直す必要がある。

### 5.6. 検証

型（`docs/ja/specdojo`）と文書の `status` は変えていない。整形・履歴リンク・カタログの検査は executor の報告に、lint は親の検証に記録する。

### 5.9. 確かめ（specdojo-orchestrator、2027-01-02）

- 決定ごとの表・差分を読み、型と `status` を変えていないこと、親の検証の合格を確かめた。中身は PJR-50ZM で Fable が見直す。
- 変更は cli の `feature/business-flow-decisions` にあり、見直しの前に `develop` へ取り込む。

## 6. 関連ドキュメント

- 根拠: [[prj-0001:pjr-m6xm-business-flow-decisions-2|PJR-M6XM]]、[[prj-0001:pjr-v8pm-fable-recheck-business-flow-4|PJR-V8PM]]
- 実装の直し: [[prj-0001:pjr-c4yw-revalidate-on-integration-retry|PJR-C4YW]]、[[prj-0001:pjr-4zvf-dashboard-show-unreadable-records|PJR-4ZVF]]
- 並行する文書の直し: [[prj-0001:pjr-70qy-reflect-decisions-business-flow-2-3|PJR-70QY]]
