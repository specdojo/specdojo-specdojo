---
specdojo:
  id: prj-0001:xer-pjr-mjh6-20261223t191618z-ed120c23
  type: exec-result
  task_id: PJR-MJH6
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-MJH6/20261223T191618Z-ed120c23/plan.md
  started_at: "2026-12-23T19:16:33.387Z"
  completed_at: "2026-12-23T19:32:52.309Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 英語版 7 件を新規に作成し、既存の英語版 18 件を今の原文に合わせた。`pm-review-viewpoints.yaml` の英語版は対応する行が無く変更不要だった。`document-set-guide.md` の日英に `catalog scaffold --size small` の説明を足し、英語サイトに SpecDojo の文書のメニューと単体テスト 3 件を追加した。個票の作業内容・対応結果も記入した。対象の文書は stale と出ない。追加した単体テスト・lint・訳の構造の検査は agent 側では未実行で、親の検証で確かめる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/civic-tech-starter-guide.md`: 変更
- `cli:docs/en/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/en/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/en/specdojo/guides/kata-guide.md`: 変更
- `cli:docs/en/specdojo/guides/plan-result-lifecycle-guide.md`: 変更
- `cli:docs/en/specdojo/guides/register-operation-guide.md`: 変更
- `cli:docs/en/specdojo/guides/ryu-guide.md`: 変更
- `cli:docs/en/specdojo/guides/schedule-design-guide.md`: 変更
- `cli:docs/en/specdojo/guides/specdojo-overview-guide.md`: 変更
- `cli:docs/en/specdojo/guides/use-case-guide.md`: 変更
- `cli:docs/en/specdojo/index.md`: 変更
- `cli:docs/en/specdojo/references/approach-reference.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-grade.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-register.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-setup.md`: 変更
- `cli:docs/en/specdojo/references/deliverables-reference.md`: 変更
- `cli:docs/en/specdojo/references/directory-layout-reference.md`: 変更
- `cli:docs/en/specdojo/standards/id-and-file-naming-standard.md`: 変更
- `cli:docs/ja/specdojo/guides/document-set-guide.md`: 変更
- `cli:packages/docs-site/.vitepress/config.mts`: 変更
- `cli:packages/docs-site/.vitepress/sidebar-config.ts`: 変更
- `cli:tests/packages/docs-site/sidebar-config.test.ts`: 変更
- `cli:docs/en/specdojo/exec-templates/xep-cross-deliverable-check-template.md`: 追加
- `cli:docs/en/specdojo/exec-templates/xer-cross-deliverable-check-template.md`: 追加
- `cli:docs/en/specdojo/guides/document-set-guide.md`: 追加
- `cli:docs/en/specdojo/recipes/prj-fact-ledger-recipe.md`: 追加
- `cli:docs/en/specdojo/rulebooks/prj-fact-ledger-rulebook.md`: 追加
- `cli:docs/en/specdojo/samples/kinuya-accounting-prj-fact-ledger-sample.md`: 追加
- `cli:docs/en/specdojo/templates/prj-fact-ledger-template.md`: 追加

## 3. 申し送り

- 追加した単体テスト（`tests/packages/docs-site/sidebar-config.test.ts` の英語メニュー 3 件）、lint、mermaid、訳の構造の検査、schema の検査は agent 側では実行していない。親の検証の結果で確かめる。
- 英語サイトには SpecDojo の文書のメニューが無かったため、新しいガイド 1 件だけでなく、英語版のあるガイド・リファレンス・考え方・標準を並べるメニューを作った。型の文書は載せていない。サイトをビルドした表示は未確認なので、オーケストレーターがビルドして新しいガイドを開けることを確かめる。
- `docs/en/specdojo/defaults/pm-review-viewpoints.yaml` は `title` と `check` だけの上書きで、原文の変更に対応する行が無いため変更していない。理由は個票の対応結果に書いた。
- `guides/quick-start-guide.md` の英語版は、この個票の対象外のため stale のまま残っている。
- CHANGELOG に書く事項（英語版の追加、英語メニューの追加、`catalog scaffold --size small` の説明の追加）と、用語集に無い語の一覧は、個票の対応結果に書いた。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に `validate:history-links` の script が無い。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-MJH6` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-MJH6` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-MJH6` | merged    | not applicable | `cda7d755f23588d27aef62e37b67bb1d728d913d` | 2026-12-23T19:33:39.300Z |
| `prj-0001:PJR-MJH6` | `vscode`   | `develop`              | `exec/prj-0001-PJR-MJH6` | unchanged | not applicable | not applicable (no changes)                | 2026-12-23T19:33:39.300Z |

<!-- markdownlint-enable MD013 -->
