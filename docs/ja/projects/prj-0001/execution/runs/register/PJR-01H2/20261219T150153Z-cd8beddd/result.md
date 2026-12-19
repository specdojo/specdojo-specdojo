---
specdojo:
  id: prj-0001:xer-pjr-01h2-20261219t150153z-cd8beddd
  type: exec-result
  task_id: PJR-01H2
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-01H2/20261219T150153Z-cd8beddd/plan.md
  started_at: "2026-12-19T15:02:39.242Z"
  completed_at: "2026-12-19T15:07:54.034Z"
  agent: sonnet-executor
  block_reason: "parent validation failed: cli:typecheck"
---

# Edit Result

## 1. 実施内容

- linked worktree が主の作業ツリーから引き継いだ手元設定について、その worktree の共有設定が宣言していない project を、誤りにせず該当 project の分だけ読み飛ばすよう修正した（個票が選んだ案 (a)）。
- 単体テストとリファレンス文書を更新し、個票の対応結果も記入した。
- 対象のテストファイル 31 件は executor 側で通った。ただし runner の `npm run typecheck`（cli）は失敗している。追加テスト `tests/src/shared/local-config.test.ts` の 491 行目と 492 行目で `result.config` が null の可能性があるという TS18047 エラーである。このため未解消である。
- 他の runner 検証（lint、mermaid、d2、`test:docs`、`test:integration`、`validate:schema`、`test:unit`）は通った。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: SpecDojo 設定リファレンスに、引き継いだ手元設定で共有設定に無い project を読み飛ばす扱いを追記した。
- `cli:src/shared/local-config.ts`: 主の作業ツリーから引き継いだ手元設定の `projects` のうち、この worktree の共有設定が宣言していない project を、誤りにせず読み飛ばすよう変更した。
- `cli:tests/src/shared/local-config.test.ts`: 引き継いだ手元設定の扱いを確かめるテストを追加した。内容は、未宣言 project の読み飛ばし、主の作業ツリー側の手元設定での誤り、worktree 内の手元設定での誤り。追加分の 491〜492 行目で `result.config` の null 検査が無く、`npm run typecheck` が失敗している。

## 3. 申し送り

- `npm run typecheck`（cli）が `tests/src/shared/local-config.test.ts` の 491 行目と 492 行目の TS18047（`result.config` が null の可能性）で失敗している。次の対応として、テストで null 検査を追加するか非 null を断定する記述にして、再実行する必要がある。
- 統合後、オーケストレーターが specdojo-specdojo で lp の repos を戻した手元設定のまま specdojo-prj-0002 の register changes と doctor が止まらないことを確認する。
- CHANGELOG に書く事項（不具合修正）: linked worktree が主の作業ツリーから引き継いだ手元設定に、その worktree の共有設定が宣言していない project があると設定の読み込みが止まる問題を修正した。該当 project の分だけを読み飛ばす。CHANGELOG.md 自体は変更していない。

## 4. 進め方

個票が選んだ案 (a) に沿い、`src/shared/local-config.ts` の手元設定の検証を直した。linked worktree で主の作業ツリーから引き継いだ手元設定に限り、共有設定が宣言していない project を読み飛ばす。それ以外の誤りは従来どおり誤りとして扱う。あわせて単体テストとリファレンスを更新した。
