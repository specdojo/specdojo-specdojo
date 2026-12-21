---
specdojo:
  id: prj-0001:pjr-32da-fix-needs-work-business-specs
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: BA
  registered_at: "2026-12-21T14:00:04Z"
  due_on: "2026-12-26"
  completed_at: "2026-12-21T21:01:22Z"
  conclusion: 業務仕様の 13 文書を実装と照らして直し、直さない指摘には理由を残した。
---

# PJR-32DA 採点で needs-work の業務仕様と外部 I/F の文書を直す

## 1. 概要

プロダクトの業務仕様と外部 I/F の 13 文書を、採点の指摘と実装に照らして直す

## 2. 入力

- 数えた結果（2026-12-21 22:59、`grade list --target deliverable --verdict needs-work`）: 42 件。プロダクトの文書 34 件を 3 つの todo に分け、prj-0001 のプロジェクトの文書 8 件は、人が決めた内容を含むため外した
- indie の依頼（2026-12-21）: Claude に余裕があるので、並列度を上げて進める

## 3. 完了条件

対象は次の文書だけとする。

- `cli:docs/ja/product/010-business-specs/020-data-model/bdd-exec-plan-result.yaml`
- `cli:docs/ja/product/010-business-specs/020-data-model/bdd-exec-state.yaml`
- `cli:docs/ja/product/010-business-specs/020-data-model/cdsd-planning.md`
- `cli:docs/ja/product/010-business-specs/020-data-model/cdsd-sharing.md`
- `cli:docs/ja/product/010-business-specs/020-data-model/stsd-job-run.md`
- `cli:docs/ja/product/010-business-specs/020-data-model/stsd-register-entry.md`
- `cli:docs/ja/product/010-business-specs/020-data-model/stsd-routine-run.md`
- `cli:docs/ja/product/010-business-specs/030-business-model/bes-index.md`
- `cli:docs/ja/product/010-business-specs/030-business-model/bes-task-ready-selected.md`
- `cli:docs/ja/product/010-business-specs/030-business-model/bps-deliverable-evaluation.md`
- `cli:docs/ja/product/010-business-specs/030-business-model/br-task-selection-strategy.md`
- `cli:docs/ja/product/010-business-specs/050-system-functions/sf-index.md`
- `cli:docs/ja/product/020-external-interface-specs/ifx-cmd-ai-provider-cli.yaml`

直し方:

- 先に、文書ごとの採点の記録（project の `docs/ja/projects/prj-0001/execution/grade/results/cli/` にある、文書の ID の名前のファイル）を読む。指摘を今の本文・型（rulebook）・実装と照らし、当たるものだけを直す。当たらない指摘は、文書ごとに理由を対応結果に書いて直さない。
- 重い指摘（major 以上）は、直すか、直さない理由を 1 件ずつ書く。軽い指摘は、読み手が判断を誤る食い違いと、事実の誤りを優先する。
- 書いてあることが実装と違えば、`cli:src/` と設定の実物を確かめ、確かめた場所を対応結果に書いてから本文を合わせる。実装の側が誤りに見えるときは、本文を変えずに対応結果へ書く。
- 決まった方針・業務の決め方・ID・見出しの構成は変えない。人の判断が要るものは `_UNDECIDED_` か対応結果に残し、推測で決めない。
- 指摘に応じて文を足すより、重複と再掲を減らす。全体の文字数を増やさないことを目安にする。
- `status` は変えない。型・`src`・範囲の外の文書は変えない。型の側が原因なら文案を対応結果に書く。`CHANGELOG.md` は変えない。
- 整形と lint・参照の検査を流す。全件のテストと `docs:build` は親の検証で確かめるので、流せないことだけを理由に incomplete にしない。

## 4. 作業内容

| No  | 作業                                                                                  | 担当 | 状態 | メモ                                                                            |
| --- | ------------------------------------------------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------- |
| 1   | 13 文書の採点の記録を、今の本文・型・実装と照らし、当たる指摘と当たらない指摘に分ける | BA   | done | -                                                                               |
| 2   | データモデルの 7 文書を直す                                                           | BA   | done | `_TODO_`・`_UNDECIDED_` は人の判断と未作成の辞書の分だけ残した                  |
| 3   | 業務モデルの 4 文書を直す                                                             | BA   | done | `br-task-selection-strategy` の本文は約 4,430 字（sample の約 2.48 倍）になった |
| 4   | システム化機能一覧と外部 I/F の 2 文書を直す                                          | BA   | done | 未割当てのコマンドは `Q-05` に残した                                            |
| 5   | 整形・lint・schema・カタログの検査を流す                                              | BA   | done | 全件のテストと `docs:build` は親の検証で確かめる                                |

## 5. 対応結果

13 文書すべてを直した。`status`・型・`src`・範囲の外の文書は変えていない。指摘の番号は採点の記録の ID である。

### 5.1. 文書ごとの扱い

#### 5.1.1. `bdd-exec-plan-result`

- major F004・F011: `block_reason` は `src/exec/types.ts` の `ExecResultMeta` と `src/exec/results.ts` が扱うが、`exec-result-frontmatter.schema.yaml` に定義がない。schema へ足すかは判断が要り、schema は範囲外のため、`_UNDECIDED_` として影響を書いた。
- `mode`・`origin` の論理名を用語集（`tm-task-mode`・`tm-task-origin`）に合わせ、注釈する項目の選び方と正本区分の参照を足した。

#### 5.1.2. `bdd-exec-state`

- major F004・F008: `cpm_node` に `es`・`ef`・`ls`・`lf` の意味と、日数の単位・範囲・循環の扱いを足した。確かめた場所は `src/exec/schedule/cpm.ts` と `sch-common.schema.yaml`。
- 論理名を用語集の「タスク実行状態」に合わせ、並べ替えの規則への参照と、別のエンティティにしない型を書いた。
- F002 は直さない。承認の前提は、型が共通の運用として本文に書かないと定める。

#### 5.1.3. `cdsd-planning`

- major F001・F008・F010・F011・F015・F017: プロジェクト構成・運用構成・成果物カタログ・Schedule 戦略の行を両方の表に足し、`based_on` に作成済みの `bdd-register-entry` を入れた。更新責務は [[prj-0001:pm-raci]] に合わせた。
- 事実の誤りを 2 件直した。変更履歴は個票の中でなく項目別の event ファイルにある（`src/register/events.ts`）。Schedule は状態の正本ではなく、状態は実行 event から求める（`src/exec/events.ts`）。
- major F022: 辞書 5 件が未作成のため `_TODO_` は残る。残る作業は名称と粒度の照合だけに縮めた。
- major F002・F004・F005・F020 は直さない。担当・時期・承認・PJR への転記は、型が共通の運用へ委ねる内容である。
- major F012・F013・F014・F016 は直さない。schema・コマンド・検査の条件は、辞書と [[specdojo:command-reference]] が正本であり、一覧へ写すと二重管理になる。
- F018 は当たらない。今の型の ID の規則は `cdsd-` である。

#### 5.1.4. `cdsd-sharing`

- major F001・F008・F011・F013・F014・F019: 成果物と成果物索引の行を両方の表に足した。索引は `index build` で作り直す `.specdojo/doc-index.json` で確かめた。
- 監査履歴の元を、個票とは別の event ファイルと導入前の Git 履歴に直した（`src/register/history.ts`）。担当の呼び名は Role code にそろえた。
- major F017・F020・F024・F027: 辞書 3 件が未作成のため `_TODO_` は残る。費用・作業記録の記録単位は `_UNDECIDED_` に改めた。
- major F002・F003・F025 は直さない。保管先・保持期間・公開範囲は人の判断であり、本文は `P-09` の未決事項を参照している。
- major F004・F005・F006・F007・F015・F016・F018・F026 は直さない。担当・時期・転記・価値の説明は共通の運用と上流の文書に、検査と再生成の手順はガイドに正本がある。
- F012 は当たらない。比べた相手は `trash/` にある廃止した文書である。

#### 5.1.5. `stsd-job-run`

- major F002: 結果の選び方を書いた（`src/exec/run/job.ts`・`src/exec/run/job-command.ts`）。
- major F006: 同時の実行は排他ロックで防ぐと直した（`src/exec/run/lock.ts`・`src/exec/run/job-lock.ts`）。異常終了した試行の確定の方法は決まっていないため `_UNDECIDED_` に残し、決まるまでの扱いを書いた。
- 正本の場所を、今の `job-run.json` と旧配置・処理不要の記録に分けて直した（`src/job/run-state.ts`・`src/job/noop.ts`）。`based_on` に `bdd-job-run` を入れ、解消した未決事項を外した。

#### 5.1.6. `stsd-register-entry`

- major F004・F006: 統合後の review による自動の完了を例外として書き、条件は [[specdojo:exec-operation-guide]] を参照した。
- major F005・F009・F011: `based_on` に `bdd-register-entry` を入れ、解消した `M-04` を外した。辞書の 8 状態の名称は本書と一致する。
- major F008・F010: `M-01`（業務条件を CLI で強制するか）は人の判断のため `_UNDECIDED_` のまま残した。
- `register close` の拒否条件に作業内容の表の検査を足し（`src/register/transition-commands.ts`・`src/register/work-table.ts`）、テストと schema の場所を書いた。

#### 5.1.7. `stsd-routine-run`

- major F005: 確かめるテストの場所を書いた。手順と期待結果の全体を求める部分は直さない。型に置き場がないため、「型の文案」に案を書いた。
- `based_on` の接頭辞を外し、決定の再掲を本文への参照に縮めた。上限 24 回と lock の 1 時間は `src/routine/routine.ts` と一致している。

#### 5.1.8. `bes-index`

- major F012 は直さない。QE のカバレッジの確認が未実施であり、文書の手直しでは満たせない。
- F005・F006: 評価要求の対象を成果物だけにし、完了照合にレビュー対象の Job を足した。根拠は [[cdfd-exec-cycle]] の成果物評価とタスク完了の表である。
- 派生生成の要求が重なったときの数え方は `_UNDECIDED_` として未決事項に足した。
- F007 は直さない。事実データの照合は、既に留保として本文にある。

#### 5.1.9. `bes-task-ready-selected`

- major F014 は直さない。並列の要求を表す項目は `bdd-exec-event` になく、項目を足すかは人の判断である。`_UNDECIDED_` のまま残し、3 か所の説明を 1 か所へまとめた。
- カタログの定義との整合を確かめて解消とし、`based_on` に `bes-index` を足した。
- F003・F004 は直さない。`based_on` はカタログの `depends_on` の範囲に限るため、カタログの側で決める必要がある。

#### 5.1.10. `bps-deliverable-evaluation`

- major F002: 3 つのステップの CDFD プロセスを、すべて `P-08-01` に直した。`P-08-02` は Kata 評価で、`P-08-03` は [[cdfd-exec-cycle]] にない。
- 出力に完了条件ごとの判定を足し（`src/grade/plan.ts`）、固定の「28 観点」を外した。

#### 5.1.11. `br-task-selection-strategy`

- major F007: 重複と決定の再掲を削り、本文を約 5,221 字から約 4,430 字にした。上限の 2.5 倍は下回るが、軽い指摘の 1.5 倍は超えたままである。
- 「実装は別の todo で直す」は古い記述だった。`fifo` は `src/exec/schedule/fifo.ts` で実装済み、メンバー定義の許容値も 2 つに限られている。
- `fifo` の入力、片方だけ欠けた例、例外が重なった例、再生成のコマンドを足した。

#### 5.1.12. `sf-index`

- major F004: 割り当てていないコマンドを `src/commands/cli-program.ts` と `src/commands/orchestrator.ts` で洗い出し、`Q-05` に `_UNDECIDED_` で残した。割当て先は ARC と BA の判断である。
- major F011・F012 は直さない。対話型の起動の BPS（`Q-02`）と PO・QE の確認は人の判断と別の作業が要る。
- `Q-04` は `bps-deliverable-evaluation` を直して解消したため外した。実在しない `timeline` コマンドも外した。

#### 5.1.13. `ifx-cmd-ai-provider-cli`

- major F002 は当たらない。今の本文に `_TODO_`・`_ASSUMPTION_` はない。
- 採点の後に入った起動時間の上限（PJR-K8F1、`src/exec/run/agent-timeout.ts`・`src/exec/run/agent.ts`）に合わせ、「終了まで待ち続ける」という古い記述を直した。
- `timeout_seconds` は、schema が設定への参照を表せないため目印のまま残した。

### 5.2. 型の文案

- `stsd-rulebook` の「状態の判定」に足す案: 「状態の判定と遷移を実装が担う場合は、確かめるテストの場所を 1 行で示す。手順と期待結果は写さない」。
- `ifx-cmd.schema.yaml` の案: `timeout_seconds`・`max_parallel`・`max_attempts` に、設定のキーへの参照を書ける形を足す。決まった値にも未決の目印が要る状態をなくせる。

### 5.3. 残る課題と申し送り

- 未作成の辞書は `bdd-project-config`・`bdd-operations-config`・`bdd-deliverables-catalog`・`bdd-schedule-strategy`・`bdd-schedule-track`・`bdd-deliverable`・`bdd-derived-view`・`bdd-report-record` の 8 件である。
- 範囲の外の `sld-specdojo` は、job run の置き場を旧配置で書き、足したデータストアを追加の候補として扱っている。
- 範囲の外の `bdd-job-run` は、識別子の例が旧形式である。
- 範囲の外の `stsd-task-execution` は、作成済みの `bdd-exec-state`・`bdd-exec-event` を未作成と書いている。

### 5.4. 検査

- 変えた文書の `prettier`、`markdownlint`、辞書と外部 I/F の schema の検査、用語集への参照の検査は通った。
- `specdojo catalog validate` は通った。警告は未作成の文書と sample の宣言についてのもので、今回の変更によるものはない。
- cli の `lint:mermaid` は 136 件の図がすべて通った。
- 全件のテストと `docs:build` は流していない。親の検証で確かめる。

## 6. 関連ドキュメント

- [[bdd-exec-plan-result|業務データ辞書（実行計画・実行結果）]]
- [[bdd-exec-state|業務データ辞書（実行状態・計画情報）]]
- [[cdsd-planning|概念データストア定義（プロジェクトの立上と計画）]]
- [[cdsd-sharing|概念データストア定義（活用と共有）]]
- [[stsd-job-run|ステータス定義（job run）]]
- [[stsd-register-entry|ステータス定義（登録項目個票）]]
- [[stsd-routine-run|ステータス定義（定期処理の実行結果）]]
- [[bes-index|業務イベント一覧: SpecDojo]]
- [[bes-task-ready-selected|業務イベント: 実行可能タスクの選択]]
- [[bps-deliverable-evaluation|成果物評価]]
- [[br-task-selection-strategy|タスク選択戦略]]
- [[sf-index|システム化機能一覧（全体構成）]]
- [[ifx-cmd-ai-provider-cli|AI provider CLI 非対話起動のコマンド連携仕様]]
- [[prj-0001:pjr-k8f1-provider-cli-timeout|PJR-K8F1 agent の CLI の起動時間の上限]]
