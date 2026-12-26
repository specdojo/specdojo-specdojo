---
specdojo:
  id: prj-0001:xer-pjr-7tjr-20261226t065420z-4ccf23fe
  type: exec-result
  task_id: PJR-7TJR
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-7TJR/20261226T065420Z-4ccf23fe/plan.md
  started_at: "2026-12-26T06:54:31.322Z"
  completed_at: "2026-12-26T07:17:15.028Z"
  agent: fable-executor
  block_reason: "parent validation failed: cli:test-unit"
---

# Edit Result

## 1. 実施内容

- review の verdict が `incomplete` で、同じ成果物の後ろに人の確定のタスクが無いときは、完了を記録せず blocked にするようにしました。block の理由には、直す点と `specdojo register add` での起票の案内が残ります。登録簿の項目は自動では作りません。
- 確定用の result の確定判断が差し戻しのタスクは、`exec complete` が完了の記録を拒否するようにしました。
- テスト、受入条件（BAC-05・BAC-06）、状態遷移、ガイド・標準・レシピ（日英）を、この変更に合わせて更新しました。
- executor の確認では、変えた unit テスト 4 ファイルの 79 件、`kata-review-stage.integration.test.ts` の 5 件、型検査が成功しました。
- 親の runner の検証では、cli の `npm run test:unit`（関連テストのみ）が failed でした。`npm run test:integration`（関連テストのみ）、`typecheck`、`lint:ts`（警告のみ）などの適用された他の検査は passed でした。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-operation-guide.md`: 完了の記録を止める条件の変更に合わせて、英語版の exec 運用ガイドを更新しました。
- `cli:docs/en/specdojo/guides/review-guide.md`: 完了の記録を止める条件の変更に合わせて、英語版の review ガイドを更新しました。
- `cli:docs/en/specdojo/recipes/exec-human-finalize-recipe.md`: 完了の記録を止める条件の変更に合わせて、英語版の人の確定のレシピを更新しました。
- `cli:docs/en/specdojo/standards/exec-human-finalize-standard.md`: 完了の記録を止める条件の変更に合わせて、英語版の人の確定の標準を更新しました。
- `cli:docs/ja/product/010-business-specs/020-data-model/stsd-task-execution.md`: タスク実行の状態遷移を、今回の完了の記録の扱いに合わせて更新しました。
- `cli:docs/ja/product/050-business-acceptance-criteria/bac-task-completion.md`: 受入条件 BAC-05・BAC-06 を今回の変更に合わせて更新しました。確定判断が未記入の場合などは止まらないことを、BAC-06 の確認状況に書いています。
- `cli:docs/ja/specdojo/guides/exec-operation-guide.md`: 完了の記録を止める条件の変更に合わせて、exec 運用ガイドを更新しました。
- `cli:docs/ja/specdojo/guides/review-guide.md`: 完了の記録を止める条件の変更に合わせて、review ガイドを更新しました。
- `cli:docs/ja/specdojo/recipes/exec-human-finalize-recipe.md`: 完了の記録を止める条件の変更に合わせて、人の確定のレシピを更新しました。
- `cli:docs/ja/specdojo/standards/exec-human-finalize-standard.md`: 完了の記録を止める条件の変更に合わせて、人の確定の標準を更新しました。
- `cli:src/exec/commands.ts`: 完了の記録を止める対応の一環として、exec コマンドの実装を変更しました。
- `cli:src/exec/review-completion.ts`: 完了の記録を止める対応の一環として、review の完了を扱う実装を変更しました。
- `cli:src/exec/review-result-decision.ts`: 完了の記録を止める対応の一環として、review の result の判断を扱う実装を変更しました。
- `cli:src/exec/run/in-place.ts`: 完了の記録を止める対応の一環として、隔離しない実行の経路を変更しました。
- `cli:src/exec/run/schedule-task.ts`: 完了の記録を止める対応の一環として、schedule のタスクの実行経路を変更しました。worktree で実行する経路は、実際の `exec run --worktree` では未確認です。
- `cli:tests/src/exec/kata-review-stage.integration.test.ts`: 統合テストを更新しました。確定の段が無い `incomplete` の review は exit 1 で止まり、確定の段があれば完了することを含む 5 件が成功しています。
- `cli:tests/src/exec/review-completion.test.ts`: 今回の変更に合わせて、review の完了の unit テストを更新しました。
- `cli:tests/src/exec/review-result-decision.test.ts`: 今回の変更に合わせて、review の result の判断の unit テストを更新しました。
- `cli:src/exec/finalize-gate.ts`: 新規ファイルです。完了の記録を止める対応の一環として、人の確定に関わる判定の実装を追加しました。
- `cli:tests/src/exec/complete-finalize-gate.test.ts`: 新規の unit テストです。完了の記録と人の確定の条件に関する変更を対象にしています。
- `cli:tests/src/exec/finalize-gate.test.ts`: 新規の unit テストです。`finalize-gate.ts` を対象にしています。

## 3. 申し送り

- 親の runner の cli `npm run test:unit` が failed です。失敗の内容は、渡された要約からは分かりません。`parent-validation-attempt-1-cli_test-unit.log`（run の記録の置き場）を確認して、原因を調べてください。
- CHANGELOG に書く事項（区分 Changed）: schedule の review で verdict が `incomplete` のとき、同じ成果物の後ろに人の確定（`execution: human` の finalize）のタスクが無ければ、runner は完了を記録せず blocked にします。block の理由に、直す点と `specdojo register add` での起票の案内が残ります。後ろに人の確定のタスクがあれば、今までどおり完了を記録します。
- CHANGELOG に書く事項（区分 Changed）: 確定用の result の確定判断が差し戻しのタスクは、`exec complete` で完了を記録できなくなりました（`--force` でも記録できません）。未充足を直し、確定判断を承認に書き換えてから完了を記録します。
- 保護された設定の変更は要らない。
- 判断した点: 確定判断が未記入の result と、result が無い確定のタスクは止めていない。決定（PJR-715Z）の対象が「差し戻しのとき」であり、今までの流れを変えないため。BAC-06 の確認状況にこの場合は止まらないと書いた。ここも止めるなら別の判断が要る。
- 判断した点: schedule や状態を読めなかったときは「後ろに人の確定がない」として `incomplete` の review を止める。完了済み・中止の確定のタスクは、もう判断できないため数えない。
- 未確認: 英語版 4 件（review-guide、exec-operation-guide、exec-human-finalize-standard、exec-human-finalize-recipe）が、今回直す前の日本語版と一致していたかは、直した箇所の対応でしか確かめていない。git の読み取りが executor の権限で実行できず、直す前のハッシュと比べられなかった。`translated_from.source_hash` は直した後の日本語版の SHA-256 に更新した。`specdojo index stale-translations` での確認は親か人に任せる。
- 未確認: worktree で実行する経路（`cli:src/exec/run/schedule-task.ts`）は、隔離しない実行と同じ関数を呼ぶが、実際の `exec run --worktree` では試していない。2 回目の試行（PJR-S3VZ）で確かめる。
- 残り: cli の `tmp/` に調査用の `debug-later.ts` と `debug-later.test.ts` が残っている。`rm` が executor の権限で実行できなかった。`tmp/` は commit の対象外で、vitest と `lint:ts` の対象にも入らない。人が消す。
- `cli:docs/ja/product/010-business-specs/030-business-model/bps-task-completion.md` は直していない。差し戻しを PO が判断し、未充足では完了記録を作らないという記述が決定と食い違わないため。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に `validate:history-links` script が無い）

## 4. 進め方

indie の決定（PJR-715Z の案 B）に従いました。後ろに人の確定が無い `incomplete` の review と、確定判断が差し戻しのタスクで完了の記録を止め、直す点の起票は案内にとどめて自動化していません。
