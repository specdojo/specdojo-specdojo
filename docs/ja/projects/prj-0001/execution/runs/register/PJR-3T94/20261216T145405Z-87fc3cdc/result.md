---
specdojo:
  id: prj-0001:xer-pjr-3t94-20261216t145405z-87fc3cdc
  type: exec-result
  task_id: PJR-3T94
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-3T94/20261216T145405Z-87fc3cdc/plan.md
  started_at: "2026-12-16T14:54:27.443Z"
  completed_at: "2026-12-16T15:02:19.205Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 要求から仕様・テストへの対応表が生成するビューであることと生成のコマンドを成果物リファレンスに明記し、推奨の置き場を `controls/generated/traceability/` に揃えた。変更は cli:docs/ja/specdojo/references/deliverables-reference.md、cli:docs/ja/specdojo/references/command-reference.md、cli:docs/ja/specdojo/rulebooks/trc-requirements-to-specs-rulebook.md、cli:docs/ja/specdojo/guides/docs-structure-guide.md と個票。トラック設計ガイド、ID・ファイル命名標準、全体概要ガイド、ディレクトリ配置リファレンス、ドキュメントメタ情報標準は確かめて変更不要と判断した。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/docs-structure-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference.md`: 変更
- `cli:docs/ja/specdojo/references/deliverables-reference.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/trc-requirements-to-specs-rulebook.md`: 変更

## 3. 申し送り

- CHANGELOG に書く事項（区分: 変更）: 要求から仕様・テストへの対応表が手で作る成果物ではなく生成するビューであることを成果物リファレンスに明記し、推奨の置き場を `controls/generated/traceability/` に揃えました。コマンドリファレンスの `trace specs` の設定の例と、`trc-requirements-to-specs` の rulebook の置き場・文書 ID の説明も合わせています。出力先は今までどおり設定の `out` で変えられ、コマンドの動作は変わりません（PJR-3T94）。
- 要判断: prj-0001 の成果物カタログ `dct-test-specs.yaml` は `trc-requirements-to-specs` を `080-test-specs/070-traceability/` の `kind: work` の成果物として宣言している（文書は未作成）。rulebook では `out` を変える形として認められるが、推奨の置き場とは違う。宣言を外すか残すかを決める必要がある。範囲の外のため直していない。
- コマンドリファレンスの `test-docs generate` の例の `trace.out` は `docs/ja/projects/prj-0001/trc-requirements-to-tests.md` のまま。非推奨の型の生成の例のため、派生レポートの実装のときに見直す。
- cli と project の `.gitignore` は `docs/**/generated/*` を除外するため、推奨の置き場の対応表は Git に残らない。CI の新しい checkout で `trace specs --check` を使うなら、先に生成するか `out` を変える必要がある。対応表を追跡するかの決まりは、確かめた文書にはない。
- 設定の例の `id` は YAML のコメントで示した。`cli:tests/src/trace/specs-sample.test.ts` が、例から生成した結果を `&lt;project-id&gt;:` の付かない既定の `id` で sample と照合するため。このテストは親の検証で確かめる。
- 残りの作業: 差分の確認、cli の develop への取り込み、grade は run の後にオーケストレーターが行う。
- 適用外の検証: `npm run validate:history-links`（project の package.json に `validate:history-links` script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-3T94` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch         | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | -------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-3T94` | `cli`      | `feature/docs-review-1216` | `exec/prj-0001-PJR-3T94` | merged    | not applicable | `ad1c9a6b8d7d1cf1d53199fb93de6738bc859f8d` | 2026-12-16T15:03:06.470Z |
| `prj-0001:PJR-3T94` | `vscode`   | `develop`                  | `exec/prj-0001-PJR-3T94` | unchanged | not applicable | not applicable (no changes)                | 2026-12-16T15:03:06.470Z |

<!-- markdownlint-enable MD013 -->
