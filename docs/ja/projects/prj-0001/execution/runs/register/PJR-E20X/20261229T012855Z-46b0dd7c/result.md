---
specdojo:
  id: prj-0001:xer-pjr-e20x-20261229t012855z-46b0dd7c
  type: exec-result
  task_id: PJR-E20X
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-E20X/20261229T012855Z-46b0dd7c/plan.md
  started_at: "2026-12-29T01:29:04.571Z"
  completed_at: "2026-12-29T01:45:27.961Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 運用の template 5 種を日英で作成し、rulebook の宣言と本文、成果物リファレンスを合わせた。再開の指示どおり、cop と otp の template のコメントから山括弧のプレースホルダを除き、英語版の翻訳元のハッシュを更新した。scaffold の確認は agent の実行中は流せないため未実施で、個票に記録した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/deliverables-reference.md`: 変更
- `cli:docs/en/specdojo/rulebooks/cop-index-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/cop-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/opd-index-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/otp-index-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/otp-rulebook.md`: 変更
- `cli:docs/ja/specdojo/references/deliverables-reference.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cop-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cop-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/opd-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/otp-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/otp-rulebook.md`: 変更
- `cli:docs/en/specdojo/templates/cop-index-template.md`: 追加
- `cli:docs/en/specdojo/templates/cop-template.md`: 追加
- `cli:docs/en/specdojo/templates/opd-index-template.md`: 追加
- `cli:docs/en/specdojo/templates/otp-index-template.md`: 追加
- `cli:docs/en/specdojo/templates/otp-template.md`: 追加
- `cli:docs/ja/specdojo/templates/cop-index-template.md`: 追加
- `cli:docs/ja/specdojo/templates/cop-template.md`: 追加
- `cli:docs/ja/specdojo/templates/opd-index-template.md`: 追加
- `cli:docs/ja/specdojo/templates/otp-index-template.md`: 追加
- `cli:docs/ja/specdojo/templates/otp-template.md`: 追加

## 3. 申し送り

- agent の外で、使い捨てのリポジトリに 5 種を載せたカタログを置いて `deliverable scaffold` を流し、最小の雛形でなく今回の template が使われることを確かめる。agent の実行中は CLI が拒むため未実施。
- `ready` の rulebook が `draft` の template を指すため、`index kata-column` が 5 件の警告を出す。template を確定すると消える。
- 英語版の `dct-architecture-template.yaml` の翻訳元のハッシュが古い。この項目の対象外のため直していない。
- 確認の途中で作った `tmp/scaffold-check/` が作業ツリーに残っている。commit の対象外。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-E20X` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                    | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ------------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-E20X` | `cli`      | `feature/next-0230` | `feature/operations-templates` | merged    | not applicable | `54d21c347e13fe344356917960694d04f3a5e1a6` | 2026-12-29T02:00:14.715Z |
| `prj-0001:PJR-E20X` | `vscode`   | `develop`           | `feature/operations-templates` | unchanged | not applicable | not applicable (no changes)                | 2026-12-29T02:00:14.715Z |

<!-- markdownlint-enable MD013 -->
