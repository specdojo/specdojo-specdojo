---
specdojo:
  id: prj-0001:xer-pjr-grww-20261220t010428z-ff79be72
  type: exec-result
  task_id: PJR-GRWW
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-GRWW/20261220T010428Z-ff79be72/plan.md
  started_at: "2026-12-20T01:04:44.063Z"
  completed_at: "2026-12-20T01:07:48.798Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- 個票に判断基準・34件の案の表・作る候補・tsd/tsd-index の揃え方案・CHANGELOG 欄を記入した。完了条件どおり、承認前なので rulebook は変更していない。承認取得と rulebook への反映は open のまま残した。

## 2. 変更ファイル

- なし

## 3. 申し送り

- indie の承認が必要: 個票の対応結果の表（not-needed 26件、既存参照へ直す3件、作る候補3件、欄1つだけの2件）の可否。承認後に rulebook の該当欄を直し、cli で `npm run lint:md`・`npm run lint:fm`・`npm run validate:schema:rulebook-enums`・`npm run check:kata-column` を通す。
- 作る todo の候補: dmd・sac・mtp の recipe と template。この項目では作っていない。
- tsd-index・tsd は sample を ready に上げる案（昇格は人間のみ）。代案は rulebook を draft に戻す。承認待ち。
- sysd は recipe・template が既に not-needed で、undecided なのは sample 欄だけ。個票の 34 件に含まれているが、sample の扱い（not-needed 案）を indie に確認したい。
- 個票の表は手で桁を整えており prettier は未実行（承認が必要なため）。親の lint:md で整形差分が出る場合は prettier で直す。
- 適用外の検証: `npm run validate:schema:rulebook-enums`（rulebook を変更していない（承認前の案の記載のみ）。）
- 適用外の検証: `npm run check:kata-column`（rulebook を変更していない（承認前の案の記載のみ）。）
- 適用外の検証（runner の判定）: `npm run lint:md`（変更に Markdown ファイル（`*.md`） がない）
- 適用外の検証（runner の判定）: `npm run validate:history-links`（変更に 履歴蓄積ファイル（登録簿の個票 `controls/project-register/pjr-*.md` など、pjr-index.md と runner が書く plan・result を除く） がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-GRWW` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                                | exec branch              | state     | PR             | commit snapshot             | recorded at              |
| ------------------- | ---------- | ------------------------------------------------- | ------------------------ | --------- | -------------- | --------------------------- | ------------------------ |
| `prj-0001:PJR-GRWW` | `cli`      | `feature/prj-0001/kata-undecided-recipe-template` | `exec/prj-0001-PJR-GRWW` | unchanged | not applicable | not applicable (no changes) | 2026-12-20T01:08:26.139Z |
| `prj-0001:PJR-GRWW` | `vscode`   | `develop`                                         | `exec/prj-0001-PJR-GRWW` | unchanged | not applicable | not applicable (no changes) | 2026-12-20T01:08:26.139Z |

<!-- markdownlint-enable MD013 -->
