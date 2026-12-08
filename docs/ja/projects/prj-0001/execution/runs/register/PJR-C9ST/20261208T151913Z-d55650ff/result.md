---
specdojo:
  id: prj-0001:xer-pjr-c9st-20261208t151913z-d55650ff
  type: exec-result
  task_id: PJR-C9ST
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-C9ST/20261208T151913Z-d55650ff/plan.md
  started_at: "2026-12-08T15:19:18.789Z"
  completed_at: "2026-12-08T15:36:13.915Z"
  agent: opus-executor
  block_reason: "executor validation failed or not run: npx vitest run tests/src/exec tests/src/kata tests/src/shared tests/src/job tests/src/docs tests/src/grade tests/src/register tests/src/schedule (in cli)"
---

# Edit Result

## 1. 実施内容

- exec のテンプレートと言語共通の schema を、宣言したリポジトリの作業版ではなく実行中の CLI のパッケージから読み込むように変更しました。
- 規約の写しは同梱の資源を `specdojo:&lt;path&gt;` で記録し、agent や reporter に渡すときに開けるパス（npm や npm link は `node_modules/specdojo/...`）へ変換する仕組みを導入しました。
- 既存の `cli:` や `docs/` の写しは、この新しい方式でも正しく読み込め、SHA-256 の照合も通ることを確認しました。
- `targetedProductRepos` の判定において `specdojo:docs/...` を数えないように修正しました。
- テストコード、ライフサイクルガイドの記法に関する表、および個票の作業内容・対応結果・関連ドキュメントを更新しました。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/plan-result-lifecycle-guide.md`: ライフサイクルガイドに、再実行に関する記述と、記法の表を追加しました。
- `cli:src/exec/executor-outcome-checks.ts`: outcome チェックのロジックを更新しました。
- `cli:src/shared/package-paths.ts`: パッケージのパス解決ロジックを更新しました。
- `cli:src/shared/plan-conventions.ts`: plan の規約に関する定義を更新しました。
- `cli:src/shared/plan-templates.ts`: plan テンプレートの生成ロジックを更新しました。
- `cli:src/shared/template-resolution.ts`: テンプレートの解決ロジックを更新しました。
- `cli:tests/src/exec/plan-conventions.test.ts`: 規約に関するテストを追加・更新しました。
- `cli:tests/src/exec/run/edit-outcome-targets.test.ts`: outcome ターゲットの編集に関するテストを更新しました。
- `cli:tests/src/kata/working-kata.integration.test.ts`: 作業版 kata の統合テストを更新しました。
- `cli:tests/src/shared/package-paths.test.ts`: パッケージパス解決に関するテストを更新しました。

## 3. 申し送り

- 作業内容 6: 統合と `build` の後、オーケストレーターが PJR-JSEY の smoke で、実際の写しが `specdojo:&lt;path&gt;` で書かれ、渡す文面が開けるパスになることを確かめる（個票では `open` のまま）。
- CHANGELOG（`cli`）の `[Unreleased]` へ追記する文案は個票の対応結果『CHANGELOG に書く事項』にある（区分: 変更・移行の注意）。新しく作る plan では、同じ規約でも写しの版（SHA-256）が変わる。変更範囲が `cli:src/`・`cli:tests/`・ガイドに限られるため、executor は CHANGELOG を編集していない。
- 残課題: doc index の `[[specdojo:&lt;id&gt;]]` は `prj-0001` では `cli:` の作業版へ引き当たる。同梱へそろえるかは未決のまま。
- 残課題: `docs/ja/specdojo/defaults/` も CLI の版と対になる資源とコードに注記があるが、完了条件の範囲外のため作業版を優先する順のまま残した。
- 残課題: 宣言したリポジトリに `specdojo` という名前を使うと `specdojo:&lt;path&gt;` と見分けにくい。設定の検査で予約するかは別途判断する。
- executor の手元では `tests/src/exec/run/pinned-rate-limit.test.ts`（2 件、エラーは opencode の `--agent` 検査）と `tests/src/exec/pipeline-e2e.integration.test.ts`（8 件、evidence ファイルの欠落と agent の一覧の食い違い）が失敗した。前者は task 環境が設定する `SPECDOJO_REPO_*` によるとみられるが、変数を外して再実行することは許可されず確かめていない。後者の原因は特定していない。親の検証の結果を正とし、失敗した場合はこの 2 ファイルを先に確かめる。
- 作業内容 6: 統合と build の後、オーケストレーターが PJR-JSEY の smoke で、実際の写しが `specdojo:&lt;path&gt;` で書かれ、渡す文面が開けるパスになることを確かめる（個票では open のまま）。
- CHANGELOG（cli）の [Unreleased] へ追記する文案は個票の対応結果『CHANGELOG に書く事項』にある（区分: 変更・移行の注意）。新しく作る plan では、同じ規約でも写しの版（SHA-256）が変わる。変更範囲が `cli:src/`・`cli:tests/`・ガイドに限られるため、executor は CHANGELOG を編集していない。
- 残課題: doc index の `[[specdojo:&lt;id&gt;]]` は prj-0001 では `cli:` の作業版へ引き当たる。同梱へそろえるかは未決のまま。
- executor の手元では tests/src/exec/run/pinned-rate-limit.test.ts（2 件、エラーは opencode の --agent 検査）と tests/src/exec/pipeline-e2e.integration.test.ts（8 件、evidence ファイルの欠落と agent の一覧の食い違い）が失敗した。前者は task 環境が設定する `SPECDOJO_REPO_*` によるとみられるが、変数を外した再実行は許可されず確かめていない。後者の原因は特定していない。親の検証の結果を正とし、失敗した場合はこの 2 ファイルを先に確かめる。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に validate:history-links script が存在しない（npm run が missing script で終了））

## 4. 進め方

規約の写しを、作業版の `cli:` ではなく、同梱の npm パッケージから読み込むように変更しました。これにより、開発環境の作業版と配布される CLI のテンプレートが乖離するのを防ぎます。写しの記録には `specdojo:&lt;path&gt;` 形式を用い、実行時に適切なパスへ展開する仕組みを実装しました。また、関連するテストとドキュメントの更新を行いました。
