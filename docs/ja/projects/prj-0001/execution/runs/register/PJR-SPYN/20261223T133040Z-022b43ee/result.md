---
specdojo:
  id: prj-0001:xer-pjr-spyn-20261223t133040z-022b43ee
  type: exec-result
  task_id: PJR-SPYN
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-SPYN/20261223T133040Z-022b43ee/plan.md
  started_at: "2026-12-23T13:30:58.410Z"
  completed_at: "2026-12-23T13:50:28.459Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- YAML の雛形 31 件と cli:docs/en/specdojo/index.md を英訳した。`kata_locale:` en でも catalog scaffold・catalog plan・init が日本語の雛形を使う不具合を直し、英語の雛形からの作成と catalog validate・build が通ることをテストで確かめた。translations.test.ts は件数の増加で 15 秒の上限を超えることがあったため、このテストの上限だけを 60 秒に延ばした。個票の作業内容・対応結果・関連ドキュメントを更新した。

## 2. 変更ファイル

- `cli:src/catalog/plan.ts`: 変更
- `cli:src/catalog/scaffold.ts`: 変更
- `cli:src/init/init.ts`: 変更
- `cli:src/shared/template-resolution.ts`: 変更
- `cli:tests/docs/specdojo/translations.test.ts`: 変更
- `cli:tests/src/docs/template-resolution.test.ts`: 変更
- `cli:tests/src/init/init-locale.test.ts`: 変更
- `cli:docs/en/specdojo/index.md`: 追加
- `cli:docs/en/specdojo/templates/agent-members-template.yaml`: 追加
- `cli:docs/en/specdojo/templates/dct-architecture-template.yaml`: 追加
- `cli:docs/en/specdojo/templates/dct-business-acceptance-criteria-template.yaml`: 追加
- `cli:docs/en/specdojo/templates/dct-business-model-bes-template.yaml`: 追加
- `cli:docs/en/specdojo/templates/dct-business-model-bps-template.yaml`: 追加
- `cli:docs/en/specdojo/templates/dct-business-model-br-template.yaml`: 追加
- `cli:docs/en/specdojo/templates/dct-data-flow-template.yaml`: 追加
- `cli:docs/en/specdojo/templates/dct-data-model-bdd-template.yaml`: 追加
- `cli:docs/en/specdojo/templates/dct-data-model-ccd-template.yaml`: 追加
- `cli:docs/en/specdojo/templates/dct-data-model-cdsd-template.yaml`: 追加
- `cli:docs/en/specdojo/templates/dct-data-model-cdt-template.yaml`: 追加
- `cli:docs/en/specdojo/templates/dct-data-model-cld-template.yaml`: 追加
- `cli:docs/en/specdojo/templates/dct-data-model-sld-template.yaml`: 追加
- `cli:docs/en/specdojo/templates/dct-data-model-stsd-template.yaml`: 追加
- `cli:docs/en/specdojo/templates/dct-external-interface-specs-template.yaml`: 追加
- `cli:docs/en/specdojo/templates/dct-glossary-template.yaml`: 追加
- `cli:docs/en/specdojo/templates/dct-impact-analysis-template.yaml`: 追加
- `cli:docs/en/specdojo/templates/dct-migration-planning-template.yaml`: 追加
- `cli:docs/en/specdojo/templates/dct-non-functional-requirements-template.yaml`: 追加
- `cli:docs/en/specdojo/templates/dct-operations-template.yaml`: 追加
- `cli:docs/en/specdojo/templates/dct-project-definition-template.yaml`: 追加
- `cli:docs/en/specdojo/templates/dct-project-management-template.yaml`: 追加
- `cli:docs/en/specdojo/templates/dct-system-acceptance-criteria-template.yaml`: 追加
- `cli:docs/en/specdojo/templates/dct-system-design-template.yaml`: 追加
- `cli:docs/en/specdojo/templates/dct-system-functions-template.yaml`: 追加
- `cli:docs/en/specdojo/templates/dct-test-specs-template.yaml`: 追加
- `cli:docs/en/specdojo/templates/dct-user-interface-model-template.yaml`: 追加
- `cli:docs/en/specdojo/templates/ifx-cmd-template.yaml`: 追加
- `cli:docs/en/specdojo/templates/ifx-index-template.yaml`: 追加
- `cli:docs/en/specdojo/templates/pm-members-template.yaml`: 追加
- `cli:docs/en/specdojo/templates/pm-roles-template.yaml`: 追加
- `cli:tests/src/catalog/english-templates.test.ts`: 追加

## 3. 申し送り

- YAML の英語版は `translated_from` を持たないため、原文が変わっても index stale-translations では古さが分からない。構造の違いは追加したテストで見つかるが、文だけの変更は見つからない。
- sld の名前が、用語集（保管場所一覧）と雛形・成果物リファレンス（保管場所定義）で食い違っている。原文の側の問題なので変えていない。
- 一時ファイル cli:tmp/spyn/（git の管理外）は、削除のコマンドが許可されず残っている。
- 型検査、lint・schema・単体テスト・結合テストの全件は、親の検証に任せる。
- 適用外の検証: `npm run validate:history-links`（project の package.json にこの script が無い。個票の参照は wikilink とインラインコードだけで書いた。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-SPYN` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-SPYN` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-SPYN` | merged    | not applicable | `d0db4a6f4e8e821331868598b328046ce3ab6109` | 2026-12-23T13:51:29.288Z |
| `prj-0001:PJR-SPYN` | `vscode`   | `develop`              | `exec/prj-0001-PJR-SPYN` | unchanged | not applicable | not applicable (no changes)                | 2026-12-23T13:51:29.288Z |

<!-- markdownlint-enable MD013 -->
