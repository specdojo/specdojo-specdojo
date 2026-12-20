---
specdojo:
  id: prj-0001:xer-pjr-6vx0-20261220t031309z-162342a5
  type: exec-result
  task_id: PJR-6VX0
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-6VX0/20261220T031309Z-162342a5/plan.md
  started_at: "2026-12-20T03:13:21.164Z"
  completed_at: "2026-12-20T03:23:45.883Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- cli の対象 rulebook・sample には後継への案内が既に入っていたため、cli は変更せず、個票の作業内容・対応結果・CHANGELOG 区分（なし）だけを更新した。

## 2. 変更ファイル

- なし

## 3. 申し送り

- 案内は既に入っていた（PJR-X141 の記述）。足した文書は無い。template は deprecated ではないため対象外。CHANGELOG に書く事項: なし。
- `npm run lint:md`・`npm run lint:fm`・`npm run check:kata-column` は executor では実行していない。lint は親の検証に委ねる。
- 適用外の検証: `npm run check:kata-column`（cli の文書を変更しておらず、変更は project リポジトリの個票だけのため。）
- 適用外の検証（runner の判定）: `npm run validate:history-links`（変更に 履歴蓄積ファイル（登録簿の個票 `controls/project-register/pjr-*.md` など、pjr-index.md と runner が書く plan・result を除く） がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-6VX0` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                               | exec branch              | state     | PR             | commit snapshot             | recorded at              |
| ------------------- | ---------- | ------------------------------------------------ | ------------------------ | --------- | -------------- | --------------------------- | ------------------------ |
| `prj-0001:PJR-6VX0` | `cli`      | `feature/prj-0001/deprecated-rulebook-successor` | `exec/prj-0001-PJR-6VX0` | unchanged | not applicable | not applicable (no changes) | 2026-12-20T03:24:03.951Z |
| `prj-0001:PJR-6VX0` | `vscode`   | `develop`                                        | `exec/prj-0001-PJR-6VX0` | unchanged | not applicable | not applicable (no changes) | 2026-12-20T03:24:03.951Z |

<!-- markdownlint-enable MD013 -->
