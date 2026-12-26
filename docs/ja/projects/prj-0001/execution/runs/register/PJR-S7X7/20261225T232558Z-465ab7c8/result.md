---
specdojo:
  id: prj-0001:xer-pjr-s7x7-20261225t232558z-465ab7c8
  type: exec-result
  task_id: PJR-S7X7
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-S7X7/20261225T232558Z-465ab7c8/plan.md
  started_at: "2026-12-25T23:31:42.414Z"
  completed_at: "2026-12-26T00:03:20.829Z"
  agent: opus-executor
  block_reason: "parent validation failed: cli:test-integration"
---

# Edit Result

## 1. 実施内容

- review の前の鮮度の判定を、対象の内容に加えて、依存先（`depends_on`）、rulebook、書き方の標準、観点とルーブリック、観点が宣言した突き合わせ先の内容のハッシュを比べるように変えました。いずれかが変わっていれば採点し直します。
- 評価結果の `source_hashes` に `viewpoints` を記録するようにしました。
- review の手順、レビューガイド、grade のコマンドリファレンス（日英）、BAC-02 と BAC-07 の確認状況、テスト、個票を更新したと executor は報告しています。
- 親 runner の検証では、cli の `npm run test:integration` が失敗しました（exit 1）。同じく cli の `npm run test:unit`、`npm run typecheck`、`npm run lint:ts`（エラー 0 件、警告あり）、`npm run validate:schema`、`npm run test:docs` は成功しました。

## 2. 変更ファイル

- `cli:docs/en/specdojo/exec-templates/xrp-common-conventions-template.md`: 変更
- `cli:docs/en/specdojo/guides/review-guide.md`: レビューガイドの英語版を、鮮度の判定の変更に合わせて更新しました。
- `cli:docs/en/specdojo/references/command-reference-grade.md`: grade のコマンドリファレンスの英語版を、鮮度の判定の変更に合わせて更新しました。
- `cli:docs/en/translated-from.yaml`: 変更
- `cli:docs/ja/product/050-business-acceptance-criteria/bac-task-completion.md`: BAC-02 と BAC-07 の確認状況を更新しました。npm package に同梱した rulebook の変化を見つけない制約が残るため、「一部不足」のままです。
- `cli:docs/ja/specdojo/exec-templates/xrp-common-conventions-template.md`: 変更
- `cli:docs/ja/specdojo/guides/review-guide.md`: review の前の採点と鮮度の判定の変更に合わせて、レビューガイドを更新しました。
- `cli:docs/ja/specdojo/references/command-reference-grade.md`: 鮮度の判定の変更に合わせて、grade のコマンドリファレンスを更新しました。
- `cli:docs/specdojo/schemas/v1/grade-result.schema.yaml`: 評価結果の `source_hashes` に記録する `viewpoints` に関わるスキーマの更新です。
- `cli:src/exec/plans-core.ts`: 変更
- `cli:src/exec/reporter-validation-applicability.ts`: 変更
- `cli:src/exec/review-kata.ts`: 変更
- `cli:src/exec/run/schedule-prepare.ts`: 変更
- `cli:src/grade/targets.ts`: 変更
- `cli:src/review/grade.ts`: review の前の鮮度の判定で、対象の内容に加えて、依存先や rulebook などの内容のハッシュの変化も見るようにしました。
- `cli:src/shared/messages/en.ts`: 変更
- `cli:src/shared/messages/ja.ts`: 変更
- `cli:tests/fixtures/grade-locale/en-run.snap`: 変更
- `cli:tests/fixtures/grade-locale/ja-run.snap`: 変更
- `cli:tests/src/exec/plans.test.ts`: 変更
- `cli:tests/src/exec/reporter.test.ts`: 変更
- `cli:tests/src/exec/review-kata.test.ts`: 変更
- `cli:tests/src/grade/triggers.test.ts`: 変更
- `cli:tests/src/review/grade.test.ts`: 鮮度の判定の変更に合わせて、テストを更新しました。
- `cli:src/grade/changed-sources.ts`: 追加
- `cli:src/grade/viewpoints-source.ts`: 新規ファイルです。観点のハッシュの計算を、このファイルに分けました。
- `cli:tests/src/grade/changed-sources.test.ts`: 新規のテストファイルです。

## 3. 申し送り

- 親 runner の cli の `npm run test:integration`（全件実行）が失敗しています。出力の抜粋では、`tests/src/exec/job-worktree.integration.test.ts` の 375 行目で、終了ステータス 1 を期待した箇所が 0 でした。提示された evidence からは、今回の変更との関係は判断できません。全体の出力は `parent-validation-attempt-1-cli_test-integration.log` を確認してください。
- 判定の範囲: 依存先（`depends_on`）・rulebook・書き方の標準・観点とルーブリック・観点が宣言した突き合わせ先を、内容のハッシュで比べる。採点し直すのは、これから review する文書だけである。依存先・rulebook・標準・突き合わせ先の記録がない古い結果は、次の review の前に一度だけ採点し直す。観点の記録がない結果は、ルーブリックの版だけを比べる。
- 突き合わせ先（カタログ・Schedule・メンバー定義など）も判定に含めた。review の手順の `--changed-only` がすでにこれらの変化を古いと判定するため、含めないと review が `grade-stale` で止まり手動の採点が要る。Schedule やメンバー定義を変えた後の review では採点が 1 回増える。
- 残る制約: npm package に同梱した rulebook の変化は、`grade list --rulebook-changed` と同じく見つけない。このため BAC-02・BAC-07 の確認状況は「一部不足」のままとした。対応するかは人が決める。
- CHANGELOG の文案（不具合修正）: 依存先の文書、rulebook、書き方の標準、観点の内容が採点の後に変わったとき、review の前に採点し直すようにしました。これまでは、対象の文書の内容が同じなら古い採点のまま review に進んでいました。評価結果の `source_hashes` に `viewpoints` を記録します。依存先や rulebook などの記録がない古い評価結果は、次の review の前に一度だけ採点し直します（PJR-S7X7）。
- 保護された設定の変更は要らない。
- 作業用の `tmp/patch1.py` と `tmp/patch2.py` は、削除のコマンドが拒否されたため残っている。どちらも実行しておらず、`tmp/` は commit の対象外である。
- 適用外の検証: `npm run validate:history-links`（project の package.json に `validate:history-links` の script がない）

## 4. 進め方

採点の鮮度を対象の文書の内容だけで判断していた点を改め、依存先、rulebook、書き方の標準、観点とルーブリック、突き合わせ先の内容のハッシュを比べて、変化があれば review の前に採点し直す方針を取りました。
