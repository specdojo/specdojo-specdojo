---
specdojo:
  id: prj-0001:xer-pjr-vjp2-20261225t231730z-afa42491
  type: exec-result
  task_id: PJR-VJP2
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-VJP2/20261225T231730Z-afa42491/plan.md
  started_at: "2026-12-25T23:17:41.153Z"
  completed_at: "2026-12-26T00:11:28.427Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- 評価不能（grade の再試行後の失敗と verdict `grade-unavailable`）の block の理由に、停止の範囲（`scope=`）と補完の担当（`owner=`、schedule のタスクの `owner`。無ければ未定と書く）を足した。schema は変えず、以前の記録もそのまま読める。テスト、review ガイド（日英、`source_hash` 更新）、BAC-03 の実装状況、個票の対応結果をそろえた。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/review-guide.md`: 変更
- `cli:docs/ja/product/050-business-acceptance-criteria/bac-task-completion.md`: 変更
- `cli:docs/ja/specdojo/guides/review-guide.md`: 変更
- `cli:src/exec/review-completion.ts`: 変更
- `cli:src/exec/run/in-place.ts`: 変更
- `cli:src/exec/run/schedule-task.ts`: 変更
- `cli:tests/src/exec/review-completion.test.ts`: 変更

## 3. 申し送り

- 完了条件の定義が無い成果物の扱いは変えていない。案は A: 今のまま（完了条件なしとして評価）、B: 評価はそのまま行い、定義が無いことを評価結果と review plan に明示してカタログの検証で警告にする、C: 評価不能（`grade-unavailable`）にして完了を保留する。お勧めは B。C は既存の成果物の review がすべて blocked になるため、`done_criteria` を必須にする移行と合わせて decision で決める。カタログの検証が今この警告を出しているかは確かめていない。
- CHANGELOG に書く事項: 区分 Changed。文案「評価不能（review の前の grade が再試行の後も失敗した場合と、verdict が `grade-unavailable` の場合）で review タスクを blocked にするとき、block の理由に停止の範囲（`scope=`）と補完の担当（`owner=`）を残すようにした。担当は schedule のタスクの `owner` で、無いときは未定と書く。」
- 保護された設定の変更は要らない。
- 選んだ理由: 構造化した欄を新設せず block の理由の `key=value` に足した（event・result の `block_reason`・画面の 3 か所へ同じ文が流れ、互換の処理が要らないため）。担当は、成果物カタログの項目に owner が無いため schedule のタスクの `owner` から取った。これは review の担当の役割で、業務仕様の E-01 が記録の担当とする QE と同じとは限らない。
- `grade-stale` と `changed-during-review` には `scope=`・`owner=` を付けていない（評価不能ではなく鮮度の保留のため）。そろえる場合は `cli:src/exec/review-completion.ts` の 1 行で足せる。
- `_ASSUMPTION_:` BAC-03 の対象は schedule のタスクの完了とした。登録簿の項目の post-review（`cli:src/exec/run/register-post-review.ts`）と Job（`cli:src/exec/run/job.ts`）は別の経路で verdict を扱い、今回は直していない。同じ欄が要るかは次の照合で決める。
- `cli:docs/ja/product/050-business-acceptance-criteria/bac-task-completion.md` は Prettier の整形で、BAC-03 の行のほかに表の桁もそろえ直されている。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの `package.json` に `validate:history-links` の script が無い（実行すると Missing script になる））

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-VJP2` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch      | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ----------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-VJP2` | `cli`      | `feature/day-1226-code` | `exec/prj-0001-PJR-VJP2` | merged    | not applicable | `dc2b8b9cbaf6baf09a9fb28b18226818fb421d4c` | 2026-12-26T00:11:58.097Z |
| `prj-0001:PJR-VJP2` | `vscode`   | `develop`               | `exec/prj-0001-PJR-VJP2` | unchanged | not applicable | not applicable (no changes)                | 2026-12-26T00:11:58.097Z |

<!-- markdownlint-enable MD013 -->
