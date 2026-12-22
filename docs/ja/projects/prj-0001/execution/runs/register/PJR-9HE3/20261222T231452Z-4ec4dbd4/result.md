---
specdojo:
  id: prj-0001:xer-pjr-9he3-20261222t231452z-4ec4dbd4
  type: exec-result
  task_id: PJR-9HE3
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-9HE3/20261222T231452Z-4ec4dbd4/plan.md
  started_at: "2026-12-22T23:15:07.699Z"
  completed_at: "2026-12-22T23:44:56.508Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 英訳 8 件が cli:docs/en/ の同じ相対パスにそろい、`source_hash` が今の原文と一致し、日本語が残っていないことを確かめた。一時ファイル cli:tmp/pjr9he3/ が無いことも確かめ、個票の対応結果の記述を直した。英訳の訳し直しはしていない。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-watch-guide.md`: 追加
- `cli:docs/en/specdojo/guides/job-sequence-guide.md`: 追加
- `cli:docs/en/specdojo/guides/multi-repository-guide.md`: 追加
- `cli:docs/en/specdojo/guides/orchestrator-skill-guide.md`: 追加
- `cli:docs/en/specdojo/guides/project-move-guide.md`: 追加
- `cli:docs/en/specdojo/philosophy/needs-to-implementation-philosophy.md`: 追加
- `cli:docs/en/specdojo/references/deliverables-reference.md`: 追加
- `cli:docs/en/specdojo/references/directory-layout-reference.md`: 追加

## 3. 申し送り

- 表題の決定: project-move-guide の H1 は原文の英語名の行に合わせて Project Move Guide とした。既存の英語版に Project Migration Guide という表示名のリンクが 1 か所ある。どちらにそろえるかは統括の項目で決める。job-sequence-guide は既存のリンクの表示名に合わせて Examples of Sequential Jobs とした。
- 用語集に無い語で訳したもの（個票に記載）: 三要素分析法 = three-element analysis method、ハイパーケア = hypercare、業務設計・業務実装 = business design・business implementation、算野きぬ・算野創太 = Kinu Sanno・Sota Sanno（読みは推定）、理解の負債 = comprehension debt、手当て・診断案・解除の時刻・実行ロック = remedy・diagnosis proposal・lift time・execution lock、トレースキー・逆参照 = trace key・back-reference。算野の読みと、用語集へ足すかは統括の項目で決める。
- 参照先の英語版がまだ無く、章名を訳して書いたもの: specdojo-config-reference の Keys of `repos` と Wikilinks across repositories、specdojo-philosophy の「SpecDojo が解く課題: 理解の負債」と「分野: 継続的仕様工学」、sample-authoring-standard の Shared sample context、sysd-rulebook の General policy と Position in the documentation、cbt-policy-rulebook の General policy。参照先を英訳したら見出しと同じ文字列か確かめる。
- 用語の warning 6 件は初回の実行で誤検出と判断し、直していない（モデル、つけ、完了 2 件、論点、対象外）。理由は個票の対応結果にある。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に validate:history-links script が定義されていない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-9HE3` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-9HE3` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-9HE3` | merged    | not applicable | `4bdbe95163a98d42d9614a42021df9daefdce415` | 2026-12-22T23:45:37.470Z |
| `prj-0001:PJR-9HE3` | `vscode`   | `develop`              | `exec/prj-0001-PJR-9HE3` | unchanged | not applicable | not applicable (no changes)                | 2026-12-22T23:45:37.470Z |

<!-- markdownlint-enable MD013 -->
