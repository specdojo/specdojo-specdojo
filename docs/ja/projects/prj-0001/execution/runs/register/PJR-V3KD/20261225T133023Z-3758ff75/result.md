---
specdojo:
  id: prj-0001:xer-pjr-v3kd-20261225t133023z-3758ff75
  type: exec-result
  task_id: PJR-V3KD
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-V3KD/20261225T133023Z-3758ff75/plan.md
  started_at: "2026-12-25T13:30:33.767Z"
  completed_at: "2026-12-25T13:36:26.996Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- `bds-sample` の日英で、期間内に販売も欠品も無い取扱商品（出力時点の商品台帳で販売状態が販売中の商品）も明細に載せるように直し、元にする記録・表示項目・算出ルール・例外・前週比・連鎖をそろえた。個票の作業内容と対応結果も更新した。`index stale-translations` は実行の許可がなく未実行で、英訳の `source_hash` と正本の SHA-256 の一致で代わりに確かめた。

## 2. 変更ファイル

- `cli:docs/en/specdojo/samples/bds-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/bds-sample.md`: 変更

## 3. 申し送り

- 確かめが要る: `specdojo index stale-translations --strict` を `cli` の開発版で流し、古い翻訳が 0 件であることを確かめる。executor では実行の許可がなく起動できなかった。変えた正本 1 文書のハッシュの一致は確認済み。
- 判断 1: 商品台帳を読めないときの扱いが `bds-sample` にない。A: 締め記録と同じく報告を保留する／B: 販売か欠品のある商品だけを載せて注記する。お勧めは A。
- 判断 2: 販売中のまま仕入れだけを止めた商品と、季節外で棚に置いていない商品の扱い。A: 販売状態だけで決める今の書き方のまま／B: 継続取扱や取扱区分でも絞る。お勧めは A。
- 判断 3: 過去の週を再出力するときの取扱商品。A: 出力時点の台帳で選び直す今の書き方のまま／B: 商品台帳に販売状態の履歴を持たせる。お勧めは A。
- CHANGELOG の文案（Changed、ドキュメント）: 帳票仕様の完成例（`bds-sample`）で、期間内に販売も欠品も無い取扱商品も明細に載せるようにしました（PJR-V3KD）。店主代表が、仕入れを見送る商品を報告から判断できます。
- 残課題: `cdsd-sample` の商品台帳の「主な内容」に販売状態が挙がっておらず、`bps-sample` と差がある。入力の外のため直していない。
- `docs:build` は統合の後にオーケストレーターが確かめる。
- 作業用の `tmp/v3kd.py` が project の worktree に残っている。削除の許可がなかった。未使用で、commit の対象外。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に `validate:history-links` script がない）
- 人の確認が必要: `specdojo index stale-translations --strict`（executor では実行の許可がなく起動できなかった。cli の開発版で流し、古い翻訳が 0 件であることを確かめる）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-V3KD` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch   | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | -------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-V3KD` | `cli`      | `feature/after-0210` | `exec/prj-0001-PJR-V3KD` | merged    | not applicable | `e7fa5682c43afc688dc4e9ea666defd40d6f6320` | 2026-12-25T13:37:13.264Z |
| `prj-0001:PJR-V3KD` | `vscode`   | `develop`            | `exec/prj-0001-PJR-V3KD` | unchanged | not applicable | not applicable (no changes)                | 2026-12-25T13:37:13.264Z |

<!-- markdownlint-enable MD013 -->
