---
specdojo:
  id: prj-0001:xer-pjr-smxc-20261229t070337z-3f7da17f
  type: exec-result
  task_id: PJR-SMXC
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-SMXC/20261229T070337Z-3f7da17f/plan.md
  started_at: "2026-12-29T07:03:53.912Z"
  completed_at: "2026-12-29T07:28:35.549Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- catalog validate が YAML の文書（ルートか `x-spec-meta`）の `based_on` も Markdown と同じ範囲で検査してエラーにし、用語集の schema で `status` を必須にした。移行のお知らせ 2 件、テスト、日英の標準・rulebook・リファレンスを合わせ、変更履歴の文案を個票の対応結果に書いた。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference-setup.md`: 変更
- `cli:docs/en/specdojo/rulebooks/gl-rulebook.md`: 変更
- `cli:docs/en/specdojo/standards/document-metadata-standard.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-setup.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/gl-rulebook.md`: 変更
- `cli:docs/ja/specdojo/standards/document-metadata-standard.md`: 変更
- `cli:docs/specdojo/schemas/v1/gl.schema.yaml`: 変更
- `cli:src/catalog/build-references.ts`: 変更
- `cli:src/catalog/messages/en.ts`: 変更
- `cli:src/catalog/messages/ja.ts`: 変更
- `cli:tests/src/catalog/based-on.test.ts`: 変更
- `cli:tests/src/notice/notice.test.ts`: 変更
- `cli:templates/notices/glossary-status-required-0-23.yaml`: 追加
- `cli:templates/notices/yaml-based-on-check-0-23.yaml`: 追加
- `cli:tests/docs/specdojo/schemas/gl-schema.test.ts`: 追加

## 3. 申し送り

- 個票の作業 3（手元の 3 つのプロジェクトで検査を流し、違反の件数を数える）は PM の作業として `open` のまま残した。統合の後に新しい CLI で流す。違反があると、新しい版に上げた後の commit が `catalog validate` で止まるため、上げる前に直す。prj-0001 で `based_on` を持つ YAML は `pm-roles.yaml`・`pm-review-viewpoints.yaml`・`pm-members.yaml` の 3 件で、プロダクト文書は `cli` にある。
- 変更履歴の「移行の注意」の文案 1: 用語集（`type: glossary` の YAML）は、文書の `status` が必須になりました。`status` の無い用語集は schema の検査でエラーになります。ルートに `status: draft`（人が確定した用語集は `ready`）を 1 行足してください。用語ごとの `status` とは別の項目です。`status` の無い用語集がリポジトリにあると、移行のお知らせ `glossary-status-required-0-23` が `doctor` と `notice list` に出ます（PJR-SMXC）。
- 変更履歴の「移行の注意」の文案 2: `catalog validate` が、YAML の文書（ルートか `x-spec-meta` にメタ情報を持つもの）の `based_on` も、Markdown と同じ範囲で検査してエラーにするようになりました。版を上げたら `npx specdojo catalog validate --project &lt;project-id&gt;` を流し、範囲の外と出たものは、エラーが示す `local_id` をカタログのその項目の `depends_on` に足してください。足すと依存が循環するときは、`based_on` から外します。解決できない ID と、自分自身を指す ID もエラーになります。対象になりうるリポジトリには、移行のお知らせ `yaml-based-on-check-0-23` が出ます（PJR-SMXC）。
- `CHANGELOG.md` は変えていない。文案は公開の準備で写す。
- `yaml-based-on-check-0-23` は、範囲の外を指すかを条件で書けないため、カタログがあり、空でない `based_on` を持つ YAML が `docs/` の下にあれば、違反が無いプロジェクトにも起票するまで出る。
- お知らせの判定は、お知らせを流すリポジトリだけを見る。プロダクトリポジトリの用語集は手順で確かめる。
- 日本語版の用語集の rulebook は `status: ready` のまま、実装と食い違う 1 文を消した。確定の扱いを変えるかは人が決める。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に validate:history-links の script が無い。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-SMXC` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                           | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-SMXC` | `cli`      | `feature/next-0230` | `feature/yaml-based-on-and-gl-status` | merged    | not applicable | `9a16bc1e2705f18aad604e23ecaa7611ec740f22` | 2026-12-29T07:29:06.094Z |
| `prj-0001:PJR-SMXC` | `vscode`   | `develop`           | `feature/yaml-based-on-and-gl-status` | unchanged | not applicable | not applicable (no changes)                | 2026-12-29T07:29:06.094Z |

<!-- markdownlint-enable MD013 -->
