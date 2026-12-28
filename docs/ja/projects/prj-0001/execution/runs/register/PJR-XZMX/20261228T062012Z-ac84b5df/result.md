---
specdojo:
  id: prj-0001:xer-pjr-xzmx-20261228t062012z-ac84b5df
  type: exec-result
  task_id: PJR-XZMX
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-XZMX/20261228T062012Z-ac84b5df/plan.md
  started_at: "2026-12-28T06:20:54.852Z"
  completed_at: "2026-12-28T07:30:10.437Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 指摘 14 件を書き方の標準の日本語版・英語版に反映し、雛形 4 件・rulebook 11 件・ガイド 4 件・テスト 1 件を合わせ、個票の作業内容と対応結果を書いた。S-1 と Sa-1 に当たる文は変えていない。catalog validate の「no rulebook declares it」は 17 件から 0 件、古い翻訳は 470 件中 0 件。translation-structure は実行の許可が得られず未実行で、lint・テスト・schema の検査とあわせて親の検証で確かめる。

## 2. 変更ファイル

- `cli:docs/en/`: 1 件（変更 1 件）
- `cli:docs/en/specdojo/guides/`: 3 件（変更 3 件）
- `cli:docs/en/specdojo/philosophy/`: 1 件（変更 1 件）
- `cli:docs/en/specdojo/references/`: 1 件（変更 1 件）
- `cli:docs/en/specdojo/rulebooks/`: 11 件（変更 11 件）
- `cli:docs/en/specdojo/standards/`: 9 件（変更 9 件）
- `cli:docs/en/specdojo/templates/`: 4 件（変更 4 件）
- `cli:docs/ja/specdojo/guides/`: 4 件（変更 4 件）
- `cli:docs/ja/specdojo/philosophy/`: 1 件（変更 1 件）
- `cli:docs/ja/specdojo/references/`: 1 件（変更 1 件）
- `cli:docs/ja/specdojo/rulebooks/`: 11 件（変更 11 件）
- `cli:docs/ja/specdojo/standards/`: 9 件（変更 9 件）
- `cli:docs/ja/specdojo/templates/`: 4 件（変更 4 件）
- `cli:tests/src/catalog/`: 1 件（変更 1 件）

## 3. 申し送り

- CHANGELOG に書く事項: 標準とガイドの検査コマンドを利用者のリポジトリで動く npx の形に直し、配布物に無い指示書への参照を消した。「次に読む文書」を文書の数で 2〜4 件と決めた。共通ラベルの意味をドキュメントメタ情報標準にまとめた。雛形のプレースホルダの決まりを足した（`dct-architecture-template` の `_CONTEXT_` は `_CONTEXT_NAME_`、`cdfd-template`・`cdfd-uc-template` の `id` は `_LOCAL_ID_`、`sysd-critical-flows-template` の `part_of` は削除）。通しの sample 17 件を rulebook から引けるようにした。
- 案と違う判断: Sa-4 は改名せず標準に例外を書いた（Job は `id` とファイル名の一致が必須）。T-2 は `cdr-template` の `applyTo` を例外として残した（rulebook が必須とする）。S-3 は Recipe 記述標準の写しも直した。G-1 は上限 4 件の案を選び、`schedule-design-guide` は変えず `specdojo-philosophy` を 5 文書から 4 文書にした。
- S-1（章の名前）と Sa-1（表の前の 1 文）は indie の判断待ち。
- 通しの sample が draft のため、`index kata-column` の警告が 12 件増えた。sample を確定すれば消える。
- `npm run lint:fm` が recipe 2 件と rulebook 13 件の本文に残っている。標準・ガイドではないため変えていない。
- translation-structure は実行の許可が得られず未実行。親の検証で確かめること。
- `tmp/xzmx/` の `ja.py`・`kata.py` は削除の許可が得られず残っている。未実行で不要なので消してよい。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-XZMX` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                         | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ----------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-XZMX` | `cli`      | `feature/next-0230` | `feature/authoring-standards-fixes` | merged    | not applicable | `6fd0bcd38742ce2d1c35ded72a74deead9c14d4f` | 2026-12-28T07:30:38.307Z |
| `prj-0001:PJR-XZMX` | `vscode`   | `develop`           | `feature/authoring-standards-fixes` | unchanged | not applicable | not applicable (no changes)                | 2026-12-28T07:30:38.307Z |

<!-- markdownlint-enable MD013 -->
