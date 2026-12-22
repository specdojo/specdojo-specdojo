---
specdojo:
  id: prj-0001:xer-pjr-rq4m-20261222t173055z-12e467b4
  type: exec-result
  task_id: PJR-RQ4M
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-RQ4M/20261222T173055Z-12e467b4/plan.md
  started_at: "2026-12-22T17:31:08.179Z"
  completed_at: "2026-12-22T17:39:09.509Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 第 5 組の 5 件の英語版を status: draft で作成し、個票の作業内容と対応結果を更新した。構造の検査・Prettier・markdownlint は通った。用語の warning は未確認。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/use-case-guide.md`: 追加
- `cli:docs/en/specdojo/guides/waza-guide.md`: 追加
- `cli:docs/en/specdojo/standards/exec-human-finalize-standard.md`: 追加
- `cli:docs/en/specdojo/standards/recipe-authoring-standard.md`: 追加
- `cli:docs/en/specdojo/standards/rulebook-authoring-standard.md`: 追加

## 3. 申し送り

- 用語の warning を出す `specdojo-docs-lint translation-structure` は executor の権限で起動できず、未確認である。レビューの項目か親で 5 件に流し、warning を確かめる。
- `exec-human-finalize-standard.md` の result のテンプレート 2 件と、`rulebook-authoring-standard.md` の `deliverables-reference.md` へのリンクは、英語版が無くリンク切れになるため `docs/ja/` の文書へ向けた。英語版ができたら `docs/en/` の相対パスへ戻す。
- 用語集に無い語を訳した。主なものは、技の名前の実戦（Live practice）・評定（Grading）・講評（Critique）、Spec道（Spec-do）、完成イメージ（intended result）、統合軸（integration line）、差し戻し（sending back）、系統（family）である。語・訳・場所の一覧は個票の対応結果の「用語集に無い語」にある。用語集へ足すかは統括の項目で判断する。
- 英語版がまだ無い参照先の章の名前は仮の訳である。一覧は個票の対応結果の「英語版がまだ無い参照先の章」にある。参照先を訳すときに見出しをそろえる。
- 適用外の検証: `npm run validate:history-links`（project の package.json に validate:history-links の script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-RQ4M` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-RQ4M` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-RQ4M` | merged    | not applicable | `95e80ed87f83a669f0b423e164e3dd4de2ddfa2f` | 2026-12-22T17:39:49.441Z |
| `prj-0001:PJR-RQ4M` | `vscode`   | `develop`              | `exec/prj-0001-PJR-RQ4M` | unchanged | not applicable | not applicable (no changes)                | 2026-12-22T17:39:49.441Z |

<!-- markdownlint-enable MD013 -->
