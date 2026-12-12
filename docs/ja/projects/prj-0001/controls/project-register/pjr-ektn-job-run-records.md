---
specdojo:
  id: prj-0001:pjr-ektn-job-run-records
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
  registered_at: "2026-12-12T06:22:40Z"
  completed_at: "2026-12-12T09:31:26Z"
  conclusion: routine ごとに policy.lease で取り合いを選べるようにし、lease の印は統合しない routine のブランチだけへ送る。job・見張り・routine の失敗の記録は手元に置いて git に入れず、報告は routine publish で 1 日 1 commit の sync/routine-reports へ送る（cli develop 7bb67a6、未 push・未リリース）
  commit_type: feat
---

# PJR-EKTN routine・job・見張りの記録の commit と push を最小にする（取り合いの回避は残す）

## 1. 概要

routine ごとに lease の有無を選べるようにし、remote へ送るのを lease の印だけにする。lease は統合ブランチへ取り込まない置き場に移し、見張りと job の記録は git に入れない。報告は 1 日 1 回まとめて取り込む

## 2. 入力

- 2026-12-12 時点で runs/job/ は 1,152 ファイルが git 管理下にあり、job-nightly-integration-tests の 20261211T190000Z の回が未追跡のまま残っていた（c09522b4 で commit した）
- XZZM の範囲の外として切り出した（2026-12-12、リリースの後に回した作業）
- 12/11 から 12/12 の昼までに routine のブランチへ 175 件の commit が入った。毎時の rtn-exec-watch-scan と rtn-dashboard-refresh の取り合い（take）と記録（record）が各 17 件で、routine の 1 回ごとに 2 回 commit・push している
- routine の次の実行の時刻は手元の状態（.specdojo の local state）にあり git に依らない。Job の idempotency と checkpoint は runs/job/ の job-run.json と手元の noop の記録から読む。見張りの手当て（watch.remedies）は prj-0001 では設定していない
- 利用者の決定（2026-12-12）: routine・job・watch の commit と push は極力少なくする。取り合いの回避（lease）は必要。案: 1 記録を lease から切り離す、2 lease を develop へ取り込まない、3 routine ごとに lease の有無を選ぶ（dashboard の作り直しと見張りは lease なし）、4 報告は 1 日 1 回まとめて取り込む

## 3. 完了条件

- routine ごとに、回の取り合い（lease）を使うかを選べる。指定が無ければ今までどおり lease を取る。lease を取らない routine は、取り合いの印と完了の印を commit も push もしない。キーの名前と置き場（routine の定義か設定か）は executor が決め、理由を個票の対応結果に書く。
- routine の同期で remote へ送るのは、lease を取る routine の取り合いの印と完了の印だけにする。見張りの記録（`watch/` の events と diagnoses）と Job の run の記録（`runs/job/`）は、git に commit しない。ただし作業ツリーか手元の状態の置き場には書き、それを読む処理は今までどおり動く。動き続けることを確かめる処理は、見張りの前の記録の読み返し、`exec watch`、Job の二重実行の防止（idempotency）と checkpoint、review 付きの Job、の 4 つ。git に入れない記録をどこに置くか（`.gitignore` で外すか、手元の状態の置き場へ移すか）は executor が決める。理由を個票の対応結果に書く。
- lease の印は、統合ブランチへ取り込まない置き場（merge しない専用のブランチ、または git の ref）に置く。`register branch-merge` の後も、統合ブランチの履歴と、統合ブランチの push の範囲に lease の commit が入らない。置き場は executor が決め、理由を個票の対応結果に書く。同じ回を 2 つの clone が同時に取ろうとしたとき、片方だけが取れることは今までどおり保つ。完了の印がある回は、lease の期限が切れた後も、別の clone が流さないことも保つ。
- routine の報告（`reports/`）は、回ごとではなく 1 日 1 回まとめて commit・push し、`register branch-merge` で統合ブランチへ取り込めるようにする。報告の commit は 1 日 1 件。まとめる契機（夜間の routine の最後の段、専用の routine、コマンドなど）は executor が決め、理由を個票の対応結果に書く。
- 手元の bare リポジトリを remote にした結合テストで、次の 4 つを確かめる。1 つ目は、lease を取る routine と取らない routine を流したときに remote へ送られる commit が lease の印だけであること。2 つ目は、2 つの clone が同じ回を取り合うと片方だけが流すこと。3 つ目は、`register branch-merge` の後の統合ブランチに lease の commit が無いこと。4 つ目は、報告が 1 日 1 件の commit で取り込まれること。
- すでに統合ブランチに commit された `routines/leases`・`watch/`・`runs/job/` の記録があるリポジトリで、`register branch-merge` と `register branch-guard --range` が止まらない。履歴は書き換えない。
- `config init` などが作る `.gitignore` の雛形や手順に、git に入れない記録の扱いが要る場合は、それも合わせる。
- `cli:docs/ja/specdojo/references/command-reference.md` の `routine` と `register branch-merge`、`cli:docs/ja/specdojo/references/specdojo-config-reference.md` の `sync`（routine のブランチの範囲の説明）を、新しい扱いに合わせて書き直す。
- `CHANGELOG.md` は変えない。CHANGELOG はプロジェクトの運用メモの決まりに従い、個票の対応結果に「CHANGELOG に書く事項」の小節を作って、区分と行の文案を書く。
- prj-0001 の設定（dashboard の作り直しと見張りの routine を lease なしにする定義、specdojo-specdojo の `.gitignore`）は executor が変えない。変えるべき内容の案を個票の対応結果に書き、反映はオーケストレーターが利用者の承認のもとで行う。
- 親の検証で `typecheck`・`lint-ts`・`test-unit`・`test-integration`（cli）と文書の検査が通る。

## 4. 作業内容

| No  | 作業                                          | 担当 | 状態 | メモ                                                                                                                                             |
| --- | --------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | routine ごとの lease 選択と同期先の分離       | DEV  | done | `policy.lease` を追加。取得・完了の印だけを従来の routine ブランチへ送る。                                                                       |
| 2   | Job・見張り・routine の失敗記録のローカル保存 | DEV  | done | commit 対象から除外し、review 付き Job の記録を統合後も呼び出し元へ残す。                                                                        |
| 3   | 日次報告の公開と取り込み                      | DEV  | done | `routine publish` と専用の報告ブランチを追加。同日・複数 clone の競合でも公開は 1 commit。                                                       |
| 4   | 回帰テストの追加・更新                        | DEV  | done | bare remote の取り合い・日次公開・lease の統合除外・旧記録の互換、ローカル記録の読み返しを検査するケースを追加。実行は親 runner の検証に委ねる。 |
| 5   | 設計・リファレンス・運用手順の整合            | DEV  | done | CLI の関連文書と `.gitignore` 雛形を更新。prj-0001 の定義・設定への反映案は下記に記録。                                                          |
| 6   | 整形・静的検査                                | DEV  | done | executor の検証結果は evidence へ記録。型検査・単体・結合・schema・文書検査は指定済みの親検証で判定する。                                        |

## 5. 対応結果

### 決定と実装

- routine 定義の `policy.lease`（boolean、既定 `true`）で取り合いを選ぶ。発火・重複実行の扱いは routine ごとの性質で決まるため、project の共通設定ではなく既存の `policy` に置いた。`false` の回は、`--force` の有無によらず取得・完了の印を作らず、remote に届かなくても動く。同じ clone 内の実行ロックは維持する。
- lease は既存の `sync.branches.routine.branch`（既定 `project/prj-0001/sync/routine`）に残し、新しい commit は `routines/leases/` の取得・完了の印だけに限定した。fast-forward の push による取り合いを維持し、取得 token の変わった回の完了は拒否する。完了の印は 30 日で消す処理を廃止し、期限切れ後も二重実行を防ぐ。
- 報告は別ブランチ `<branches.routine.branch>-reports`（既定 `project/prj-0001/sync/routine-reports`）へ送る。統合ブランチから新しく作るので、従来の routine ブランチに未統合の lease commit があっても報告の祖先に入らない。`register branch-merge`・`branch-refresh` と `branch-push --sync routine` はこの報告ブランチを扱い、lease ブランチを取り込まない。
- 公開契機は専用コマンド `routine publish --project <id> [--date YYYY-MM-DD]` とした。夜間 Job の構成に依存せず、外部スケジューラから夜間処理の最後に呼べる。UTC 当日が既定の公開枠で、報告と公開済みの印を 1 commit にする。同じ日の再実行と clone 間競合は追加 commit を作らず、後から増えた報告は翌日の公開に回す。変更が無ければ commit しない。複数 clone では公開担当の clone に報告を集める。
- Job の実行・review 記録（`runs/job/`）、見張りの events・diagnoses と制御記録（`watch/`）、routine の失敗記録は、既存パスに手元の記録として保存して `.gitignore` で除外する。既存の読み手・参照パスを変えずに idempotency・checkpoint・見張りの読み返しを維持できるため、別の local state パスへ移さない。review 付き Job は成果物だけを commit・review し、受理後に変更した手元の記録を呼び出し元へ写してから worktree を撤去する。未受理なら記録と worktree を保持する。
- `config init` の除外雛形を、既定の配置と任意の `execution_path` の両方に対応させた。追跡済みの旧 lease・watch・Job 記録は履歴を書き換えず残せる。guard の routine 範囲は報告だけなので、旧記録が統合済みでも取り込みと range 検査を止めない。

### 検証の対応

CLI の `routine-sync.integration.test.ts` に、lease のみの送信、2 clone の取り合い、lease なしの実行と通信不要、日次報告の競合・翌日への持ち越し、lease commit が統合履歴に入らないこと、古い完了の印の保持、見張りの記録の読み返しと `exec watch` のケースを用意した。旧記録の互換は `register-routine-migration.integration.test.ts`、review 付き Job の記録の非追跡・統合後の idempotency は `job-worktree.integration.test.ts` で検査する。checkpoint と noop の復元は既存の Job テストを維持する。実際の型検査・lint・単体・結合・schema・文書検査の合否は親 runner が evidence に追記する。

再開時の親検証 `test-unit` の失敗は、実装漏れではなく旧仕様の期待値が残っていたためと判断した。`recordRoutineFailure` は今回のローカル保存方針に合わせて Git の add・commit を呼ばなくなったため、`execution.test.ts` の該当テスト名と期待値を修正した。Job Run の無い失敗の JSON が手元に保存されること、Git を呼ばないこと、ローカルロックが解放されることを確認する。実装は変更せず、再実行は親 runner に委ねる。

### prj-0001 への反映案（オーケストレーターへの申し送り）

以下は本 executor では変更していない。個票の完了条件に従い、オーケストレーターが利用者の承認を得て反映する。

1. `routines/rtn-dashboard-refresh.yaml` と `routines/rtn-exec-watch-scan.yaml` の既存 `policy` に `lease: false` を追加する。その他の routine は既定の lease を維持する。
2. specdojo-specdojo の `.gitignore` に `docs/**/execution/watch/`、`docs/**/execution/runs/job/`、`docs/**/execution/routines/failures/` を追加する。追跡済みのこれらの記録は、手元のファイルを保持して index から外す commit を用意する。過去の履歴は書き換えない。lease の印は専用ブランチで commit が必要なので、一律の ignore 対象にはしない。
3. 報告を公開する clone を決め、夜間処理の最後に `npx specdojo routine publish --project prj-0001` を 1 日 1 回実行し、その後 `register branch-merge` で取り込む。同じ UTC 日の後続更新は翌日の公開へ回る。旧 routine ブランチだけにある未統合報告は、報告ファイルだけを公開担当の作業ツリーへ写して日次公開し、旧ブランチ全体は merge しない。
4. CLI 更新はすべての実行 clone にそろえてから routine を再開する。Job の idempotency と checkpoint は clone ごとの記録を使うため、clone 間の二重実行防止が必要な routine の lease は外さない。

### CHANGELOG に書く事項

- 区分: Changed
- 文案: routine ごとに `policy.lease` で取り合いを選択できるようにし、lease の印を統合しない専用ブランチに分離。Job・見張りの実行記録はローカル保存とし、報告は `routine publish` で 1 日 1 commit にまとめて公開する。
- 移行の注意: 全 clone の CLI を更新し、除外雛形の適用と既存記録の追跡解除、日次報告の公開担当・起動設定を確認する。旧 routine ブランチの未統合報告はファイルだけを移し、ブランチ全体を merge しない。

## 6. 関連ドキュメント

- [[specdojo:command-reference|コマンドリファレンス]] — `routine` と `register branch-merge` の動作・移行手順。
- [[specdojo:specdojo-config-reference|設定リファレンス]] — `sync` のブランチと同期範囲。
- [[specdojo:routine-operation-guide|routine 運用ガイド]] — Job review、lease と日次公開。
- [[sysd-job-execution|Job 実行設計]] — 手元の Run・review 記録と読み返し。
