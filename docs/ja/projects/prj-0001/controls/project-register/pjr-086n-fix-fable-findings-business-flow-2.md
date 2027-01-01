---
specdojo:
  id: prj-0001:pjr-086n-fix-fable-findings-business-flow-2
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2027-01-01T14:08:26Z"
  completed_at: "2027-01-01T14:34:42Z"
  conclusion: 14 文書の指摘 18 件をすべて直した。承認済みの bac-task-completion の 3 点は indie の確認に回す
  derived_from:
    - PJR-BDBK
---

# PJR-086N 実行・評価・対話の入口の 14 文書を、Fable の指摘どおりに直す

## 1. 概要

PJR-BDBK の指摘 F-01〜F-18 を直す。人が決めること（J-01〜J-08）は変えない

## 2. 入力

- PJR-BDBK の対応結果の「指摘」の表（F-01〜F-18）と「文書どうしの食い違いと、正しいとする側」
- J-01〜J-08 は indie がこれから決める。F-03 は今の実装・CDFD・BR に合わせて BPS を直し、br-review-verdict の U-03 は未決のまま残す。F-04 は事実の文と例外を直し、未決は閉じない。F-10 は J-03 に当たるので直さず、未決の印を付けて当面の扱いに今の実装（実行中に検知する）を書く
- 済んだ cdfd-overview の P-11 の括弧書き（F-06 と同じ点）も直す
- 判定の無いレビューの扱いは PJR-R9C2 で扱う。文書は変えない

## 3. 完了条件

- F-01〜F-18 の 1 件ごとに、直した文書と章、または直さなかった理由が対応結果の表にある。
- 直した内容が、指摘の根拠の文書と `src/` の実装に合っている。指摘が誤りだと分かったときは直さず、根拠を書いてある。
- 人の確定のタスク（F-01・F-02・F-04）の記述が、`cdfd-exec-cycle`・`bps-task-completion`・`stsd-task-execution` でそろっている。
- 図（D2）と、図の説明の番号・表の行が一致している。
- 直した内容と同じことを書いているほかの文書で、新しい食い違いを作っていない。
- J-01〜J-08 に当たる点は、決めずに残してある。
- 対象の文書の `status` は変えていない。`catalog validate` と lint は親の検証で確かめる。

## 4. 作業内容

| No  | 作業                     | 担当 | 状態 | メモ                                                                       |
| --- | ------------------------ | ---- | ---- | -------------------------------------------------------------------------- |
| 1   | F-01〜F-05（重い）を直す | DEV  | done | 5 件とも直した。J-01・J-02 に当たる未決は残した                            |
| 2   | F-06〜F-18（軽い）を直す | DEV  | done | 12 件を直した。F-10 は J-03 に当たるため、未決の印と当面の扱いだけを足した |

## 5. 対応結果

### 5.1. 指摘ごとの結果

誤りだと分かった指摘は無かった。根拠の欄は、直すときに照らした実装か文書である。

| ID   | 直した文書と章                                                                                                                                              | 直した内容                                                                                                                                                                                         | 照らした根拠                                                                                                  |
| ---- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| F-01 | `bps-task-completion` の概要・処理（`S-03`）・出力・検証・受入観点                                                                                          | PO の判断を人の確定のタスクの result に書き、承認なら完了、差し戻しなら完了を拒否して中断を記録すると書いた。`finalize.require_approval` の有無による差も書いた                                    | `stsd-task-execution` の `T-06` の共通条件、`src/exec/finalize-gate.ts`                                       |
| F-02 | `bps-task-completion` の概要（終了点）・処理・出力・例外（`E-03`）・検証・受入観点                                                                          | 未充足の後に PO の判断へ進むのは、後ろに人の確定のタスクがあるときだけとし、無ければ runner が review を中断にすると書いた                                                                         | `src/exec/review-completion.ts`、`br-execution-result-judgment` の `R-02`                                     |
| F-03 | `bps-task-completion` のトリガー・前提条件・例外（`E-01`・`E-02`）・検証・受入観点、`br-review-verdict` のメモ（`U-03`）                                    | runner が review の前に評価を合計 3 回まで試し、最新にならなければ review を始めて保留の verdict を残し、中断にすると直した。`U-03` は、BPS を直して古くなった事実の文だけを直し、未決のまま残した | `src/review/grade.ts`（`REVIEW_GRADE_MAX_ATTEMPTS`）、`src/exec/review-completion.ts`                         |
| F-04 | `cdfd-exec-cycle` のプロセス領域（`P-11-02`・対象別の適用）・概念データフロー（タスク完了と差し戻しの図と説明）・状態遷移の参照・主要例外・未決事項         | 人の確定のタスクの完了・中断を足し、人の確定が無い未充足の例外を `E-11-04` として足した。未決事項は事実の文を直し、閉じていない                                                                    | `stsd-task-execution` の `T-06`・`T-13`・`T-14`、`src/exec/finalize-gate.ts`、`src/exec/review-completion.ts` |
| F-05 | `bps-task-judgment-integration` の概要（終了点）・処理（`S-02`・`S-05`）・出力・例外（`E-04` を追加）・検証・受入観点                                       | レビュー対象の Job は、統合前の review の verdict が受け入れられるときだけ統合し、そうでなければ作業場所を残して待機とすると書いた                                                                 | `src/exec/run/job.ts`（`acceptsJobReview`）                                                                   |
| F-06 | `cdfd-exec-cycle` のプロセス領域（`P-11-01`）・データストア・タスク完了の図の説明、`bes-index` の業務イベント一覧、`cdfd-overview` のプロセス領域（`P-11`） | Schedule task の照合材料に、実行計画と先行する edit の result・検証結果を足した                                                                                                                    | `bps-task-completion` の入力、review の共通規約                                                               |
| F-07 | `bps-deliverable-evaluation` の概要・トリガー・入力・出力                                                                                                   | 評価要求の発生元を、人間の参加者または実行サイクルとし、review の時点は runner とした。`T-02` の開始条件に評価コンテキストの変化の未反映も足した                                                   | `bes-index` の `bes-evaluation-requested`、`src/review/grade.ts`                                              |
| F-08 | `bps-task-completion` の例外（`E-04` を追加）・検証・受入観点                                                                                               | 完了したタスクの差し戻しを拒否する条件を足した                                                                                                                                                     | `cdfd-exec-cycle` の `E-11-03`、`stsd-task-execution` の `T-13`・`T-14`                                       |
| F-09 | `bps-task-selection-preparation` の処理（`S-01`）・検証・受入観点                                                                                           | 選んだ対象は着手の記録で確かめ、状態を追跡しない実行では残らないと直した                                                                                                                           | `bes-task-ready-selected`（選択と着手の区別）                                                                 |
| F-10 | `bps-task-selection-preparation` の処理（`S-03`）・例外（`E-01`）・未決事項                                                                                 | J-03 に当たるため決めていない。未決の印を足し、当面の扱いに今の実装（実行中に検知する）を書き、`S-03`・`E-01` からそこを指した                                                                     | `br-actor-assignment` のメモ、`bps-task-edit` の `E-03`                                                       |
| F-11 | `bps-task-edit` の処理（`S-04`）・例外（`E-02`）・検証・受入観点                                                                                            | 変更が要る対象に変更が無い、権限の拒否、approach の必須項目の欠落を、止める条件に足した                                                                                                            | `cdfd-exec-cycle` の `E-07-04`、`src/exec/executor-outcome-checks.ts`、`src/exec/evidence.ts`                 |
| F-12 | `bps-task-edit` の処理・未決事項（章を削除）                                                                                                                | 作業と記録の担当の両方が指名された Job だけ 2 段に分かれ、ほかは単一の agent が受け持つと書いた                                                                                                    | `src/exec/run/job.ts`                                                                                         |
| F-13 | `bps-task-verification` の未決事項（章を削除）                                                                                                              | 前提が古い未決を消した                                                                                                                                                                             | `dct-business-model-br.yaml` の `br-review-verdict` の `depends_on`                                           |
| F-14 | `bes-index` の個別仕様への詳細化・未決事項                                                                                                                  | 「未作成」を参照に直し、`bes-task-ready-selected` の制限を、同書に実在する章の名前で指した                                                                                                         | `bes-derived-content-requested`、`bes-task-ready-selected`                                                    |
| F-15 | `cdfd-orchestrator` の概念データフロー・個別プロセス主要入出力                                                                                              | 図の番号を 1〜33 の順に振り直し、自動運転の結果を起動元へ返す線（30）を足し、説明の番号を合わせた                                                                                                  | 同書の `P-14-03`・`E-14-04`                                                                                   |
| F-16 | `cdfd-orchestrator` のプロセス領域                                                                                                                          | `P-14-01` の起動条件と、全体概要の 2 つの起点イベントの対応を足した                                                                                                                                | `cdfd-overview` の `P-14`、`bes-index` の `bes-cycle-arrived`                                                 |
| F-17 | `br-task-selection-strategy` の概要・着手タスクの決定                                                                                                       | 「単発の着手」を「自動（次の 1 件の選択）」に直し、候補の絞り込みの委ね先を実行受入の `S-01` にした                                                                                                | `bes-task-ready-selected` の起点区分                                                                          |
| F-18 | `bps-task-completion`・`bps-deliverable-evaluation` の frontmatter・概要・トリガー                                                                          | `based_on` を成果物カタログの `depends_on` にそろえ、「実行サイクルの」と書き、業務イベントの ID を足した                                                                                          | `dct-business-model-bps.yaml`、ほかの 4 つの BPS                                                              |

### 5.2. 合わせて直した文書

`bac-task-completion`（`status` は `ready` のまま）は、F-02・F-03・F-07 と同じ事実を直す前の内容で書いていた。新しい食い違いを残さないため、次の 3 点だけを合わせた。判定例と期待する件数は変えていない。

- BAC-01・BAC-07: 評価要求の発生元を Orchestrator に限る語を外した。
- BAC-06: 人の確定のタスクが無い未充足では、review の中断と理由が残ると足した。
- BAC-07: 保留の verdict を、完了可否の verdict の確定に数えないと足した。

### 5.3. 残したものと確認事項

- J-01〜J-08 は決めていない。`br-review-verdict` の `U-01`〜`U-05`、`br-actor-assignment`・`br-execution-result-judgment` の未決、`cdfd-orchestrator` の定時の起動の主体、`bes-index` の確定の前提は残っている。
- _ASSUMPTION_: F-16 で、プロジェクトの開始に当たらない対話の開始を、「PDCA の各サイクルが到来した」のうち条件の成立による到来とした。全体概要が `P-14` の起点を 2 つに限るためである。違う読み方をするときは `cdfd-orchestrator` の対応の文を直す。
- _ASSUMPTION_: F-05 の `E-04` の再開条件（同じ実行機会の実行指示のやり直し）は、`src/exec/run/job.ts` が残した作業場所を使い直す処理から読んだ。実際に動かして確かめてはいない。
- `bac-task-completion` は承認済みの文書なので、上の 3 点を人が確かめる。
- 判定の無いレビューの扱いは PJR-R9C2 に任せ、文書を変えていない。
- 対象の文書の `status` は変えていない。

### 5.4. 確かめと取り込み（specdojo-orchestrator、2027-01-01）

- F-01〜F-18 の結果の表を読み、F-02・F-03・F-05 は `src/exec/review-completion.ts`・`src/review/grade.ts`・`src/exec/run/job.ts` で合うことを見た。`status` の変更は差分に無い。
- 変更は cli の `develop` に入っている（GitHub へは未送信）。
- 承認済みの `bac-task-completion` に入れた 3 点と、2 つの仮説は、Fable の見直しと indie の確認に回す。

## 6. 関連ドキュメント

- 根拠: [[prj-0001:pjr-bdbk-fable-review-business-flow-2]]、[[stsd-task-execution]]、[[bes-task-ready-selected]]、[[bes-derived-content-requested]]
- 直した文書: [[cdfd-overview]]、[[cdfd-exec-cycle]]、[[cdfd-orchestrator]]、[[bes-index]]、[[bps-task-selection-preparation]]、[[bps-task-edit]]、[[bps-task-verification]]、[[bps-task-judgment-integration]]、[[bps-task-completion]]、[[bps-deliverable-evaluation]]、[[br-task-selection-strategy]]、[[br-review-verdict]]、[[bac-task-completion]]
