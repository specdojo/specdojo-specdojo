---
specdojo:
  id: prj-0001:xer-pjr-vxvm-20261228t061002z-28c04f29
  type: exec-result
  task_id: PJR-VXVM
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-VXVM/20261228T061002Z-28c04f29/plan.md
  started_at: "2026-12-28T06:10:18.004Z"
  completed_at: "2026-12-28T07:11:51.902Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- 英語版の予約語の表は、ほかの行と同じ「`**`日本語の表示名`**` (english)」の形を保った。テストの許可の一覧に「標準」「作成ルール」「作成手順」「記述例」「雛形」を足し、使われなくなった「ルール」を外した。理由は個票の対応結果に書いた。検査は流していない。

## 2. 変更ファイル

- `cli:docs/en/specdojo/rulebooks/pm-raci-rulebook.md`: 変更
- `cli:docs/en/specdojo/standards/git-branching-standard.md`: 変更
- `cli:docs/en/specdojo/standards/id-and-file-naming-standard.md`: 変更
- `cli:docs/en/specdojo/standards/job-definition-standard.md`: 変更
- `cli:docs/en/specdojo/standards/people-and-organization-definition-standard.md`: 変更
- `cli:docs/en/specdojo/standards/rulebook-authoring-standard.md`: 変更
- `cli:docs/en/specdojo/standards/translation-standard.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/pm-raci-rulebook.md`: 変更
- `cli:docs/ja/specdojo/standards/git-branching-standard.md`: 変更
- `cli:docs/ja/specdojo/standards/id-and-file-naming-standard.md`: 変更
- `cli:docs/ja/specdojo/standards/job-definition-standard.md`: 変更
- `cli:docs/ja/specdojo/standards/people-and-organization-definition-standard.md`: 変更
- `cli:docs/ja/specdojo/standards/rulebook-authoring-standard.md`: 変更
- `cli:docs/ja/specdojo/standards/translation-standard.md`: 変更
- `cli:tests/docs/specdojo/english-docs-japanese.test.ts`: 変更

## 3. 申し送り

- 決めること D-1〜D-3 は indie の判断待ちで、当たる文は変えていない。
- 他の文書（ガイドと製品の設計書）の記述例に残る `claude-reporter` などの別名は、指摘の範囲外のため変えていない。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-VXVM` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                      | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | -------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-VXVM` | `cli`      | `feature/next-0230` | `feature/standards-review-fixes` | merged    | not applicable | `b8874494ed0f635fb5adb88389610f518ed96910` | 2026-12-28T07:12:30.901Z |
| `prj-0001:PJR-VXVM` | `vscode`   | `develop`           | `feature/standards-review-fixes` | unchanged | not applicable | not applicable (no changes)                | 2026-12-28T07:12:30.901Z |

<!-- markdownlint-enable MD013 -->
