---
specdojo:
  id: prj-0001:xer-pjr-rp62-20261228t112153z-49b53e8e
  type: exec-result
  task_id: PJR-RP62
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-RP62/20261228T112153Z-49b53e8e/plan.md
  started_at: "2026-12-28T11:22:11.101Z"
  completed_at: "2026-12-28T11:33:26.115Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- PJR-Y7TN の F1〜F6、PJR-Q6ET の F1〜F7、PJR-8JE9 の決定（`dmd-index` の見出し、`uis-index`・`clis-index` の予約）を、cli の型の日本語版 20 件と英語版 20 件に反映し、翻訳元のハッシュを更新した。個票の作業内容と対応結果も更新した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/recipes/bps-recipe.md`: 変更
- `cli:docs/en/specdojo/recipes/dmd-recipe.md`: 変更
- `cli:docs/en/specdojo/recipes/mtp-recipe.md`: 変更
- `cli:docs/en/specdojo/rulebooks/cdsd-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/clis-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/dmd-index-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/imp-data-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/imp-interface-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/imp-operations-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/uis-rulebook.md`: 変更
- `cli:docs/en/specdojo/samples/clis-sample.md`: 変更
- `cli:docs/en/specdojo/samples/dmd-index-sample.md`: 変更
- `cli:docs/en/specdojo/samples/imp-business-sample.md`: 変更
- `cli:docs/en/specdojo/samples/imp-data-sample.md`: 変更
- `cli:docs/en/specdojo/samples/imp-interface-sample.md`: 変更
- `cli:docs/en/specdojo/samples/imp-operations-sample.md`: 変更
- `cli:docs/en/specdojo/samples/kinuya-accounting-mip-index-sample.md`: 変更
- `cli:docs/en/specdojo/samples/mip-index-sample.md`: 変更
- `cli:docs/en/specdojo/templates/dmd-template.md`: 変更
- `cli:docs/en/specdojo/templates/mtp-template.md`: 変更
- `cli:docs/ja/specdojo/recipes/bps-recipe.md`: 変更
- `cli:docs/ja/specdojo/recipes/dmd-recipe.md`: 変更
- `cli:docs/ja/specdojo/recipes/mtp-recipe.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cdsd-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/clis-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/dmd-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/imp-data-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/imp-interface-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/imp-operations-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/uis-rulebook.md`: 変更
- `cli:docs/ja/specdojo/samples/clis-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/dmd-index-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/imp-business-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/imp-data-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/imp-interface-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/imp-operations-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/kinuya-accounting-mip-index-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/mip-index-sample.md`: 変更
- `cli:docs/ja/specdojo/templates/dmd-template.md`: 変更
- `cli:docs/ja/specdojo/templates/mtp-template.md`: 変更

## 3. 申し送り

- CHANGELOG に書く事項（0.23.0）: `mtp` の template で分冊を作ると ID が `mtp-index` に重なる問題の修正、`dmd` の template の H1、`dmd-index` の見出しを「関連ドキュメント」に変更（既存の文書は見出しを直す）、`uis-index`・`clis-index` の予約、影響調査（データ・I/F・運用）で個票も影響調査も無いときの `based_on` の書き方、`bps`・`dmd`・`mtp` の recipe などの修正。詳細は個票の対応結果にある。
- 案と違う点: `mip-index` の sample の「動作確認」の基準に、移行テスト計画の「顧客の検索から残高の表示まで 1 分以内」を入れていない。カットオーバー計画の sample が切替日にこの時間を測らないため。きぬや会計の移行計画の sample では、template に無い「毎月の業務への引き継ぎ」を、内容を落とさないよう表の行として残した。`mtp` の template には、分冊での見出しの替え方と `mtp-index` への導線を足した。
- 型を `ready` にするかの判断は利用者が行う。PJR-Q6ET の D1（`ifx-msg` の sample）は利用者の返事を待っており、触れていない。
- 作業用の `tmp/rp62-edit.py` と `tmp/rp62-hash.py` は、削除と実行が権限で許可されず、project の worktree の `tmp/` に残っている。未実行で、commit の対象外。worktree の片付けのときに消す。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に validate:history-links の script が無い（試すと Missing script になる））

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-RP62` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                        | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ---------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-RP62` | `cli`      | `feature/next-0230` | `feature/kata-pre-confirm-fixes-5` | merged    | not applicable | `47942b0ba26328bc4a28ac1b161630002293ead0` | 2026-12-28T11:49:21.267Z |
| `prj-0001:PJR-RP62` | `vscode`   | `develop`           | `feature/kata-pre-confirm-fixes-5` | unchanged | not applicable | not applicable (no changes)                | 2026-12-28T11:49:21.267Z |

<!-- markdownlint-enable MD013 -->
