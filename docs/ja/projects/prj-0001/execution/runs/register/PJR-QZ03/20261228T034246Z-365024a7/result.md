---
specdojo:
  id: prj-0001:xer-pjr-qz03-20261228t034246z-365024a7
  type: exec-result
  task_id: PJR-QZ03
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-QZ03/20261228T034246Z-365024a7/plan.md
  started_at: "2026-12-28T03:43:19.966Z"
  completed_at: "2026-12-28T04:39:18.716Z"
  agent: agy-opus-executor
---

# Edit Result

## 1. 実施内容

- 標準・日英 rulebook・検査メッセージとテストを整え、個票に結果と CHANGELOG 文案を記録した。

## 2. 変更ファイル

- `cli:./`: 1 件（変更 1 件）
- `cli:docs/en/specdojo/rulebooks/`: 37 件（変更 37 件）
- `cli:docs/en/specdojo/standards/`: 1 件（変更 1 件）
- `cli:docs/ja/specdojo/rulebooks/`: 40 件（変更 40 件）
- `cli:docs/ja/specdojo/standards/`: 1 件（変更 1 件）
- `cli:src/catalog/`: 1 件（変更 1 件）
- `cli:src/catalog/messages/`: 2 件（変更 2 件）
- `cli:tests/docs/specdojo/`: 1 件（追加 1 件）
- `cli:tests/fixtures/catalog-locale/`: 2 件（変更 2 件）
- `cli:tests/src/catalog/`: 1 件（変更 1 件）

## 3. 申し送り

- CHANGELOG の修正区分には、`based_on` の範囲と循環時の扱いの明文化、37 種の rulebook からの参照、カタログ検査エラーの対処案内を記載する。
- CHANGELOG の修正区分には、`bdd`・`pm-members`・`ifx-file` とメタ情報標準の検査コマンド修正、および `BEL` から `BES Index` への呼称修正を記載する。
- 型ごとの例示や同梱テンプレートの依存関係について、個票の 5.3 および 5.5 に将来の扱いと残課題を記録した。
- 適用外の検証: `npm run validate:history-links`（project リポジトリに validate:history-links script が存在しない。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-QZ03` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                       | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | --------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-QZ03` | `cli`      | `feature/next-0230` | `feature/based-on-range-standard` | merged    | not applicable | `5d3f7f264082c387ac4ad21d714eeeb25c22565e` | 2026-12-28T04:39:50.935Z |
| `prj-0001:PJR-QZ03` | `vscode`   | `develop`           | `feature/based-on-range-standard` | unchanged | not applicable | not applicable (no changes)                | 2026-12-28T04:39:50.935Z |

<!-- markdownlint-enable MD013 -->
