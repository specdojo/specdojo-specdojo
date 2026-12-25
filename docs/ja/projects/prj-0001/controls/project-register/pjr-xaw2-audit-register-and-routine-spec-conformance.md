---
specdojo:
  id: prj-0001:pjr-xaw2-audit-register-and-routine-spec-conformance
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
  registered_at: "2026-12-25T15:28:53Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-25T16:32:08Z"
  conclusion: 登録簿と定期実行の食い違い 15 件を挙げた。重いものは 2 件で、定期実行の busy の skip が流し直されないことと、1 時間を超える実行の lock が奪われること。直すかは indie が決める
  derived_from:
    - PJR-NGHM
  commit_type: docs
  commit_scope: audit
---

# PJR-XAW2 登録簿と定期実行の、文書と実装の食い違いを監査する

## 1. 概要

リファレンス・ガイド・外部仕様の約束を実装と照らす。直しはしない

## 2. 入力

- indie が 2026-12-26 の就寝前に、朝までの自律的な作業と claude の枠の活用を依頼した
- indie が 2026-12-26 の就寝前に「もっとできるのでは？」と述べ、朝までの作業を足した
- オーケストレーターの用意した資料（2026-12-26）: 作業ツリーの `project/tmp/materials/` にある。`diff-src.patch`・`diff-tests.patch`・`diff-packages-tools-ci.patch`（0.20.0 から 0.21.0 の差分）、`changed-files.txt`、`commits.txt`、`changelog.md`、`release-facts.md`（GitHub Actions・npm・日英のファイル数）、`trial-ja.log`・`trial-en.log`（npm の 0.21.0 を空のリポジトリに入れて通した記録）。git 管理外なので、参照先として本文に書くときはファイル名だけを書く
- executor の権限では、別のリポジトリの Git の履歴・`npm install`・`gh`・作業ツリーの外の一時の場所は使えない。資料と現在のコードで調べ、足りないものを理由に途中で止めない
- 再現が要るものは、手順と期待する結果を書いて「再現は未実施」とする。オーケストレーターが後で確かめる

## 3. 完了条件

- 対象: 登録簿（起票・状態遷移・専用ブランチの同期・別の project への起票）と、定期実行・実行の列・引き継ぎ。
- コマンドリファレンス・運用ガイド・外部仕様の約束と、実装・`--help` の食い違いを、両方の場所とともに挙げてある。
- 調べるだけで、コード・文書・設定・`CHANGELOG.md`・ほかの個票は変えない。書くのは本書の対応結果だけとする。
- 見つけたものは、場所（ファイルと行、または章）・起きること・再現の手順・重さ・直し方の案を表にする。実際に確かめたものと、読んで推測したものを分ける。
- 開いている登録簿の項目・本文に明示した未決と重なるものは、重なると書く。言い回しの好みは挙げない。
- 重いもの（記録を失う・二重に動く・誤って成功とする・利用者の編集を失うなど）は、再現の手順と期待する結果を書いてある。再現そのものはオーケストレーターが行う。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                                                                         |
| --- | -------------------------------------------- | ---- | ---- | -------------------------------------------------------------------------------------------- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | 文書と実装・`--help` を照らし、食い違い 15 件と直し方の案を対応結果の表にした                |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | open | 完了条件が「調べるだけで直さない」と定めるため行わない。直しは指摘ごとに別の項目で扱う       |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | 実際に確かめたものと読んで推測したものを分けて対応結果にまとめた。再現はオーケストレーターへ |

## 5. 対応結果

### 5.1. 実施内容

npm の 0.21.0（作業ツリーの `node_modules/specdojo`）の `--help` と、cli の作業ツリーの `src`・`docs/ja` を照らした。コード・文書・設定は変えていない。食い違いは 15 件で、実際に確かめたものが 5 件、読んで推測したものが 10 件である。重いものは 2 件（どちらも定期実行、推測）で、再現はしていない。

文書は次の略称で示す。行は cli の `docs/ja` の今のファイルの行である。

- 参照R: [[specdojo:command-reference-register|CLIコマンドリファレンス（register）]]
- 参照E: [[specdojo:command-reference-exec|CLIコマンドリファレンス（exec）]]
- 登録簿ガイド: [[specdojo:register-operation-guide|登録簿運用ガイド]]
- 定期実行ガイド: [[specdojo:routine-operation-guide|routine運用ガイド]]
- 規則: [[specdojo:pjr-rulebook|プロジェクト登録簿 作成ルール]]

### 5.2. 実際に確かめた食い違い

コマンドを流して出力を見たもの。どれも書き込みをしない呼び出し（`--help`・`--dry-run`・存在しないコマンド）で確かめた。

| No  | 文書の場所                                                                                                          | 実装・`--help` の場所                                                                                       | 起きること                                                                                                                                                                        | 確かめた手順と結果                                                                                                                         | 重さ | 直し方の案                                                                |
| --- | ------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ---- | ------------------------------------------------------------------------- |
| V1  | 参照R「register branch-merge」379 行（「`exec status` や `register list` などの参照のコマンド」）                   | `cli:src/register/register.ts` 819〜828 行（`list` の登録なし）                                             | 文書が挙げる `register list` は無い。読み手が流すとエラーになる                                                                                                                   | `npx specdojo register list --project prj-0001` が `error: unknown command 'list'`、終了コード 1                                           | 低   | 文を実在のコマンド（`register history`・`register changes`）に直す        |
| V2  | 参照R「register add」127 行、登録簿ガイド「PJR-ID の採番」670 行（乱数の 4 桁）                                     | `cli:src/register/create-commands.ts` 129 行・192 行                                                        | `register add --help` が `--id` を「auto-incremented if omitted」「PJR-0061」、コマンドを「Add a new item to pjr-index.md」と説明する。連番でも一覧への追記でもない               | `npx specdojo register add --help` の出力                                                                                                  | 低   | `--help` の文を乱数の採番と個票の作成に直す                               |
| V3  | 登録簿ガイド「状態遷移とコマンド」254 行（`--dry-run` は「個票 Frontmatter の変更予定と再生成されるビューを表示」） | `cli:src/register/update.ts` 110〜134 行                                                                    | `--dry-run` は個票の欄の変更予定だけを出し、再生成するビューは出さない                                                                                                            | `npx specdojo register start --project prj-0001 --id PJR-XAW2 --dry-run` の出力は `Would update` と欄の一覧だけ                            | 低   | ガイドの文から「再生成されるビュー」を外す                                |
| V4  | 参照R「register start / wait / review / close / reject / defer / reopen」320〜322 行、登録簿ガイド「完了時の記録」  | `cli:src/register/transition-commands.ts` 98〜105 行、`cli:src/register/work-table.ts` 78〜97 行            | `register close` は「作業内容」の表に `done` でなく理由のない行か `_TODO_` の行があると終了コード 1 で拒む。register の 2 つの文書に書かれていない（入門ガイド 659 行にだけある） | `npx specdojo register close --project prj-0001 --id PJR-XAW2 --dry-run` が `Cannot close PJR-XAW2: the 作業内容 table ...` で終了コード 1 | 低   | 参照R の close の説明に拒む条件を足す                                     |
| V5  | 参照R「register」の主要オプションの表 58〜107 行                                                                    | `cli:src/register/create-commands.ts` 158〜162 行・218 行、`cli:src/register/transition-commands.ts` 250 行 | 表に無い引数がある。`add` の `--id`・`--force`・`--completed`、`reopen` の `--status`。`--registered` は `_TODO_` も受ける。`--dry-run`・`--commit` の対象に `triage` が無い      | `add`・`reopen`・`triage` の `--help` の出力と表を比べた                                                                                   | 低   | 表に足す。`--force` は個票と event を上書きするため、使う場面を書くか外す |

### 5.3. 読んで推測した食い違い

コードを読んで起きると判断したもの。再現は未実施である。重いもの（I1・I2）の手順は「重いものの再現の手順」に書いた。

| No  | 文書の場所                                                                                                                             | 実装の場所                                                                                                   | 起きること                                                                                                                                                                                                                                | 再現の手順と期待する結果                                                                                                                                                                                 | 重さ | 直し方の案                                                                                                                |
| --- | -------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---- | ------------------------------------------------------------------------------------------------------------------------- |
| I1  | 定期実行ガイド「due判定と実行」292 行（busy の skip は済んだ回として扱わず、次の `routine run --due` で流し直す）                      | `cli:src/routine/routine.ts` 993〜996 行、`cli:src/routine/sync.ts` 211 行・251〜283 行                      | `sync` が有効で lease を使う routine（既定）は、busy で skip した回にも完了の印（`state: done`、`result: skipped`）を push する。次の回は印を見て「済んだ回」として skip し、流し直さない。全 clone で同じ                                | 「重いものの再現の手順」の I1                                                                                                                                                                            | 重   | busy の skip では完了の印を出さず、実行中の印を外す（または印に流し直し待ちを書き、取得の判定で `done` と分ける）         |
| I2  | 定期実行ガイド「due判定と実行」239 行（「多重起動は同じ保存先の lock で防ぎます」）                                                    | `cli:src/routine/routine.ts` 239〜265 行・823 行・934〜939 行・974〜975 行                                   | lock は作った時刻から 1 時間で古いとみなされ、更新されない。1 時間を超える実行の間に次の `routine run --due` が lock を奪って並行に動く。先の実行は起動時に読んだ状態を丸ごと書き戻すため、後の実行の記録が消え、同じ回がもう一度流れうる | 「重いものの再現の手順」の I2                                                                                                                                                                            | 重   | lock に持ち主の PID と heartbeat を持たせる（`cross-process-lock` の利用）。状態は書く直前に読み直して routine ごとに足す |
| I3  | 定期実行ガイド「routineの定義」60 行（書式の正本は `routine.schema.yaml`、編集後は `routine validate` で検証）                         | `cli:src/routine/definition.ts` 376〜499 行、`cli:docs/specdojo/schemas/v1/routine.schema.yaml` 4・28・39 行 | schema は最上位・`trigger`・`policy` の知らないキーを禁じるが、`routine validate` は見ない。`policy` の綴りの誤り（`polcy`、`missed_runs` など）が通り、既定の動き（`latest`・lease あり）で流れる                                        | `rtn-x.yaml` に `polcy: { missed_run: skip }` を書いて `specdojo routine validate` を流す。文書どおりならエラー、今の実装の読みでは `0 error(s)`                                                         | 中   | `routine validate` で schema も当てるか、3 か所で知らないキーをエラーにする                                               |
| I4  | 参照E「exec handoff」623 行（適用できない場合は「commit 前に停止」）                                                                   | `cli:src/exec/handoff.ts` 237〜287 行・372〜380 行                                                           | 複数リポジトリの差分は 1 つずつ commit する。2 つ目の commit が hook などで失敗すると 1 つ目の commit は残る。流し直すと 1 つ目の差分が当たらず `proposed patch does not apply` で止まる                                                  | プロダクトと project の両方を含む提案差分で、project 側の commit-msg hook を失敗させて `exec handoff apply --register <ID> --yes` を流す。期待: プロダクト側に `exec(handoff <ID>)` の commit だけが残る | 中   | 失敗時に先の commit を戻すか、適用済みのリポジトリを飛ばして続けられるようにする。文書に途中の失敗の扱いを書く            |
| I5  | 参照R「register」111 行（`--by` の省略時は `SpecDojo`）・113 行（`--by` を省いたときは照合しない）、登録簿ガイド「actor の指定」284 行 | `cli:src/register/core.ts` 97 行、`cli:src/register/owner-mismatch.ts` 52 行                                 | `--by` を省くと環境変数 `SPECDOJO_ACTOR` の値が actor になる。文書に無い。この経路の actor は担当のロールとの照合（0.21.0 の警告）を通らない                                                                                              | `SPECDOJO_ACTOR=<名簿の人>` を付けて `register close --id <question の ID> --dry-run`（`--by` なし）を流す。期待: event の actor がその人になり、ロールが違っても `WARN:` が出ない                       | 中   | 文書に環境変数を書く。照合は解決後の actor が `SpecDojo` でないときに行う                                                 |
| I6  | 規則「個票 status の遷移基準」225〜234 行、登録簿ガイド「状態遷移とコマンド」247〜252 行                                               | `cli:src/register/transition-commands.ts` 246〜283 行、`cli:src/register/update.ts` 240〜281 行              | `register reopen` は個票の `status`（文書の成熟度）を戻さない。却下の後に再開した項目は、処理状態が `open` のまま個票が `deprecated` に残る。規則の `deprecated` の意味（破棄され成熟度を追わない）と合わない                             | 項目を `register reject` し、`register reopen` した後に個票の frontmatter を見る。期待: `item_status: open`、`status: deprecated`                                                                        | 低   | reopen で `draft` へ戻すか、戻さないと規則に書く                                                                          |
| I7  | 定期実行ガイド「routineの定義」54 行、「既存項目の再探索と実行単位の反復」354 行（重複起動は `policy.overlap: skip` で扱う）           | `cli:src/routine/definition.ts` 443〜447 行・467 行                                                          | `policy.overlap` は検証して保持するだけで、どこからも読まれない。書いても書かなくても動きは同じ                                                                                                                                           | `grep -rn overlap cli/src/routine` で読む箇所が検証だけであることを見る（この grep は流した）                                                                                                            | 低   | ガイドに「今は効果のない予約のキー」と書くか、キーを非推奨にする                                                          |
| I8  | 参照R「register add」264 行（統合ブランチがローカルに無ければ何も書かず停止）                                                          | `cli:src/register/cross-project.ts` 177〜180 行                                                              | 起票先の project が `sync` を有効にしていると、ローカルの統合ブランチの有無を確かめずに専用ブランチへ記帳する                                                                                                                             | `sync` が有効な別 project の統合ブランチをローカルから消し、`register add --project <別 project> --commit --dry-run` を外して流す。期待: 停止せずに起票される                                            | 低   | 文に「`sync` が有効な project は専用ブランチへ記帳するため確かめない」と足す                                              |
| I9  | 参照E「exec queue」335 行（落ちた runner の予約は `exec queue run` で途中の段からやり直す）                                            | `cli:src/exec/queue.ts` 306〜310 行・376〜391 行、`cli:src/exec/queue-command.ts` 44〜67 行                  | runner だけが落ちて段の子プロセスが生きているときも、`exec queue run` は同じ段をもう一度起動する。子の生存は見ない。二重に流れるかは段の `exec run` のロックに任される                                                                    | `exec queue run` の runner を `kill -9` し、段の `exec run` が生きている間に `exec queue run` を流す。期待: 同じ段の 2 つ目の process が起動する（その後に busy で止まるか並行に流れるかは未確認）       | 中   | 段の子の PID を予約に記録し、生きていれば待つか止まる                                                                     |
| I10 | 参照E「exec queue」324 行（「形に合わない ID でも予約を作り」）                                                                        | `cli:src/exec/queue.ts` 64 行・86〜93 行                                                                     | 大文字・`_`・65 文字以上の ID は予約を作らずに拒む。案内だけで通すのは日付の形の違いだけ                                                                                                                                                  | `exec queue add Night_1 --step "grade run"` を流す。期待: `Invalid queue id` で終了コード 1                                                                                                              | 低   | 文を「英小文字・数字・ハイフン 64 文字までの ID なら、日付の形でなくても作る」に直す                                      |

### 5.4. 重いものの再現の手順

どちらも再現は未実施である。オーケストレーターが確かめる。

I1（busy で skip した回が流し直されない）。前提は `sync.enabled: true` の project と、`kind: job` の routine（`policy.lease` を書かず、cron で `missed_run` を書かないか、`interval` のもの）。

1. 同じ project で長く走る `exec run` を動かし、project の実行ロックを持たせる。
2. routine が due の状態で `specdojo routine run --project <project-id> --due` を流す。期待する結果: `[routine] skipped <routine-id>: job action skipped` と `busy skip 1/24, retried on the next routine run --due` に続いて `published 1 record(s) to project/<project-id>/sync/routine` が出る。リモートの `<execution_path>/routines/leases/<routine-id>/<回>.json` は `state: done`・`result: skipped` になる。
3. 手順 1 の `exec run` が終わってから、同じコマンドをもう一度流す。文書の約束は、その回を流し直すことである。今の実装の読みでは `[routine] skipped <routine-id>: occurrence <回> completed by <host> at ...` と出て Job は起動せず、`routine status` の履歴は `skip_reason: lease` になり、`busy skips` の行が消える。

I2（1 時間を超える実行の間に lock を奪われる）。前提は、1 時間を超えて走る routine `rtn-long` と、`kind: specdojo`・`policy.lease: false`・cron（1 日 1 回、`missed_run` を書かない）の routine `rtn-b`。`rtn-b` の予定時刻は `rtn-long` の開始より後にする。

1. `specdojo routine run --project <project-id> --due`（A）で `rtn-long` を走らせる。
2. 1 時間待つ代わりに、`specdojo where routine` が示す state と同じ保存先の `.locks/routine-run.lock` の更新時刻を `touch -d '2 hours ago'` で古くする。
3. `rtn-b` の予定時刻の後に、もう 1 つ `specdojo routine run --project <project-id> --due`（B）を流す。文書の約束は `Another routine run is in progress` で止まることである。今の実装の読みでは B が lock を奪って `rtn-b` を流し、終わりに lock を消す。
4. A が終わった後に `specdojo routine run --project <project-id> --due`（C）を流す。今の実装の読みでは、A が起動時の状態を書き戻して `rtn-b` の `last_scheduled_for` が B の前に戻るため、`rtn-b` の同じ回がもう一度流れる。`routine-runs.jsonl` に同じ `scheduled_for` の `rtn-b` が 2 行あれば再現である。

lease を使う routine と、冪等キーに `scheduled_at` を含む Job は、印と Job の記録が 2 回目を止めるため、I2 の二重の実行は lease を使わない routine と `kind: specdojo` の action に限られる。

### 5.5. 開いている項目との重なり

- 開いている登録簿の項目と、文書に明示した未決で、上の 15 件と重なるものは見つからなかった。探したのは、全個票の題（routine・lease・busy・queue・handoff・reopen・専用ブランチ・監査などの語）と、[[prj-0001:pjr-nghm-release-0-21-0|PJR-NGHM]] から派生した個票のうち PJR-29J1・PJR-N6Q2・PJR-19Y8・PJR-E5GJ・PJR-PZVF の本文（同じ語）である。題に語を含まない個票の本文と、登録簿の一覧は読んでいないため、見落としはありうる。
- I1 は、完了済みの [[prj-0001:pjr-kvwh-routine-busy-skip-not-retried|PJR-KVWH]]（busy の流し直し）と [[prj-0001:pjr-xzzm-routine-sync-branch-lease|PJR-XZZM]]（lease）の組み合わせで起きる。2 つを合わせたテストは `cli:tests/src/routine` に無い。
- I9 は、完了済みの [[prj-0001:pjr-ewg0-audit-0200-exec-git|PJR-EWG0]] の No 14・15（列の段の成否と取り消し）とは別の点である。

### 5.6. 調べた範囲と残課題

- 読んだ文書: 参照R の全体、参照E の「exec queue」「routine」「routine run」「routine publish」「exec resume」「exec release」「exec handoff」「exec stop」、オーケストレーターのリファレンスの「orchestrator handoff」「orchestrator inbox-triage」、登録簿ガイドの「セッションの引き継ぎを handoff で受け渡す」から「専用ブランチを `register_sync` から `sync` へ移し替える」まで、定期実行ガイドの全体、規則の「個票 status の遷移基準」。
- 読んだ実装: `cli:src/register` の `register.ts`・`create-commands.ts`・`transition-commands.ts`・`update.ts`・`cross-project.ts`・`branch-commands.ts`・`triage-command.ts`・`changes-command.ts`・`work-table.ts`・`owner-mismatch.ts`・`command-options.ts`、`cli:src/shared/register-branch.ts` の 416 行以降、`cli:src/routine` の `routine.ts`・`sync.ts`・`definition.ts`、`cli:src/exec` の `queue.ts`・`queue-command.ts`・`handoff.ts` の 150 行以降、`cli:src/orchestrator/handoff.ts`。
- 食い違いが無いと読んだ主な点: 状態遷移の複数 ID と 1 件の commit、`wait` の `--conclusion` の非推奨、note・handoff の終端の制限、専用ブランチへの push の 3 回までの再試行、`exec queue` の終了コード（0・75・76）と取り消し、`orchestrator handoff` の引数と章の組み立て、routine の cron・`missed_run`・lease の取得と期限。
- 読んでいない実装（食い違いの有無は不明）: `register update` の本体（`update-command.ts`）、別のリポジトリへの委譲（`external-project.ts`）、`branch-push.ts`・`branch-refresh.ts`・取り込みと守り（`shared/register-merge.ts`・`push-check.ts`）、`register changes` の読み取り（`changes.ts`）、`renumber.ts`、`history.ts`、`exec run --register` の個票の転送、`orchestrator night` と `inbox-triage`。参照R の「register update」「register changes」「専用ブランチの操作」の細かい約束は、`--help` の引数までしか照らしていない。
- 英語の文書（`docs/en`）と外部仕様（`docs/ja/product` の BPS・CDFD）は照らしていない。挙げた行はすべて日本語の文書である。
- 資料のうち使ったのは `changed-files.txt` だけである。0.21.0 で変わった範囲（`owner-mismatch.ts` など）を確かめるために読んだ。指摘のうち 0.21.0 で入ったものは I5 の照合の部分だけで、ほかは 0.20.0 以前からある。
- 完了条件は「書くのは本書の対応結果だけ」と定めるが、plan の指示に従い「作業内容」の表の状態とメモも実績に合わせた。No 2（直し）は行わないため `open` のまま理由を書いた。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-nghm-release-0-21-0]]
