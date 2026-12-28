---
specdojo:
  id: prj-0001:xer-pjr-v3f0-20261228t011240z-366790ea
  type: exec-result
  task_id: PJR-V3F0
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-V3F0/20261228T011240Z-366790ea/plan.md
  started_at: "2026-12-28T01:13:21.350Z"
  completed_at: "2026-12-28T01:27:17.253Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- 対象の型 8 種を全文読み、判定を個票の対応結果にまとめた。確定してよい 4 種（mm・prj-fact-ledger・pm-orchestrator-playbook・sac）、直してから確定 3 種（dct・pr・trc-requirements-to-specs）、indie が決める 1 種（sysd）。変更は個票 1 件だけで、型のファイルと `status` は変えていない。

## 2. 変更ファイル

- なし

## 3. 申し送り

- 判定: 確定してよい = mm・prj-fact-ledger・pm-orchestrator-playbook・sac。直してから確定 = dct・pr・trc-requirements-to-specs。indie が決める = sysd。理由と型の要点は個票の対応結果「型ごとの判定」「型の要点」にある。
- 直すこと 1（dct）: `cli:docs/ja/specdojo/templates/dct-system-functions-template.yaml` の 22 行。`sf-index` の rulebook が `specdojo:sf-rulebook` になっている。`specdojo:sf-index-rulebook` にする。
- 直すこと 2（dct）: `cli:docs/ja/specdojo/templates/dct-project-management-template.yaml` の 378 行と 390 行。`instance_id_pattern` を `pr-{yyyy}-{mm}-{dd}-{nn}`・`mm-{yyyy}-{mm}-{dd}-{nn}` にし、384 行の `note` を「報告期間の終了日、nn は同日内の連番」にする。pr・mm の rulebook と命名標準は連番つきの形である。
- 直すこと 3（dct）: `cli:docs/ja/specdojo/rulebooks/dct-rulebook.md` の 185 行の例を `pr-{yyyy}-{mm}-{dd}-{nn}` にする。`cli:docs/specdojo/schemas/v1/dct.schema.yaml` の 292 行の説明の例もそろえる。
- 直すこと 4（dct）: `cli:docs/ja/specdojo/templates/dct-project-management-template.yaml` の 228 行の `note`「sequence は4桁連番」を「個票 ID の 4 文字（小文字）」にする。
- 直すこと 5（pr）: `cli:docs/ja/specdojo/samples/pr-sample.md` の 23〜25 行、33〜34 行、58〜59 行の根拠 ID `T-11`〜`T-15` を、schedule のタスク ID の形（`T-&lt;TRACK&gt;-&lt;local_id&gt;-&lt;phase_suffix&gt;`）に替える。
- 直すこと 6（trc-requirements-to-specs）: `cli:docs/ja/specdojo/rulebooks/trc-requirements-to-specs-rulebook.md` の frontmatter に `recipe: not-needed` と `template: not-needed` を足す。
- indie が決めること 1（sysd）: sample を `not-needed` のまま確定するか。お勧めは、そのまま確定して sample を後の todo にする案。
- indie が決めること 2（dct）: 省略している `recipe` の要否を宣言するか。お勧めは `recipe: not-needed`。
- 確定を止めない気づき（sac の template の H1、sac のカタログ雛形の `done_criteria` の言葉、prj-fact-ledger の sample の「未起票」、dct のテンプレートに無い 3 種の行、mm の置き場）は、個票の「確定の後で直せる気づき」にある。
- 前の採点の結果のフォルダは読んでいない。判定は型の本文だけに基づく。
- 作業用のスクリプト `tmp/pjr-v3f0/check-dct.cjs` は、実行も削除も許可されず worktree に残っている。`tmp/` の下で commit の対象外。消してよい。
- 直すことの 6 件と決めることの 2 件は、この項目では反映していない。indie の判断の後に別の項目で直す。`ready` への変更もしていない。
- 適用外の検証: `npm run validate:history-links`（project の `package.json` に `validate:history-links` の script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-V3F0` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                                 | state     | PR             | commit snapshot             | recorded at              |
| ------------------- | ---------- | ------------------- | ------------------------------------------- | --------- | -------------- | --------------------------- | ------------------------ |
| `prj-0001:PJR-V3F0` | `cli`      | `feature/next-0230` | `feature/kata-confirm-review-project-trace` | unchanged | not applicable | not applicable (no changes) | 2026-12-28T01:27:46.660Z |
| `prj-0001:PJR-V3F0` | `vscode`   | `develop`           | `feature/kata-confirm-review-project-trace` | unchanged | not applicable | not applicable (no changes) | 2026-12-28T01:27:46.660Z |

<!-- markdownlint-enable MD013 -->
