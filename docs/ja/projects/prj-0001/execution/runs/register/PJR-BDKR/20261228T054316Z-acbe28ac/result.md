---
specdojo:
  id: prj-0001:xer-pjr-bdkr-20261228t054316z-acbe28ac
  type: exec-result
  task_id: PJR-BDKR
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-BDKR/20261228T054316Z-acbe28ac/plan.md
  started_at: "2026-12-28T05:43:52.509Z"
  completed_at: "2026-12-28T06:37:37.190Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 再開の指示の3点を直した。成果物リファレンスの日英の `nfr-index` の行を今の宣言に合わせ、英語版の `source_hash` を計算し直し、個票の対応結果を、非機能要件の8分冊は PJR-GVTC の宣言を残して変えないという内容に直した。cli での git diff は許可されず、16ファイルの変更なしは再開の指示と今の宣言から、ほかの cli のファイルの変更ありは前回の実行記録から判断した。

## 2. 変更ファイル

- `cli:docs/en/`: 1 件（変更 1 件）
- `cli:docs/en/specdojo/guides/`: 1 件（変更 1 件）
- `cli:docs/en/specdojo/references/`: 1 件（変更 1 件）
- `cli:docs/en/specdojo/rulebooks/`: 42 件（変更 42 件）
- `cli:docs/en/specdojo/samples/`: 3 件（変更 3 件）
- `cli:docs/en/specdojo/templates/`: 4 件（変更 4 件）
- `cli:docs/ja/specdojo/guides/`: 1 件（変更 1 件）
- `cli:docs/ja/specdojo/references/`: 1 件（変更 1 件）
- `cli:docs/ja/specdojo/rulebooks/`: 42 件（変更 42 件）
- `cli:docs/ja/specdojo/samples/`: 3 件（変更 3 件）
- `cli:docs/ja/specdojo/templates/`: 4 件（変更 4 件）
- `cli:docs/specdojo/schemas/v1/`: 1 件（変更 1 件）

## 3. 申し送り

- indie が選ぶこと: `opr-index` の template。入口用を新しく作る、`opr-template` を入口と分冊の両方に使える形に直す、`not-needed` のままにする、の3案がある。
- indie が選ぶこと: 影響調査の4種の template。`imp-operations` だけ本文に理由があるため `not-needed` のまま、ほかの3種は「要るが、まだ無い」になった。4種をそろえるなら、どちらかに寄せる。
- 後続の作業: 項目を省いた型の recipe・template と、`sysd` の sample を、型の確定の後に作る。`sysd` は sample を作るまで、型の見直しのレビューで sample が足りないと扱われる。
- CHANGELOG に書く事項（Changed と Fixed の文案、利用者への影響）は、個票の対応結果の小節にある。
- 後片付け: project の `tmp/bdkr/list.mjs`（使わなかった確認用のスクリプト）は、前回の実行で削除が許可されず残っている。commit の対象ではない。
- 対象 `cli:docs/en/specdojo/rulebooks/nfr-availability-rulebook.md` は未変更: PJR-GVTC が宣言した `recipe: specdojo:nfr-recipe` を残すため、統合先の内容のまま変えていない
- 対象 `cli:docs/en/specdojo/rulebooks/nfr-integrity-rulebook.md` は未変更: PJR-GVTC が宣言した `recipe: specdojo:nfr-recipe` を残すため、統合先の内容のまま変えていない
- 対象 `cli:docs/en/specdojo/rulebooks/nfr-maintainability-rulebook.md` は未変更: PJR-GVTC が宣言した `recipe: specdojo:nfr-recipe` を残すため、統合先の内容のまま変えていない
- 対象 `cli:docs/en/specdojo/rulebooks/nfr-operations-rulebook.md` は未変更: PJR-GVTC が宣言した `recipe: specdojo:nfr-recipe` を残すため、統合先の内容のまま変えていない
- 対象 `cli:docs/en/specdojo/rulebooks/nfr-performance-rulebook.md` は未変更: PJR-GVTC が宣言した `recipe: specdojo:nfr-recipe` を残すため、統合先の内容のまま変えていない
- 対象 `cli:docs/en/specdojo/rulebooks/nfr-reliability-rulebook.md` は未変更: PJR-GVTC が宣言した `recipe: specdojo:nfr-recipe` を残すため、統合先の内容のまま変えていない
- 対象 `cli:docs/en/specdojo/rulebooks/nfr-security-safety-rulebook.md` は未変更: PJR-GVTC が宣言した `recipe: specdojo:nfr-recipe` を残すため、統合先の内容のまま変えていない
- 対象 `cli:docs/en/specdojo/rulebooks/nfr-usability-rulebook.md` は未変更: PJR-GVTC が宣言した `recipe: specdojo:nfr-recipe` を残すため、統合先の内容のまま変えていない
- 対象 `cli:docs/ja/specdojo/rulebooks/nfr-availability-rulebook.md` は未変更: PJR-GVTC が宣言した `recipe: specdojo:nfr-recipe` を残すため、統合先の内容のまま変えていない
- 対象 `cli:docs/ja/specdojo/rulebooks/nfr-integrity-rulebook.md` は未変更: PJR-GVTC が宣言した `recipe: specdojo:nfr-recipe` を残すため、統合先の内容のまま変えていない
- 対象 `cli:docs/ja/specdojo/rulebooks/nfr-maintainability-rulebook.md` は未変更: PJR-GVTC が宣言した `recipe: specdojo:nfr-recipe` を残すため、統合先の内容のまま変えていない
- 対象 `cli:docs/ja/specdojo/rulebooks/nfr-operations-rulebook.md` は未変更: PJR-GVTC が宣言した `recipe: specdojo:nfr-recipe` を残すため、統合先の内容のまま変えていない
- 対象 `cli:docs/ja/specdojo/rulebooks/nfr-performance-rulebook.md` は未変更: PJR-GVTC が宣言した `recipe: specdojo:nfr-recipe` を残すため、統合先の内容のまま変えていない
- 対象 `cli:docs/ja/specdojo/rulebooks/nfr-reliability-rulebook.md` は未変更: PJR-GVTC が宣言した `recipe: specdojo:nfr-recipe` を残すため、統合先の内容のまま変えていない
- 対象 `cli:docs/ja/specdojo/rulebooks/nfr-security-safety-rulebook.md` は未変更: PJR-GVTC が宣言した `recipe: specdojo:nfr-recipe` を残すため、統合先の内容のまま変えていない
- 対象 `cli:docs/ja/specdojo/rulebooks/nfr-usability-rulebook.md` は未変更: PJR-GVTC が宣言した `recipe: specdojo:nfr-recipe` を残すため、統合先の内容のまま変えていない

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-BDKR` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                        | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ---------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-BDKR` | `cli`      | `feature/next-0230` | `feature/kata-pre-confirm-fixes-4` | merged    | not applicable | `b654cb0fbe0352455ed6f3ff700aeb1c5934c3da` | 2026-12-28T06:55:33.588Z |
| `prj-0001:PJR-BDKR` | `vscode`   | `develop`           | `feature/kata-pre-confirm-fixes-4` | unchanged | not applicable | not applicable (no changes)                | 2026-12-28T06:55:33.588Z |

<!-- markdownlint-enable MD013 -->
