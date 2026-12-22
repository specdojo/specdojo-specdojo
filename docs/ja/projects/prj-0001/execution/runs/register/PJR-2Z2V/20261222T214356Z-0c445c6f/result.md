---
specdojo:
  id: prj-0001:xer-pjr-2z2v-20261222t214356z-0c445c6f
  type: exec-result
  task_id: PJR-2Z2V
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-2Z2V/20261222T214356Z-0c445c6f/plan.md
  started_at: "2026-12-22T21:44:07.753Z"
  completed_at: "2026-12-22T21:56:35.687Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 完了条件の 16 件の英語版を `cli:docs/en/specdojo/` に作成した（新規 14 件、`sf-index` の 2 件は今の原文から訳し直し）。`status` は draft、`translated_from` は今の形式。日本語の残りは 0 件、wikilink の ID と順序は原文と一致。個票の作業内容と対応結果も更新した。構造の検査は sandbox で起動が許可されず、親の検証に任せた。

## 2. 変更ファイル

- `cli:docs/en/specdojo/rulebooks/sf-index-rulebook.md`: 変更
- `cli:docs/en/specdojo/samples/sf-index-sample.md`: 変更
- `cli:docs/en/specdojo/recipes/sysd-critical-flows-recipe.md`: 追加
- `cli:docs/en/specdojo/recipes/sysd-cross-cutting-policy-recipe.md`: 追加
- `cli:docs/en/specdojo/recipes/sysd-index-recipe.md`: 追加
- `cli:docs/en/specdojo/rulebooks/sf-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/sysd-critical-flows-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/sysd-cross-cutting-policy-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/sysd-index-rulebook.md`: 追加
- `cli:docs/en/specdojo/samples/sf-sample.md`: 追加
- `cli:docs/en/specdojo/samples/sld-sample.md`: 追加
- `cli:docs/en/specdojo/samples/sysd-critical-flows-sample.md`: 追加
- `cli:docs/en/specdojo/samples/sysd-cross-cutting-policy-sample.md`: 追加
- `cli:docs/en/specdojo/samples/sysd-index-sample.md`: 追加
- `cli:docs/en/specdojo/templates/sysd-critical-flows-template.md`: 追加
- `cli:docs/en/specdojo/templates/sysd-cross-cutting-policy-template.md`: 追加

## 3. 申し送り

- 構造の検査（`translation-structure` と `cli:tests/docs/specdojo/translations.test.ts`）は sandbox で起動が許可されず実行していない。親の検証で確かめる。用語の warning も見ていない。
- 用語集に無く訳語を決めた語は、個票の対応結果の表にまとめた（point of contact、persistence point、re-executability、accident concern、external backup medium など）。用語集へ足すかの判断が要る。
- 章名を挙げている参照先で英語版がまだ無いものは `specdojo:clis-sample` だけ。“Representative displays and the user's next step” と “Flow of operation” を先に訳したので、参照先を訳すときに合わせる。
- 表題だけを参照し英語版がまだ無いもの: `specdojo:document-metadata-standard`、`specdojo:id-and-file-naming-standard`、`specdojo:sample-authoring-standard`、`specdojo:uis-sample`、`specdojo:bps-sample`、`specdojo:bdd-sample`、`specdojo:stsd-sample`、`specdojo:cdsd-sample`、`specdojo:pm-members-sample`、`specdojo:ifx-cmd-sample`。
- `specdojo:sysd-index-template` は第 12 組（`PJR-QJ5V`）で訳す。見出しは `sysd-index-sample` の英語版に合わせる。
- 原文の側の論点: `sysd-critical-flows-sample` の SU-02 の行の「ITC／ETC 全件」は、同じ文書の中で展開されておらず、「検証への引渡し」の表にも区分の列が無い。原文は変えず、訳でも略語のまま残した。
- 適用外の検証: `npm run validate:history-links`（個票を変更した project の `package.json` に `validate:history-links` script が無い。個票に Markdown リンクは書いていない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-2Z2V` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-2Z2V` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-2Z2V` | merged    | not applicable | `7cf833949f4a32343b74959192adf4d61b0a1d22` | 2026-12-22T21:57:16.591Z |
| `prj-0001:PJR-2Z2V` | `vscode`   | `develop`              | `exec/prj-0001-PJR-2Z2V` | unchanged | not applicable | not applicable (no changes)                | 2026-12-22T21:57:16.591Z |

<!-- markdownlint-enable MD013 -->
