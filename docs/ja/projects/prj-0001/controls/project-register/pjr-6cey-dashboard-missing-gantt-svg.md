---
specdojo:
  id: prj-0001:pjr-6cey-dashboard-missing-gantt-svg
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: high
  difficulty: easy
  registered_at: "2026-12-19T14:33:30Z"
  completed_at: "2026-12-20T07:56:57Z"
  conclusion: ダッシュボードから全体計画ガントチャートを外し、古い svg が消えて文書サイトのビルドが通ることを確かめた。0.19.1 に含める。
  derived_from:
    - PJR-Y4PA
  commit_type: refactor
  commit_scope: dashboard
---

# PJR-6CEY ダッシュボードの全体計画ガントチャートを外す

## 1. 課題内容

ダッシュボードの全体計画ガントチャートは epic の表と schedule のガントと重なり、epic も timeline も無い project では作られない図を参照して文書サイトのビルドを止める。節と図の生成を外し、0.19.1 のパッチで出す。

## 2. 入力

- 2026-12-19、PJR-Y4PA の作業で specdojo 0.19.0・docs-site 0.12.0 の specdojo-specdojo を specdojo build の後に specdojo-docs-site build すると、prj-0000 の execution/generated/dashboard.md から ./dashboard-timeline-gantt.svg を解決できずに止まった（図は epic の予定か tml-index.yaml があるときだけ書かれる）。
- specdojo-specdojo の文書の公開の workflow は 12/18 13:38 から失敗している。今の止まり方は 0.18.0 の register build で、0.19.0（PJR-HWRM）で警告になるため、その次にこの不具合で止まる見込み。
- 方針（indie、2026-12-19）: 図を直すのではなく外す。dashboard は experimental のため 0.19.1 のパッチで出す。

## 3. 影響範囲

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 関係者       | _TODO_ |

## 4. 対応方針

方針は、図を直すのではなく外す（indie、2026-12-19）。次を完了条件とする。

- ダッシュボード（`src/dashboard/`）から「全体計画ガントチャート」の節と画像の行を外し、`dashboard-timeline-gantt.svg` を書く処理と、build の出力の一覧（`dashboardOutputFiles`）からも外している。
- 前の版が作った `dashboard-timeline-gantt.svg` が `execution/generated` に残っていれば、ダッシュボードを作るときに消している（古い図を文書サイトに残さない）。
- ダッシュボードの図のためだけに使っていた関数・export は外す。epic の表など、ほかで使っているもの（`dashboardEpicPlan` の表の用途など）は残す。
- 単体テストを直している（`dashboard.md` に画像の行が無い、図のファイルが書かれない・残っていれば消える、epic の表は今までどおり）。型検査・テスト・lint は親の検証で通す。
- `docs/ja/specdojo/references/command-reference.md` の `build --only dashboard` の説明から、ガントチャートの記述を外している。ほかの文書に同じ記述があれば合わせる。
- 直した版の specdojo-specdojo で、引数なしの `specdojo build` の後に `specdojo-docs-site build .` が通ることを確かめている（担い手はオーケストレーター、統合の後）。
- `CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」に「変更」の文案（ダッシュボードの全体計画ガントチャートを外した。epic の期間は epic の表、track ごとの予定は schedule のガントで見る。`dashboard` は experimental）を書いている。
- 直すのは `src/dashboard/`・`src/build/` のうち出力の一覧に関わる所・そのテスト・上の文書だけとする。ほかを直す必要が出たら、対応結果に書いて止める。

## 5. 対応結果

### 5.1. 解決内容

- `cli:src/dashboard/dashboard.ts`: 全体の集計の「全体計画ガントチャート」の節と画像の行、`dashboard-timeline-gantt.svg` を書く処理、`dashboardOutputFiles` の該当の 1 件を外した。前の版が作った図は、ダッシュボードを作るときに `rmSync` で消す。
- `cli:src/dashboard/dashboard-timeline.ts`: 図のためだけの `buildTimelineGanttSvg`・`computeTimelineTrackSchedules` と補助関数を外した。`TimelineTrackSchedule` 型（epic の予定が使う）と `resolveDashboardCalendar` は残した。`dashboard.ts` の再 export も合わせた。
- テスト: `cli:tests/src/dashboard/dashboard.test.ts`（図の関数のテストを削除、出力の一覧は 3 件で図を含まない）、`cli:tests/src/dashboard/epic-plan.test.ts`（図の期待を削除、epic の予定の期待は維持）、`cli:tests/src/register/track-domains.test.ts`（画像の行が無い、図が書かれない、残っていれば消える、epic の表は今までどおり）。
- `cli:docs/ja/specdojo/references/command-reference.md`: `build --only dashboard` ほかのガントチャートの記述を外した。

### 5.2. 確認結果

- `npx tsc --noEmit` は通った。テスト・lint は親の検証で通す。
- 直した版の `specdojo build` の後に `specdojo-docs-site build .` が通る確認は、オーケストレーターが統合の後に行う。

### 5.3. CHANGELOG に書く事項

- 変更: ダッシュボードの全体計画ガントチャートを外した。epic の期間は epic の表、track ごとの予定は schedule のガントで見る。`dashboard` は experimental。

### 5.4. 再発防止策

- 出力の図を、入力が無いとき書かれないものに文書から参照させない。図は外し、表だけにした。

オーケストレーターの確かめ（2026-12-20）: cli の feature/prj-0001/dashboard-remove-gantt（3b2a180）を別の worktree で build し、specdojo-specdojo（specdojo 0.19.0・docs-site 0.12.0）で引数なしの build を流した。わざと置いた prj-0000 の古い dashboard-timeline-gantt.svg が消え、prj-0000 の dashboard.md に全体計画ガントチャートの節が無く、specdojo-docs-site build . が最後まで通った。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
