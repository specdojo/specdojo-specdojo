---
specdojo:
  id: prj-0001:xer-pjr-0ef1-20261229t025117z-8569af7b
  type: exec-result
  task_id: PJR-0EF1
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-0EF1/20261229T025117Z-8569af7b/plan.md
  started_at: "2026-12-29T02:51:33.599Z"
  completed_at: "2026-12-29T06:04:42.992Z"
  agent: terra-executor
---

# Edit Result

## 1. 実施内容

- 外部連携・画面・CLI の型 5 種の template を日英で仕上げ、YAML の template に `leading_comment_template` を足した。`deliverable scaffold --target` の後処理と docs-lint の照合を `x-spec-meta` に対応させ、標準・成果物リファレンス・翻訳元のハッシュ・個票を合わせた。追加した単体テストは executor では流しておらず、親の検証で確かめる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/deliverables-reference.md`: 変更
- `cli:docs/en/specdojo/rulebooks/clis-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/ifx-api-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/ifx-file-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/ifx-msg-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/uis-rulebook.md`: 変更
- `cli:docs/en/specdojo/standards/document-metadata-standard.md`: 変更
- `cli:docs/en/translated-from.yaml`: 変更
- `cli:docs/ja/specdojo/references/deliverables-reference.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/clis-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/ifx-api-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/ifx-file-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/ifx-msg-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/uis-rulebook.md`: 変更
- `cli:docs/ja/specdojo/standards/document-metadata-standard.md`: 変更
- `cli:packages/docs-lint/src/deliverable-type.cjs`: 変更
- `cli:src/catalog/generate.ts`: 変更
- `cli:tests/packages/docs-lint/yaml-deliverable-type.test.ts`: 変更
- `cli:tests/src/catalog/english-templates.test.ts`: 変更
- `cli:tests/src/catalog/generate.test.ts`: 変更
- `cli:tests/src/deliverable/scaffold.test.ts`: 変更
- `cli:docs/en/specdojo/templates/clis-template.md`: 追加
- `cli:docs/en/specdojo/templates/ifx-api-template.yaml`: 追加
- `cli:docs/en/specdojo/templates/ifx-file-template.yaml`: 追加
- `cli:docs/en/specdojo/templates/ifx-msg-template.yaml`: 追加
- `cli:docs/en/specdojo/templates/uis-template.md`: 追加
- `cli:docs/ja/specdojo/templates/clis-template.md`: 追加
- `cli:docs/ja/specdojo/templates/ifx-api-template.yaml`: 追加
- `cli:docs/ja/specdojo/templates/ifx-file-template.yaml`: 追加
- `cli:docs/ja/specdojo/templates/ifx-msg-template.yaml`: 追加
- `cli:docs/ja/specdojo/templates/uis-template.md`: 追加

## 3. 申し送り

- 使い捨てのリポジトリでの `deliverable scaffold` は executor の中では流せないため未実施。同梱の template 10 件（5 種 × 日英）を展開の関数に通す単体テストで代えた。実物の確認はオーケストレーターが行う。
- 指示に無かった修正: `deliverable scaffold --target` の後処理が、YAML のルートへ `id`・`status`・`rulebook` を書き足し、先頭のコメントも落としていた。`x-spec-meta` があればその中へ書き、先頭のコメントを残すようにした。
- 指示に無かった修正: docs-lint の `type` の照合が `metadata_template` の直下だけを見ていたため、中の `x-spec-meta` も見るようにした。
- 専用の schema が無い 3 種は、template の先頭を `# specdojo-schema: none reason=template` とした。`validate=false` は schema の modeline が無いと検査に通らないため。
- CHANGELOG に書く事項: 追加 — 外部 API・外部ファイル・外部メッセージ連携、画面、CLI の仕様の template を日英で足した。`deliverable scaffold` がこれらの型で template を使う。
- CHANGELOG に書く事項: 追加 — YAML の template で、生成物の先頭へ出すコメントを `leading_comment_template` に書けるようにした。
- CHANGELOG に書く事項: 修正 — `deliverable scaffold --target` が、メタ情報を `x-spec-meta` に置く YAML のルートへ `id`・`status`・`rulebook` を書き足さないようにした。
- CHANGELOG に書く事項: 修正 — `specdojo-docs-lint yaml-schema` が、template の `metadata_template` の中の `x-spec-meta` の `type` も rulebook の宣言と照合するようにした。
- 後続の候補: `bdd-template`・`gl-template` は、生成の後に modeline の行を手で足す案内を持つ。`leading_comment_template` で置き換えられるが、この項目の範囲外のため変えていない。
- 作業用の `tmp/probe.py` は、削除のコマンドが許可されず project の worktree に残っている。commit の対象外。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-0EF1` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                      | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | -------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-0EF1` | `cli`      | `feature/next-0230` | `feature/templates-interface-ui` | merged    | not applicable | `f1af37b8676c16a2a0541ae46a80e0e87b0aea4a` | 2026-12-29T06:05:14.990Z |
| `prj-0001:PJR-0EF1` | `vscode`   | `develop`           | `feature/templates-interface-ui` | unchanged | not applicable | not applicable (no changes)                | 2026-12-29T06:05:14.990Z |

<!-- markdownlint-enable MD013 -->
