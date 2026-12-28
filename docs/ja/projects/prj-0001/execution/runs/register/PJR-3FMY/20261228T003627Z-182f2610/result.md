---
specdojo:
  id: prj-0001:xer-pjr-3fmy-20261228t003627z-182f2610
  type: exec-result
  task_id: PJR-3FMY
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-3FMY/20261228T003627Z-182f2610/plan.md
  started_at: "2026-12-28T00:36:38.677Z"
  completed_at: "2026-12-28T00:49:11.545Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- 対象 6 種の型（16 ファイル）を全文読み、型ごとの判定・直すことの一覧・indie が決めること・型の要点を個票の対応結果に書いた。判定は、確定してよいが `imp-data`・`imp-interface`・`mtp`、直してから確定が `imp-operations`・`mip-index`、indie が決めるが `imp-business`。変更したファイルは個票 `docs/ja/projects/prj-0001/controls/project-register/pjr-3fmy-kata-confirm-review-migration.md` だけで、型のファイルと `status` は変えていない。

## 2. 変更ファイル

- なし

## 3. 申し送り

- 判定: `imp-data`・`imp-interface`・`mtp` は確定してよい。`imp-operations`・`mip-index` は直してから確定。`imp-business` は indie が決める（D1）。詳細は個票の対応結果の「型ごとの判定」にある。
- F1（確定の前）: cli の `docs/ja/specdojo/rulebooks/mip-index-rulebook.md` の 64 行。`based_on` の例（`prj-scope`・`nfr-*`・`bac-*`・`sac-*`・`opd-index`）が、同梱のカタログ（`dct-migration-planning-template.yaml` の 23〜24 行、`depends_on` は `imp-business` だけ）の推移閉包の外にあり、例のとおり書くと `catalog validate` がエラーになる。案: `mtp-rulebook.md` の 51 行と同じ注意を足す。
- F2（確定の前）: cli の `docs/ja/specdojo/rulebooks/imp-operations-rulebook.md` の 54 行・57 行。「前提とした他の影響調査の ID」を `based_on` に求めるが、同梱のカタログ（`dct-impact-analysis-template.yaml` の 95〜96 行）の `depends_on` は `imp-business` だけで、プロジェクト全体の場面で `imp-data`・`imp-interface` を書くとエラーになる。案: `imp-business-rulebook.md` の 51 行と同じ形の注意を足す。
- F1・F2 のエラーは、`src/catalog/build-references.ts` の 245〜246 行の検査とカタログの template を読んで確かめたもので、実際に流して再現はしていない。検査は種別 `work` の成果物だけを見るため、個別の変更要求の影響調査とカタログを使わないプロジェクトでは起きない。
- F3（確定の後で可）: cli の `docs/ja/specdojo/samples/imp-interface-sample.md` の 25 行が、非推奨の「影響調査（テスト）」を切替日をそろえる相手に挙げている。案: 「影響調査（データ）と同じ」にする。前の採点にも同じ指摘がある。
- F4（確定の後で可）: `mip-index` の sample と template で、体制・役割の表の列（4 列と 3 列）とハイパーケアの表の行名（「旧ノート」と「旧システム」）が違う。rulebook は列を定めておらず矛盾ではない。
- D1（indie が決める）: 影響調査 4 種で同じ役目の列の名前が違う。`imp-business` の「実施時期」とほか 3 種の「期限」（`imp-interface-rulebook.md` の 71 行は「実施時期」を別名として禁じる）、`imp-operations` の「運用判断への影響」とほか 3 種の「判断・対応への影響」、サマリの「主な対象業務」「主な対象運用」と「主な影響対象データ」「主な影響対象I/F」。お勧めは確定の前に 3 か所ともそろえる案。直す行は個票の対応結果にある。
- D2（indie が決める）: `mip-index` の判定者は役割名（rulebook の 91 行の良い例は「業務責任者」）、`mtp` は Role code（rulebook の 79 行は「業務責任者」を悪い例にする）。お勧めは今のまま確定。sample の標準は本文に役割名を使うと定め、`dmd-index` の sample が対応を示す。
- `based_on` が `depends_on` の推移閉包に入るという検査の決まりが、`document-metadata-standard.md`・`rulebook-authoring-standard.md` に書かれていない。`cop-index`・`otp-index` の rulebook にも注意が無い。対象の外のため、別の項目で扱うことを勧める。
- 前の採点の結果は、4 件（`mip-index`・`imp-operations`・`imp-business` の rulebook と `imp-interface` の sample）を今回の論点の語で探しただけで、全件は読んでいない。
- 個票の作業内容の表は起票の時の雛形の文のままだった。行 1 は型と採点の結果を読むことに読み替えて `done`、行 2（直してテストを足す）は完了条件が調べるだけと定めるため `open` のままにして理由をメモに書いた。行 3 は `done`。
- この項目では型を直しておらず、`ready` にもしていない。indie の判断の後に、F1・F2 と D1・D2 の直しを別の項目で起票する。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの `package.json` に `validate:history-links` の script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-3FMY` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                             | state     | PR             | commit snapshot             | recorded at              |
| ------------------- | ---------- | ------------------- | --------------------------------------- | --------- | -------------- | --------------------------- | ------------------------ |
| `prj-0001:PJR-3FMY` | `cli`      | `feature/next-0230` | `feature/kata-confirm-review-migration` | unchanged | not applicable | not applicable (no changes) | 2026-12-28T00:49:39.179Z |
| `prj-0001:PJR-3FMY` | `vscode`   | `develop`           | `feature/kata-confirm-review-migration` | unchanged | not applicable | not applicable (no changes) | 2026-12-28T00:49:39.179Z |

<!-- markdownlint-enable MD013 -->
