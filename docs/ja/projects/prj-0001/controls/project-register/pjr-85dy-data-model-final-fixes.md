---
specdojo:
  id: prj-0001:pjr-85dy-data-model-final-fixes
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: BA
  registered_at: "2027-01-02T07:07:31Z"
  completed_at: "2027-01-02T07:52:38Z"
  conclusion: 未決事項 9 件に決める人と時機を書き、残る指摘を直し、データモデルの 32 文書を ready にした
  derived_from:
    - PJR-A5GE
---

# PJR-85DY データモデルの未決事項に決める人と時機を書き、残る指摘を直す

## 1. 概要

PJR-A5GE の指摘 N-01〜N-10 を indie の承認した案で直す。差分の確かめの後に 32 文書を ready にする

## 2. 入力

- indie の承認（2027-01-02、対話で「全て推奨で進めて下さい」）: 下の 9 件の決める人と時機、N-07〜N-10 の直し、specdojo-orchestrator が差分を確かめた後に 32 文書をすべて `ready` にすること
- `cdsd-sharing` 費用・作業記録の記録単位と保管先: PO が、費用や作業時間を初めて報告に載せる前に決める
- `cdsd-sharing` 監視結果のうち人が確定する分の保管先・保持期間: PO が、監視結果を人が確定する運用を始める前に決める
- `cdsd-planning` 更新内容を確認する担当: PO が、計画の更新を 2 人以上で分担する前に決める
- `stsd-job-run` 実行中のまま残った試行の確定: ARC が、初めて見つかったときに決める
- `stsd-job-run` 記録済みの結果の訂正: ARC が、訂正が初めて必要になったときに決める
- `stsd-deliverable` の、状態変更の検証の要否と、降格・復帰・読み替えの規則: どちらも PO が決める。時機は今の記載のまま
- `ccd-task-execution` 実行タスクと run を辞書に定義するか: BA が ARC と（記載済み）、実行の記録の構造を次に変える前に決める
- `bdd-report-record` 週次以外の初回の開始日: PO が、週次以外の報告を初めて作る前に決める
- N-10 は、`bdd-exec-state` のキーに `project_id` を足して計画タスクとそろえる

## 3. 完了条件

- 入力に書いた 9 件の未決事項に、決める人と時機が承認のとおりに書いてある。未決事項の中身と当面の扱いは変えていない。
- N-07〜N-10 が直っている: `cdsd-execution` の古い 1 文を消す、`bdd-exec-plan-result` の実行計画に `paths` を足す、照合手順に `exec records audit` と `index broken-refs` を足す、`bdd-exec-state` のキーに `project_id` を足す。足す項目の意味・型・必須かどうかは、今の実装と schema で確かめ、根拠のパスを対応結果に書いてある。
- `project_id` を足したことで `ccd-task-execution`・参照する辞書・型（rulebook・sample）と食い違わない。記録に `project_id` が無い場合は、どこから決まるかを書いてある。
- ほかの文書に同じ内容の食い違いが残っていない。読んで変えなかった文書も対応結果に書いてある。
- 文書の `status` は変えない（昇格は specdojo-orchestrator が差分を確かめた後に行う）。`index broken-refs` の件数を増やさない。検査は親の検証で確かめる。

## 4. 作業内容

| No  | 作業                           | 担当 | 状態 | メモ                                                                                             |
| --- | ------------------------------ | ---- | ---- | ------------------------------------------------------------------------------------------------ |
| 1   | 未決事項に決める人と時機を書く | BA   | done | 6 文書の 9 件に承認のとおり書いた。同じ論点を違う担当・時機で書いていた `bac-routine` もそろえた |
| 2   | N-07〜N-10 を直す              | BA   | done | 4 件とも直した。`index broken-refs` は executor の権限で流せず、差分の確かめで流す               |

## 5. 対応結果

### 5.1. 実施内容

パスは specdojo-cli のリポジトリルートからの相対パスである。文書の `status` は変えていない。

- 未決事項 9 件に、入力のとおりの決める人と時機を書いた（`cdsd-sharing` 2、`stsd-job-run` 2、`stsd-deliverable` 2、`cdsd-planning`・`ccd-task-execution`・`bdd-report-record` 各 1）。論点と当面の扱いは変えていない。
  - `cdsd-sharing` は表に「決める人と時機」の列を足した。公開範囲の行には、`bdd-report-record` にある PO の案を写した。「担当は決まっていない」の文は消した。
- N-07: `cdsd-execution` の、辞書の食い違いについての古い 1 文を消した。
- N-08: `bdd-exec-plan-result` の実行計画に「変更範囲」（`paths`）を足した。起点 `job` のラベルから、対象も変更範囲も持たない場合の説明を参照させた。
- N-09: `cdsd-execution` に実行 event の書き換え・削除・記録漏れの行を足した。`cdsd-sharing` では監査履歴の行に `exec records audit`、成果物索引の行に `index broken-refs` を足した。
- N-10: `bdd-exec-state` の 2 つのキーに `project_id` を足し、値の決まり方を書いた。`ccd-task-execution` は図の主キー・辞書対応・適用範囲をそろえた。

### 5.2. 足した項目の根拠

| 項目                 | 確かめたこと                                                                                                                                                  | 根拠                                                                                                                                                                      |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `paths`              | 1 件以上の文字列の並びで、省略できる。job の plan だけが持ち、Job Definition の `task.paths` を写す。レビューの plan には書かない                             | `docs/specdojo/schemas/v1/exec-plan-frontmatter.schema.yaml`、`src/exec/types.ts`（`ExecPlanMeta`）、`src/job/job.ts`（`jobPlanFrontmatter`・`jobReviewPlanFrontmatter`） |
| `paths` の要否       | 編集・確認の Job は `targets` か `paths` の一方が必須。コマンドの Job はどちらも任意                                                                          | `docs/specdojo/schemas/v1/job.schema.yaml`（`agentTask`）、`src/job/definition.ts`                                                                                        |
| `paths` の使い道     | commit の前の範囲の確認は、plan の写しでなく Job Definition の値を使う                                                                                        | `src/exec/run/job-commit-guards.ts`、`src/exec/worktree-ops-commit.ts`（`jobOutputOutOfScope`）                                                                           |
| `project_id`         | `CurrentState`・`StateSnapshot`・`CpmNode`・`CpmResult` にも event にも無い。一つの project の Schedule から作るため、その文書の `project_id`（必須）で決まる | `src/exec/types.ts`、`src/exec/events.ts`（`foldEventsToState`）、`exec-event`・`sch-track`・`sch-milestones` の各 schema                                                 |
| `exec records audit` | 違反があれば終了コード 1。登録簿と実行の event、個票を調べる                                                                                                  | `docs/ja/specdojo/references/command-reference-exec.md`、`nfr-integrity`                                                                                                  |
| `index broken-refs`  | 参照切れか読めない文書があれば終了コード 1。確かめられない参照は別に示す                                                                                      | `docs/ja/specdojo/references/command-reference-deliverables.md`、`nfr-integrity`                                                                                          |

### 5.3. ほかの文書との照合

- `bac-routine`: 残った試行の確定を「PM、OPS」「方針の合意時」としていたため、ARC と承認の時機に直した（32 文書の外）。
- 全文を読んで変えなかった文書: `ccd-project-planning`・`bdd-schedule-track`（`project_id` のキーの手本で、食い違いは無い）、`bdd-exec-event`（キーは元から一意でなく、計画タスクと同じ形ではない）。
- キーの一覧だけを見て変えなかった文書: 残りの `bdd-*`。実行の記録（`bdd-exec-evidence` など）は `project_id` を持たないが、`ccd-task-execution` が project の中で識別すると書くため合う。
- 該当箇所だけを読んで変えなかった文書:
  - `sld-specdojo`・`bps-reporting-conditional`: 未決の扱いを `cdsd-sharing` に委ねており、食い違わない。
  - `bac-reporting`: 費用と作業時間の「粒度・上限」を PO・PM が代表試行の開始前に決めると書く。[[prj-0001:prj-success-criteria-and-acceptance-criteria|成功基準と受入条件]] の上限の論点を追う行のため変えていない（残課題）。
  - 型の `bdd-rulebook`・`ccd-mermaid-rulebook`・`bdd-sample`・`ccd-sample`: 複合キーと識別範囲の書き方に合う。
- 32 文書のうち上に無いもの（`stsd-*` の残り、`cdt-*`、`ccd-sharing`）は、未決の印と関係する語の検索だけで確かめ、全文は読み直していない。

### 5.4. 残課題

- `index broken-refs` は、プロジェクトに入っている版にコマンドが無く、手元の版の起動は権限で止まったため流せていない。足したリンクの先（`nfr-integrity`・`bdd-report-record`）が実在することは確かめた。差分の確かめのときに、件数が増えていないことを確かめる。
- 費用・作業時間の記録単位は、`cdsd-sharing` では「初めて報告に載せる前」、成功基準と `bac-reporting` では「代表試行の開始前」に決める。早く来る方で一緒に決めれば両立する。1 つにそろえるかは PO が決める。
- 32 文書の `ready` への昇格は、差分の確かめの後に行う。

### 確かめ（specdojo-orchestrator、2027-01-02）

- 差分を言葉の単位で読み、9 件の決める人と時機が indie の承認のとおりで、論点と当面の扱いが変わっていないことを確かめた。N-07〜N-10 も直っている。
- 32 文書のほかに `bac-routine` の同じ論点がそろえてある。status は変えていない。
- `ready` の前に片付けると書いた条件が 32 文書に残っていないことを確かめ、承認のとおり 32 文書を `ready` にした（cli の `baa77662`）。
- `index broken-refs` は `develop` への取り込みの後も 0 件だった。全テスト 12,799 件が通った。
- 残る論点: 費用・作業時間の記録単位の時機が、成功基準（代表試行の開始前）と今回の文書（初めて報告に載せる前）で違う。早く来る方で一緒に決めれば両立する。

## 6. 関連ドキュメント

- 起票元: [[prj-0001:pjr-a5ge-recheck-data-model|PJR-A5GE]]
- 変えた文書: [[cdsd-sharing]]、[[cdsd-planning]]、[[cdsd-execution]]、[[stsd-job-run]]、[[stsd-deliverable]]、[[ccd-task-execution]]、[[bdd-exec-state]]、[[bdd-exec-plan-result]]、[[bdd-report-record]]、[[bac-routine]]
- 検査の基準: [[nfr-integrity]]
