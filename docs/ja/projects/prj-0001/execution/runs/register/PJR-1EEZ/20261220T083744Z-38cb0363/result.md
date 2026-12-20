---
specdojo:
  id: prj-0001:xer-pjr-1eez-20261220t083744z-38cb0363
  type: exec-result
  task_id: PJR-1EEZ
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-1EEZ/20261220T083744Z-38cb0363/plan.md
  started_at: "2026-12-20T08:37:52.460Z"
  completed_at: "2026-12-20T08:55:19.314Z"
  agent: terra-executor
---

# Edit Result

## 1. 実施内容

- 型インポートの lint エラーを修正し、指定された ESLint 検査と関連テストを通過した。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/record-event-versioning-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-setup.md`: 変更
- `cli:docs/ja/specdojo/standards/schema-versioning-standard.md`: 変更
- `cli:docs/specdojo/schemas/v1/notice.schema.yaml`: 変更
- `cli:packages/update/src/notices.d.ts`: 変更
- `cli:packages/update/src/notices.js`: 変更
- `cli:src/notice/notice.ts`: 変更
- `cli:templates/notices/yaml-modeline-schema-url-0-19.yaml`: 変更
- `cli:tests/packages/update/notices.test.ts`: 変更
- `cli:tests/src/init/init-onboarding.integration.test.ts`: 変更
- `cli:tests/src/notice/notice.test.ts`: 変更

## 3. 申し送り

- CHANGELOG に書く事項: 相対 modeline が残る場合に限り移行のお知らせを表示する。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-1EEZ` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                      | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-1EEZ` | `cli`      | `feature/prj-0001/notice-files-contain` | `exec/prj-0001-PJR-1EEZ` | merged    | not applicable | `03afe11a46e278d76461efc19855e3ba30b07ef8` | 2026-12-20T09:03:34.177Z |
| `prj-0001:PJR-1EEZ` | `vscode`   | `develop`                               | `exec/prj-0001-PJR-1EEZ` | unchanged | not applicable | not applicable (no changes)                | 2026-12-20T09:03:34.177Z |

<!-- markdownlint-enable MD013 -->
