---
specdojo:
  id: prj-0001:xer-pjr-wdh0-20261224t221218z-b672f535
  type: exec-result
  task_id: PJR-WDH0
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-WDH0/20261224T221218Z-b672f535/plan.md
  started_at: "2026-12-24T22:12:30.019Z"
  completed_at: "2026-12-24T22:25:34.093Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- R-01〜R-22、PJR-F5CM の Q-01・Q-02、PJR-4ZZ7 の Q-12 の 25 件をすべて直した。日本語版 18 文書と英語版の同じ箇所、cli:docs/en/translated-from.yaml、cli:tests/src/catalog/catalog-sizes.test.ts、個票を変えた。見送りはない。lint・型検査・単体テストは親の検証に任せた。

## 2. 変更ファイル

- `cli:docs/en/specdojo/recipes/prj-fact-ledger-recipe.md`: 変更
- `cli:docs/en/specdojo/recipes/prj-stakeholder-register-recipe.md`: 変更
- `cli:docs/en/specdojo/references/deliverables-reference.md`: 変更
- `cli:docs/en/specdojo/rulebooks/dct-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/pjr-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/pm-orchestrator-playbook-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/prj-fact-ledger-rulebook.md`: 変更
- `cli:docs/en/specdojo/templates/dct-architecture-template.yaml`: 変更
- `cli:docs/en/specdojo/templates/dct-business-acceptance-criteria-template.yaml`: 変更
- `cli:docs/en/specdojo/templates/dct-data-model-cdsd-template.yaml`: 変更
- `cli:docs/en/specdojo/templates/dct-data-model-cdt-template.yaml`: 変更
- `cli:docs/en/specdojo/templates/dct-data-model-sld-template.yaml`: 変更
- `cli:docs/en/specdojo/templates/dct-external-interface-specs-template.yaml`: 変更
- `cli:docs/en/specdojo/templates/dct-migration-planning-template.yaml`: 変更
- `cli:docs/en/specdojo/templates/dct-non-functional-requirements-template.yaml`: 変更
- `cli:docs/en/specdojo/templates/dct-operations-template.yaml`: 変更
- `cli:docs/en/specdojo/templates/dct-system-acceptance-criteria-template.yaml`: 変更
- `cli:docs/en/specdojo/templates/dct-test-specs-template.yaml`: 変更
- `cli:docs/en/translated-from.yaml`: 変更
- `cli:docs/ja/specdojo/recipes/prj-fact-ledger-recipe.md`: 変更
- `cli:docs/ja/specdojo/recipes/prj-stakeholder-register-recipe.md`: 変更
- `cli:docs/ja/specdojo/references/deliverables-reference.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/dct-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/pjr-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/pm-orchestrator-playbook-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/prj-fact-ledger-rulebook.md`: 変更
- `cli:docs/ja/specdojo/templates/dct-architecture-template.yaml`: 変更
- `cli:docs/ja/specdojo/templates/dct-business-acceptance-criteria-template.yaml`: 変更
- `cli:docs/ja/specdojo/templates/dct-data-model-cdsd-template.yaml`: 変更
- `cli:docs/ja/specdojo/templates/dct-data-model-cdt-template.yaml`: 変更
- `cli:docs/ja/specdojo/templates/dct-data-model-sld-template.yaml`: 変更
- `cli:docs/ja/specdojo/templates/dct-external-interface-specs-template.yaml`: 変更
- `cli:docs/ja/specdojo/templates/dct-migration-planning-template.yaml`: 変更
- `cli:docs/ja/specdojo/templates/dct-non-functional-requirements-template.yaml`: 変更
- `cli:docs/ja/specdojo/templates/dct-operations-template.yaml`: 変更
- `cli:docs/ja/specdojo/templates/dct-system-acceptance-criteria-template.yaml`: 変更
- `cli:docs/ja/specdojo/templates/dct-test-specs-template.yaml`: 変更
- `cli:tests/src/catalog/catalog-sizes.test.ts`: 変更

## 3. 申し送り

- prj-0001 のカタログに直す前と同じ文が残る。合わせるかは人が決める。候補: `dct-data-model-cdt` の完了条件（R-13）、`dct-migration-planning` の `mtp-index` の依存（R-19）と `dmd-index` の完了条件（R-20）、`dct-non-functional-requirements` の `nfr-index` の完了条件（R-21）、`dct-business-acceptance-criteria` の設計についての完了条件（R-22）。
- R-05 と同じ原因の PJR-GVMG の R-01（`exec-operation-guide`）は、PJR-G546 の完了条件に入っているため、ここでは変えていない。
- R-14 で `sld-specdojo` の文を使ったため、保管場所定義のひな形の 2 つめの完了条件の役割が `QE` から `OPS` に替わった。
- R-10 の一覧に依存の指定がないため、`tsd-_TERM_` の `depends_on` は空のままにした。
- CHANGELOG に書く行の文案は、個票の対応結果「CHANGELOG に書く事項」にある。
- `docs:build` と採点は、統合の後にオーケストレーターが確かめる。
- worktree の `tmp/wdh0-edit.mjs` と `tmp/wdh0-hash.mjs` は使わなかった作業用ファイルで、削除に承認が要るため残っている。commit の対象外なので消してよい。
- 適用外の検証: `npm run validate:history-links`（プロジェクトの package.json に `validate:history-links` script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-WDH0` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch           | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-WDH0` | `cli`      | `feature/regrade-1225-fixes` | `exec/prj-0001-PJR-WDH0` | merged    | not applicable | `b11a16691ede7415970b2ce36dff46b557226d4e` | 2026-12-24T22:26:26.186Z |
| `prj-0001:PJR-WDH0` | `vscode`   | `develop`                    | `exec/prj-0001-PJR-WDH0` | unchanged | not applicable | not applicable (no changes)                | 2026-12-24T22:26:26.186Z |

<!-- markdownlint-enable MD013 -->
