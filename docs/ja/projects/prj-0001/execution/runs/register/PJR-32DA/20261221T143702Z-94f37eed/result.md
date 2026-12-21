---
specdojo:
  id: prj-0001:xer-pjr-32da-20261221t143702z-94f37eed
  type: exec-result
  task_id: PJR-32DA
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-32DA/20261221T143702Z-94f37eed/plan.md
  started_at: "2026-12-21T14:37:15.295Z"
  completed_at: "2026-12-21T15:39:06.891Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- PJR-32DA の対象 13 文書（bdd-exec-plan-result、bdd-exec-state、cdsd-planning、cdsd-sharing、stsd-job-run、stsd-register-entry、stsd-routine-run、bes-index、bes-task-ready-selected、bps-deliverable-evaluation、br-task-selection-strategy、sf-index、ifx-cmd-ai-provider-cli）を、採点の指摘・型・実装と照らして直し、個票の作業内容・対応結果・関連ドキュメントを実績で埋めた。major は文書ごとに、直した内容か直さない理由を個票に書いた。status・型・src・範囲の外の文書・CHANGELOG.md は変えていない。親 runner の担当である cli の lint:mermaid を 1 回流したが、すべて通り、ファイルは変えていない。全件のテストと docs:build は流しておらず、親の検証で確かめる。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/020-data-model/bdd-exec-plan-result.yaml`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/bdd-exec-state.yaml`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/cdsd-planning.md`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/cdsd-sharing.md`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/stsd-job-run.md`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/stsd-register-entry.md`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/stsd-routine-run.md`: 変更
- `cli:docs/ja/product/010-business-specs/030-business-model/bes-index.md`: 変更
- `cli:docs/ja/product/010-business-specs/030-business-model/bes-task-ready-selected.md`: 変更
- `cli:docs/ja/product/010-business-specs/030-business-model/bps-deliverable-evaluation.md`: 変更
- `cli:docs/ja/product/010-business-specs/030-business-model/br-task-selection-strategy.md`: 変更
- `cli:docs/ja/product/010-business-specs/050-system-functions/sf-index.md`: 変更
- `cli:docs/ja/product/020-external-interface-specs/ifx-cmd-ai-provider-cli.yaml`: 変更

## 3. 申し送り

- 人の判断: sf-index の Q-05。機能一覧に割り当てていないコマンド（orchestrator の watch 系・night・integration-tests・inbox-triage・handoff・brief、coordinator、notice）を、既存の機能へ割り当てるか、機能を分けるかを ARC と BA が決める。
- 人の判断: sf-index の Q-02（対話型の起動の BPS を作るか対象外とするか）と、sf-index・bes-index の PO・QE の確認が残る。文書の手直しでは満たせない。
- 人の判断: exec result の `block_reason` を exec-result-frontmatter.schema.yaml に足すかを決める。実装の型は持つが schema に定義がなく、型が検査されない。
- 人の判断: bes-task-ready-selected の並列選択要求識別子。bdd-exec-event に並列の要求を表す項目がなく、項目を足すかを決める。
- 人の判断: stsd-register-entry の M-01（業務条件を CLI で強制するか）と、stsd-job-run の異常終了した試行の確定の方法・結果の訂正の可否。
- 人の判断: cdsd-sharing の費用・作業記録の記録単位と、監視結果・報告記録の保管先・保持期間・公開範囲。
- 未作成の業務データ辞書 8 件（bdd-project-config、bdd-operations-config、bdd-deliverables-catalog、bdd-schedule-strategy、bdd-schedule-track、bdd-deliverable、bdd-derived-view、bdd-report-record）があるため、cdsd-planning と cdsd-sharing の `_TODO_` は残る。
- 範囲の外の sld-specdojo は、job run の置き場を旧配置の jobs/runs で書き、今回 cdsd に足したデータストアを追加の候補として扱っている。更新が要る。
- 範囲の外の bdd-job-run は識別子の例が旧形式の JBR- で、stsd-task-execution は作成済みの bdd-exec-state・bdd-exec-event を未作成と書いている。更新が要る。
- 型の文案: stsd-rulebook の「状態の判定」に、確かめるテストの場所を 1 行で示すことを足す。ifx-cmd.schema.yaml の `timeout_seconds`・`max_parallel`・`max_attempts` に、設定のキーへの参照を書ける形を足す。詳細は個票の「型の文案」にある。
- 適用外の検証: `npm run validate:history-links`（project の package.json に validate:history-links の定義がない。cli の同名の検査は cli の中のファイルだけを対象とし、流しても対象が 0 件だったため、個票の検査にならない。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-32DA` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                               | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------------------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-32DA` | `cli`      | `feature/prj-0001/fix-needs-work-business-specs` | `exec/prj-0001-PJR-32DA` | merged    | not applicable | `f076a462b0d3493aa7ea7a86b08a3eb82fb88de9` | 2026-12-21T15:39:42.196Z |
| `prj-0001:PJR-32DA` | `vscode`   | `develop`                                        | `exec/prj-0001-PJR-32DA` | unchanged | not applicable | not applicable (no changes)                | 2026-12-21T15:39:42.196Z |

<!-- markdownlint-enable MD013 -->
