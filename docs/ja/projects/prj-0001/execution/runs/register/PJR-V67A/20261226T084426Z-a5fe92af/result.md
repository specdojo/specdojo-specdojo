---
specdojo:
  id: prj-0001:xer-pjr-v67a-20261226t084426z-a5fe92af
  type: exec-result
  task_id: PJR-V67A
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-V67A/20261226T084426Z-a5fe92af/plan.md
  started_at: "2026-12-26T08:46:48.064Z"
  completed_at: "2026-12-26T09:06:10.261Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- `exec plan` が plan に `run_state: not_started` を書き、実行の開始時に外すようにした。`exec validate`（通常・`--records-only`・`--commit`）は、この印がある plan だけの run を欠けとして扱わない。実行を始めた後の欠けは今までどおり報告する。テスト、schema、日英の文書、個票の対応結果を更新した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/plan-result-lifecycle-guide.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-exec.md`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/bdd-exec-plan-result.yaml`: 変更
- `cli:docs/ja/specdojo/guides/plan-result-lifecycle-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-exec.md`: 変更
- `cli:docs/specdojo/schemas/v1/exec-plan-frontmatter.schema.yaml`: 変更
- `cli:src/exec/commands.ts`: 変更
- `cli:src/exec/results.ts`: 変更
- `cli:src/exec/types.ts`: 変更
- `cli:src/exec/validate-records-commit.ts`: 変更
- `cli:src/exec/validate-records.ts`: 変更
- `cli:tests/src/exec/validate-records-commit.integration.test.ts`: 変更
- `cli:src/exec/planned-run.ts`: 追加
- `cli:tests/src/exec/planned-run.integration.test.ts`: 追加
- `cli:tests/src/exec/planned-run.test.ts`: 追加

## 3. 申し送り

- この版より前の `exec plan` で作った run には印が無いため、警告が続く。要らない run はディレクトリを消し、要る run は `exec plan` をやり直す。
- 印を知らない古い版の CLI は、計画だけの run を今までどおり欠けとして報告する。
- CHANGELOG に書く事項（区分: 修正）の文案は、個票の対応結果の「CHANGELOG に書く事項」にある。`CHANGELOG.md` は変えていない。
- 保護された設定の変更は要らない。
- `init`・起票・`exec plan`・`exec validate` の通しの確認は、CLI の直接起動が許可されなかったため、`cli:tests/src/exec/planned-run.integration.test.ts` の中から各コマンドの処理を呼んで行った。
- 適用外の検証: `npm run validate:history-links`（project の package.json に `validate:history-links` script が無い（実行すると Missing script になる）。個票の参照は wikilink とインラインコードだけで書いた）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-V67A` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch         | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | -------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-V67A` | `cli`      | `feature/completion-rules` | `exec/prj-0001-PJR-V67A` | merged    | not applicable | `b396a25fc1fb0b8894b2dd27788c25519928bca4` | 2026-12-26T09:07:12.766Z |
| `prj-0001:PJR-V67A` | `vscode`   | `develop`                  | `exec/prj-0001-PJR-V67A` | unchanged | not applicable | not applicable (no changes)                | 2026-12-26T09:07:12.766Z |

<!-- markdownlint-enable MD013 -->
