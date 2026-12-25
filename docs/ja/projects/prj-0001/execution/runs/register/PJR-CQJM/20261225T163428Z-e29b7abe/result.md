---
specdojo:
  id: prj-0001:xer-pjr-cqjm-20261225t163428z-e29b7abe
  type: exec-result
  task_id: PJR-CQJM
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-CQJM/20261225T163428Z-e29b7abe/plan.md
  started_at: "2026-12-25T16:34:56.768Z"
  completed_at: "2026-12-25T19:50:18.183Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- cli のテスト 4 件（sync-branches の branch-check、coordinator の grant・move・plan）を直し、補助 tests/helpers/midday-time-zone.ts と単体テストを足した。個票に原因・検証・遅いテストの上位と案を書いた。確かめたもの: 直したテストを含む統合テスト全件を 9 回（直したテストは 9 回続けて通過）、足した単体テスト 26 件、順番を入れ替えた単体・統合の全件、prettier。確かめていないもの: lint:ts と typecheck（親の検証に任せた）、cli の作業ツリーの git status（executor の権限では実行できない）、branch-check の原因の再現（推定のまま）。統合テストを 3 本同時に流すと register-branch-refresh の 1 件が 30 秒で時間切れになるが、テストの側では直さず、worker の上限の判断を申し送りにした。src・CHANGELOG.md・保護された設定は変えていない。

## 2. 変更ファイル

- `cli:tests/src/coordinator/grant.integration.test.ts`: 変更
- `cli:tests/src/coordinator/move.integration.test.ts`: 変更
- `cli:tests/src/coordinator/plan.integration.test.ts`: 変更
- `cli:tests/src/register/sync-branches.integration.test.ts`: 変更
- `cli:tests/helpers/midday-time-zone.test.ts`: 追加
- `cli:tests/helpers/midday-time-zone.ts`: 追加

## 3. 申し送り

- 判断の依頼: `vitest.integration.config.ts` に worker の上限がなく、`npm run test:integration` は 1 本で CPU の数（16）の worker を使う（`npm test` と単体は 2）。統合テスト全件は単独で約 126 秒、2 本同時で約 250 秒、3 本同時で約 400 秒かかり、3 本同時では `tests/src/register/register-branch-refresh.integration.test.ts` の「merges back into develop with branch-merge without changes outside the bookkeeping」が 30 秒で時間切れになる（6 回のうち 4 回）。PJR-FSSB（2026-12-16）と PJR-8B9E（2026-12-24）の時間切れも同じ負荷によるもの。上限（`VITEST_MAX_WORKERS` で変えられる既定値）を足す案を個票に書いた。単独の所要時間が延びるため値は親の検証の所要時間と合わせて決める必要があり、`tests/repo/vitest-config.test.ts` の期待も合わせる。今回は変えていない。
- `_ASSUMPTION_:` 上の時間切れはテストの側では直していない。上限の延長は完了条件に反し、テストの側に削れる手順がないため。親の検証は `parent_validation_concurrency: 1` で 1 本ずつ流れるので、起きるのは親の検証のほかに全件のテストが流れたときと考えた。
- 未確認: `sync-branches.integration.test.ts` の branch-check が PJR-D78F の親の検証で落ちたときの 2 回目の stderr の文は記録にない。直す前の検証のまま負荷 70 で 240 回流しても再現しなかった。原因（git のやり直しの告知 `gitRetryNotice` が stderr に出た）は推定。再発したときは、直した検証が余分な出力の文を失敗の内容に出す。
- コードの読みで見つけて直した点: coordinator の `grant`・`move`・`plan` の統合テストは、計画の日付を実時計の UTC の今日にし `register_date_timezone` も UTC だったため、起票から付与までに UTC の 0 時（日本時間の 9 時）をまたぐと落ちる。記録された失敗はない。
- 遅いテストを短くする案（fixture の使い回し、`tsx` の子プロセスの起動回数を減らす、`translations.test.ts` の読み込みをまとめる）は個票の対応結果に書いた。効果は測っていない。進めるときは別の項目として起票する。
- `cli` の `lint:ts`・`typecheck` は executor からは流していない（作業場所から `cli` の設定で ESLint を流せなかった）。親の検証の結果を確かめてほしい。
- `cli` の `tmp/cqjm/` に計測用の JSON レポートが残っている（commit の対象外）。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に validate:history-links の script がなく、実行すると Missing script になる）
- 適用外の検証: `npm run validate:schema:file`（変更したファイルに `*.yaml`・`*.yml` がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-CQJM` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch        | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-CQJM` | `cli`      | `feature/night-1226-code` | `exec/prj-0001-PJR-CQJM` | merged    | not applicable | `858d791c563f460500010aafef619074edf34585` | 2026-12-25T19:51:00.065Z |
| `prj-0001:PJR-CQJM` | `vscode`   | `develop`                 | `exec/prj-0001-PJR-CQJM` | unchanged | not applicable | not applicable (no changes)                | 2026-12-25T19:51:00.065Z |

<!-- markdownlint-enable MD013 -->
