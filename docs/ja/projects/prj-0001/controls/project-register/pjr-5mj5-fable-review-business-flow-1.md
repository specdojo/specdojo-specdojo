---
specdojo:
  id: prj-0001:pjr-5mj5-fable-review-business-flow-1
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: QE
  registered_at: "2027-01-01T11:48:40Z"
  completed_at: "2027-01-01T12:54:38Z"
  conclusion: 12 文書をレビューした。合格 2、直せば合格 8、確定できない 2。指摘 14 件（重い 6、軽い 8）と、人が決めること 7 件を出した
  derived_from:
    - PJR-2F91
  read_only: true
---

# PJR-5MJ5 業務の流れ（登録簿・初期化・設定の変更）の 12 文書を Fable でレビューする

## 1. 概要

分野ごとのレビューの最初の試し。関係する 12 文書をまとめて読み、食い違い・誤り・抜けを指摘にする。文書は変えない

## 2. 入力

- 対象: `cdfd-overview`・`cdfd-register`・`cdfd-uc-register`・`cdfd-project-config`・`bps-register-required`・`bps-register-response`・`bps-register-resume-audit`・`bps-init-required`・`bps-init-optional`・`bps-config-change-evaluation`・`bps-config-change-proposal-approval`・`bps-config-change-apply-verify`（specdojo-cli の `docs/ja/product/010-business-specs/`）
- 見る順: 根拠の文書（CDFD）から、それを詳しくする文書（BPS）へ。上位の根拠は prj-0001 のプロジェクト概要・成功基準と受入条件、動きの根拠は specdojo-cli の `src/`
- 採点で見つけにくい、文書どうし・実装との食い違いを重く見る。型の書式や言い回しは採点で見ているので、読み手が誤る場合だけ指摘する

## 3. 完了条件

- 12 文書をすべて読み、文書ごとに「合格」「直せば合格」「確定できない」のどれかと、その理由が対応結果に書いてある。
- 指摘は、文書・章・何が誤りか・根拠（相手の文書と章、または `src/` のファイル）・直し方・重さ（重い・軽い）を 1 行にまとめた表で、対応結果に書いてある。根拠を示せない指摘は書いていない。
- 文書どうしの食い違いは、どちらを正しいとするかと、その理由が書いてある。人が決めることは「判断が要る」と分けてある。
- `ready` にした後に困る未決の印が残っていないかが、文書ごとに書いてある。
- 対象の文書と、その `status` は変えていない。

## 4. 作業内容

| No  | 作業                                | 担当 | 状態 | メモ                                                                                                       |
| --- | ----------------------------------- | ---- | ---- | ---------------------------------------------------------------------------------------------------------- |
| 1   | 12 文書と根拠を読み、指摘をまとめる | QE   | done | 12 文書を全文読み、指摘 14 件（重い 6、軽い 8）と判断が要ること 7 件を対応結果に書いた。文書は変えていない |

## 5. 対応結果

### 5.1. 実施内容

- 12 文書を、CDFD 4 件から BPS 8 件の順に全文読んだ。
- 相手の文書として、specdojo-cli の `cdfd-exec-cycle`・`cdfd-routine`・`cdfd-orchestrator`・`stsd-register-entry`・`stsd-job-run`・`stsd-task-execution`・`bes-index`・`sf-index` の該当箇所を確かめた。
- 動きの根拠として、specdojo-cli の `src/init/init.ts`・`src/init/exec-settings.ts`・`src/exec/handoff.ts`・`src/exec/agent-protected-config.ts`・`src/exec/register.ts`・`src/exec/run/register-core.ts`・`src/exec/run/register-post-review.ts`・`src/register/transition-commands.ts`・`src/update/run.ts`・`src/shared/specdojo-config-commands.ts`・`src/project/command.ts` の該当箇所を確かめた。
- 上位の根拠として、プロジェクト概要と、成功基準と受入条件を確かめた。12 文書と食い違う記述は見つからなかった。関係するのは、プロジェクト概要の「主要判断、公開可否は人間が責任を持つ」だけで、「判断が要ること」の J-05 に書いた。
- 型の書式と言い回しは見ていない。指摘は、文書どうし・実装との食い違いと、読み手が誤る箇所に絞った。

### 5.2. 文書ごとの判定

| 文書                                    | 判定         | 理由                                                                                                                                  |
| --------------------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------- |
| [[cdfd-overview]]                       | 直せば合格   | 詳細 CDFD と合う。プロジェクト構成の構築・管理から出る受け渡しの一部が図に無い（F-08）だけである                                      |
| [[cdfd-register]]                       | 直せば合格   | routine 系から届く要求の受け口が無い（F-01）。ほかの遷移・例外は STSD と実装に合う                                                    |
| [[cdfd-uc-register]]                    | 直せば合格   | 登録項目の実行計画を誰が作るかが抜けている（F-06）。状態の正本の参照先が 1 つ合わない（F-07）                                         |
| [[cdfd-project-config]]                 | 直せば合格   | 実装が止めない条件を例外に載せている（F-02）。再開の遷移の参照先が実装の経路と合わない（F-03）。軽い食い違いが 3 件ある（F-09〜F-11） |
| [[bps-register-required]]               | 直せば合格   | 流れは CDFD と実装に合う。プロセス名と、名簿で確かめられない場合の例外の対応が合わない（F-12）                                        |
| [[bps-register-response]]               | 確定できない | 記述は実装に合うが、`S-02`〜`S-04` をこの文書に置くかどうかが未決（同書の `U-02`）で、文書の範囲が決まっていない（J-01）              |
| [[bps-register-resume-audit]]           | 直せば合格   | 中断した実行の再開を `P-02-04` に対応付けており、CDFD と合わない（F-04）。監査と ID 復旧の置き場は未決（J-01）                        |
| [[bps-init-required]]                   | 合格         | 段・コマンド・既定値・ID の形式は実装に合う。整合の規則の範囲だけ判断が要る（J-04）                                                   |
| [[bps-init-optional]]                   | 確定できない | 記述は実装に合うが、`E-01` を止めるか続けるかが未決（同書の `U-01`）で、受入観点「失敗と再開」を判定できない（J-02）                  |
| [[bps-config-change-evaluation]]        | 直せば合格   | `S-04` が、保護されていない設定を agent のタスクで変えてよいと読める（F-05）                                                          |
| [[bps-config-change-proposal-approval]] | 合格         | CDFD・実装と合う。入力の食い違いは CDFD の側を直す（F-10）。未決 3 件は当面の扱いが書いてある                                         |
| [[bps-config-change-apply-verify]]      | 直せば合格   | 申し送りの適用の対象が登録項目の実行に限られることが書かれていない（F-03）。例外の条件と担当が CDFD・実装と合わない（F-13）           |

### 5.3. 指摘

文書どうしの食い違いは、「直し方」の先頭に、正しいとする側とその理由を書いた。

| ID   | 文書                                                    | 章                                                          | 何が誤りか                                                                                                                                  | 根拠                                                                                                                                                                                                                     | 直し方                                                                                                                                                                          | 重さ |
| ---- | ------------------------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---- |
| F-01 | `cdfd-register`                                         | プロセス領域、概念データフロー、グループ外への委譲          | routine 系から届く「操作の要求」と「Job の実行要求」（期限の確認、承認済み項目の対応）を受けるプロセス・線・委譲の行が無い                  | `cdfd-overview`「PDCA のプロセスとデータの関係」の routine 系と register 系の間の線、`cdfd-routine`「グループ外への委譲」の `cdfd-register` の行                                                                         | 正は全体概要と `cdfd-routine`（2 文書が一致する）。`cdfd-register` に受け口と「操作の結果」の戻しを足す。`bps-register-required` のトリガーに要るかも確かめる                   | 重い |
| F-02 | `cdfd-project-config`                                   | 主要例外（`E-01-04`）                                       | 選んだ provider の原本に executor・reporter の定義が無いと止める、と書いている。実装は止めずに続ける                                        | `src/init/exec-settings.ts` の `newExecDefaults`（組を作れない provider を割り当てから省くだけ）、`bps-init-optional`「未決事項」の `U-01`                                                                               | 正は実装と BPS（BPS は実装を確かめ直している）。CDFD はこの条件を `E-01-04` から外し、未決事項に `U-01` と同じ論点を載せる。止めるか続けるかは J-02                             | 重い |
| F-03 | `cdfd-project-config`、`bps-config-change-apply-verify` | 状態遷移の参照（CDFD）、概要の経路の表・前提条件（BPS）     | 止まった実行の再開の遷移を `stsd-task-execution` だけに置く。申し送りの適用は登録項目の実行だけが対象で、待機を確かめる相手も登録項目である | `src/exec/handoff.ts` の `applyRegisterProtectionHandoff`（登録項目の `status` が `waiting` でなければ拒む）、`stsd-task-execution`「適用範囲」（スケジュール帳票のタスク）、`stsd-register-entry` の `T-06`             | 正は実装。CDFD は `stsd-register-entry` の `T-06` を参照に足す。BPS は「申し送りの適用」の対象を登録項目の実行と書き、schedule のタスクで止まった場合は手作業の反映になると書く | 重い |
| F-04 | `bps-register-resume-audit`                             | 処理（`S-04`）                                              | 中断した実行の再開（待機中から対応中、runner が記帳）まで `P-02-04` に対応付けている                                                        | `cdfd-register`「プロセス領域」の `P-02-04`（実行サイクルを経ない終了と、終えた項目の再評価）、「状態遷移の参照」（`P-02-04` の遷移に `T-06` は無く、着手・待機は `cdfd-exec-cycle`）                                    | 正は CDFD（STSD とも合う）。`S-04` を、終了済み項目の再開（`P-02-04`）と、中断した実行の再開（実行サイクルへの委譲。CDFD プロセスは対応付けない）に分ける                       | 重い |
| F-05 | `bps-config-change-evaluation`                          | 処理（`S-04`）                                              | 「保護されていないプロジェクト層の設定もタスクとして変更する」と書き、agent のタスクで反映してよいと読める                                  | `cdfd-project-config` の `P-12-04`（実行の外で、人・対話型 Orchestrator が反映）、`bps-config-change-apply-verify`「前提条件」、`src/exec/agent-protected-config.ts`（`docs/` 配下の名簿・ロール定義は保護の対象に無い） | 正は CDFD。`S-04` を「実行の外で反映する」に直す。名簿・ロール定義・レビュー観点は保護機構が止めないため、規則だけで守ることも書く                                              | 重い |
| F-06 | `cdfd-uc-register`                                      | データストア（実行計画 / plan）、起票から完了記録まで       | 登録項目の実行計画を誰がいつ作るかが無い。実行計画は `P-04` が作るとだけ書いている                                                          | `src/exec/run/register-core.ts`（実行の開始時に `generateRegisterPlan` で個票から作る）、`cdfd-exec-cycle`「データストア」（実行サイクルが書くのは Job 計画だけ）、`cdfd-overview` の保管先 `runs/register/`             | 正は実装。`cdfd-uc-register` に、登録項目の plan は着手時に個票から作ると足す。`cdfd-exec-cycle`（対象外の文書）の `P-07-01` の出力にも同じ記述が要る                           | 重い |
| F-07 | `cdfd-uc-register`                                      | 適用範囲                                                    | 実行記録の状態の正本に `stsd-job-run` を挙げている                                                                                          | `stsd-job-run`「適用範囲」（Job 定義と冪等キーで識別される job run だけ）                                                                                                                                                | 登録項目の対応の状態は `stsd-register-entry` で足りる。`stsd-job-run` を外すか、Job 経由の場合だけと限る                                                                        | 軽い |
| F-08 | `cdfd-overview`                                         | 概念データフロー（PDCA のプロセスとデータの関係）           | プロジェクト構成の構築・管理から出る、実行サイクルへの再開要求、register 系への最初の起票の案内、登録簿の初期ビューが無い                   | `cdfd-project-config`「概念データフロー」の `P-01` の 8・20、`P-12` の 20                                                                                                                                                | 正は `cdfd-project-config`（詳細の側が具体的で、実装とも合う）。全体概要の図に線を足すか、図の後の文に省いた受け渡しを書く                                                      | 軽い |
| F-09 | `cdfd-project-config`                                   | 主要例外（`E-01-01`）                                       | ID の形式を「`prj-` と数字」と書く。Git hook なしの main 保護を不整合に挙げるが、適用範囲は Git hook を対象外にしている                     | `src/init/init.ts`（`prj-` と 4 桁以上の数字だけを通す。`--protect-main` は lefthook が無いと止める）、`bps-init-required` の `E-01`・`S-02`                                                                             | ID は BPS と実装が正で、「4 桁以上の数字」に直す。main 保護の条件をどちらの文書に書くかは J-04                                                                                  | 軽い |
| F-10 | `cdfd-project-config`                                   | 概念データフロー（`P-12`）、個別プロセス主要入出力          | `P-12-01` が Kata（保護された設定の範囲、配置と版）を、`P-12-02` が稼働構成と実行記録（申し送り）を読む線とデータストアが無い               | `bps-config-change-evaluation`「入力」、`bps-config-change-proposal-approval`「入力」、`src/exec/handoff.ts`（提案差分を最新の result から読む）                                                                         | 正は BPS と実装。CDFD に読む線とデータストアを足す                                                                                                                              | 軽い |
| F-11 | `cdfd-project-config`                                   | プロセス領域（段の表）、個別プロセス主要入出力（`P-01-02`） | `P-01-02` が置くロール定義と文書検査の設定が無い                                                                                            | `bps-init-required` の `S-03` と「対話の入口と一括設定」の段 3                                                                                                                                                           | 正は BPS（実装を 2027-01-01 に確かめている）。CDFD の出力と段 3 に足す                                                                                                          | 軽い |
| F-12 | `bps-register-required`                                 | 概要、前提条件、例外・代替経路                              | `P-02-04` を「決定・終了の判断」と呼ぶ。記録者を名簿で確かめられない場合を `E-01` とするが、`E-01` の検出条件と対象ステップに無い           | `cdfd-register` の `P-02-04`（終了・再開判断）と `E-02-09`（全プロセスで書き込まない）                                                                                                                                   | 正は CDFD。名称を合わせ、名簿の条件を例外の検出条件と対象ステップ（`S-02`〜`S-06`）に足す                                                                                       | 軽い |
| F-13 | `bps-config-change-apply-verify`                        | 例外・代替経路（`E-01`）、処理（`S-04`）                    | 版の更新の失敗（依存の宣言・導入が無い、更新コマンドの失敗）と、値を伏せた差分の拒否が無い。`S-04` の担当が PM である                       | `cdfd-project-config` の `E-12-04`・`P-12-05`（人・対話型 Orchestrator、管理責任 ARC）、`src/update/run.ts`（宣言・導入が無いと止める）、`src/exec/handoff.ts`（伏せた値を含む差分は適用しない）                         | 正は CDFD と実装。`E-01` に条件を足す。`S-04` の担当は CDFD に合わせるか、CDFD に PM を足すかを決める                                                                           | 軽い |
| F-14 | `bps-register-response`                                 | 未決事項                                                    | 未決の番号が `U-02` だけで `U-01` が無く、`bps-register-resume-audit` の `U-02` と同じ論点かどうかが読み取れない                            | 同書「未決事項」、`bps-register-resume-audit`「未決事項」（`U-01`・`U-02`）                                                                                                                                              | 番号を `U-01` に直すか、2 文書で共通の論点であることを書く                                                                                                                      | 軽い |

### 5.4. 判断が要ること

人が決めることを、指摘と分けて示す。

| ID   | 決めること                                                                                                                                                                | 関係する文書                                                                                 | 決める人 |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------- |
| J-01 | 対応結果の記録（`S-02`〜`S-04`）と、履歴の監査・ID の復旧を、register 系の BPS に残すか実行サイクルの BPS へ移すか。残すなら CDFD の `P-02` にプロセスを足すか            | `bps-register-response`、`bps-register-resume-audit`、`cdfd-register`                        | BA、ARC  |
| J-02 | provider の原本に executor・reporter の定義が無いとき、初期化を止めるか続けるか                                                                                           | `bps-init-optional`、`cdfd-project-config`                                                   | ARC      |
| J-03 | 守りを弱める変更のほかの構成案を承認するロール、承認の記録の場所、変更要求が成立する時点                                                                                  | `cdfd-project-config`、`bps-config-change-evaluation`、`bps-config-change-proposal-approval` | PO       |
| J-04 | 開発環境の条件（Git hook と main 保護、Dev Container の指定）の整合を、初期化の文書の範囲に入れるか。実装は書き込む前に止めるが、CDFD と BPS は開発環境を対象外にしている | `cdfd-project-config`、`bps-init-required`                                                   | ARC      |
| J-05 | 統合後の自動レビューで runner が todo・issue を完了にする例外を、全体概要の「承認は人間が責任を持つ」に書き添えるか。`cdfd-uc-register` と STSD には書いてある            | `cdfd-overview`、`cdfd-uc-register`                                                          | PO       |
| J-06 | type 別の終了先を記録時に制限するか（STSD の `M-01`）                                                                                                                     | `cdfd-register`                                                                              | PM       |
| J-07 | 反映後の検証が失敗したときに戻すか、層ごとの既定の検証、agent を起動して確かめる検証の要否、ID が重複したときに移す対象、「プロジェクトの追加」に当てるプロセス ID        | `cdfd-project-config`、`bps-config-change-apply-verify`、`bps-register-resume-audit`         | ARC、PM  |

### 5.5. 未決の印

`ready` にした後に困るかどうかを、文書ごとに示す。印は `_UNDECIDED_` だけで、`_TODO_`・`_ASSUMPTION_`・`_CONTEXT_` はどの文書にも無い。

| 文書                                  | 印の数 | `ready` の後に困るか                                                                                                                                            |
| ------------------------------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `cdfd-overview`                       | 0      | 困らない                                                                                                                                                        |
| `cdfd-register`                       | 1      | 困らない。現行の動き（制限しない）が書いてあり、決定時期も STSD の `M-01` に合わせてある（J-06）                                                                |
| `cdfd-uc-register`                    | 0      | 困らない                                                                                                                                                        |
| `cdfd-project-config`                 | 3      | 困る。承認するロールが無いと `P-12-03` と `E-12-03` の受入を判定できない（J-03）。印の無い F-02 も未決に当たる。残る 2 件は当面の扱いが無く、書き足すと困らない |
| `bps-register-required`               | 0      | 困らない                                                                                                                                                        |
| `bps-register-response`               | 1      | 困る。`S-02`〜`S-04` の置き場が決まるまで、文書の範囲と CDFD との対応が変わり得る（J-01）                                                                       |
| `bps-register-resume-audit`           | 2      | 困る。`U-02` は `bps-register-response` と同じ理由で困る（J-01）。`U-01` は当面の扱い（一意に選べるまで変えない）が書いてあり、困らない                         |
| `bps-init-required`                   | 0      | 困らない                                                                                                                                                        |
| `bps-init-optional`                   | 1      | 困る。`E-01` の受入を保留にしたまま `ready` にすることになる（J-02）                                                                                            |
| `bps-config-change-evaluation`        | 2      | 困らない。2 件とも当面の扱いが書いてある。承認するロールは J-03 で決まれば合わせる                                                                              |
| `bps-config-change-proposal-approval` | 3      | 困らない。3 件とも当面の扱いが書いてある。承認の記録の場所は、受入の証跡に要るので早く決めるとよい（J-03）                                                      |
| `bps-config-change-apply-verify`      | 4      | 困らない。4 件とも当面の扱いが書いてある。成果物カタログの概要との食い違いは「残課題」に書いた                                                                  |

### 5.6. 変えていないものと残課題

- 対象の 12 文書と、その `status`（すべて `draft`）は変えていない。変えたのは、この個票の作業内容と対応結果、関連ドキュメントだけである。
- 成果物カタログ `prj-0001:dct-business-model-bps` の概要に書かれたプロセス ID が、BPS の本文と合わない。初期セットアップの 2 件は `P-01-01〜03`（本文は `P-01-01`〜`P-01-05`）、登録簿の 3 件はどれも `P-02-01`（本文は `P-02-01`〜`P-02-05`）、構成案作成・承認は `P-12-01`（本文は `P-12-02`・`P-12-03`）、設定変更・検証は `P-12-02`（本文は `P-12-04`・`P-12-05`）である。対象の 12 文書の外なので指摘の表には入れていない。カタログの側を直す項目の起票が要る。
- F-06 は、対象外の `cdfd-exec-cycle` の直しも要る。
- 重い指摘 6 件（F-01〜F-06）を直す項目と、J-01〜J-07 を決める項目は起票していない。起票は人が決める。

## 6. 関連ドキュメント

- レビューした文書: [[cdfd-overview]]、[[cdfd-register]]、[[cdfd-uc-register]]、[[cdfd-project-config]]、[[bps-register-required]]、[[bps-register-response]]、[[bps-register-resume-audit]]、[[bps-init-required]]、[[bps-init-optional]]、[[bps-config-change-evaluation]]、[[bps-config-change-proposal-approval]]、[[bps-config-change-apply-verify]]
- 根拠にした文書: [[cdfd-exec-cycle]]、[[cdfd-routine]]、[[cdfd-orchestrator]]、[[stsd-register-entry]]、[[stsd-job-run]]、[[stsd-task-execution]]、[[bes-index]]、[[prj-0001:prj-overview]]、[[prj-0001:prj-success-criteria-and-acceptance-criteria]]
- 影響先: [[prj-0001:dct-business-model-bps]]
