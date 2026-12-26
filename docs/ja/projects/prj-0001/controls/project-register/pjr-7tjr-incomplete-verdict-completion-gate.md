---
specdojo:
  id: prj-0001:pjr-7tjr-incomplete-verdict-completion-gate
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-26T06:33:51Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-26T08:40:20Z"
  conclusion: review が未充足で後ろに人の確定が無いタスクと、差し戻しの確定のタスクは、完了を記録できないようにした
  derived_from:
    - PJR-715Z
  commit_type: feat
  commit_scope: exec
---

# PJR-7TJR 後ろに人の確定が無いタスクは、未充足なら完了にしない

## 1. 概要

review の判定が incomplete で後ろに人の確定が無いタスクと、差し戻しの確定用の result があるタスクで、完了の記録を止める

## 2. 入力

- indie の決定（2026-12-26、PJR-715Z）: 案 B
- PJR-GP63 の記録 R2・R6 では、review が incomplete のまま完了を記録していた。R6 は後で人の確定が差し戻した

## 3. 完了条件

- review の判定が `incomplete` のとき、同じ対象の後ろに人の確定のタスクがあれば今のとおり完了を記録でき、無ければ完了を記録せずに止まる。
- 確定用の result が差し戻しのとき、確定のタスクの完了を記録できない。
- 止めた理由に、直す点と、必要なら起票する案内が残る。登録簿の項目は自動では作らない。
- 判定が充足のとき、指摘だけが残るとき、`incomplete` を使わない今までの流れは変わらない。
- 上の場合分けがテストで確かめられている。
- タスク完了の業務受入条件（BAC-05・BAC-06）と関係する仕様・ガイドが、決定のとおりの説明になっている。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 保護された設定の変更が要るときは、案を対応結果に書き、報告の `handoff` にも書く。
- 日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                                                                                        |
| --- | -------------------------------------------- | ---- | ---- | ----------------------------------------------------------------------------------------------------------- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | review の完了の判定（runner の 2 経路）と `exec complete` の 2 か所に止める処理を足すと決めた               |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | done | cli の実装とテスト、受入条件・状態遷移・ガイド・標準・レシピを直した。英語版 4 件と翻訳元のハッシュも直した |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | 変えた範囲のテスト・型検査・整形・markdownlint を通した。全件のテストと lint は親の検証で確かめる           |

## 5. 対応結果

決定（[[prj-0001:pjr-715z-incomplete-verdict-completion-policy|PJR-715Z]] の案 B）のとおり、未充足の判断が残る 2 つの場合に完了の記録を止めた。変更は cli リポジトリで、パスは cli のリポジトリルートからの相対で示す。

### 5.1. 動きの変更

| 場合                                                           | 変更前         | 変更後                                                                                               |
| -------------------------------------------------------------- | -------------- | ---------------------------------------------------------------------------------------------------- |
| review が `incomplete` で、同じ成果物の後ろに人の確定がある    | 完了を記録する | 変わらない                                                                                           |
| review が `incomplete` で、同じ成果物の後ろに人の確定がない    | 完了を記録する | 完了を記録せず blocked にする。理由に直す点（`fix=`）、次の操作（`need=`）、起票の案内を残す         |
| 人の確定のタスクで、確定用の result の確定判断が差し戻し       | 完了を記録する | `exec complete` を拒否する（`--force` でも拒否する）。理由に直す点の場所、次の操作、起票の案内を出す |
| review が `complete`・`complete-with-findings`、保留の verdict | 今までのとおり | 変わらない                                                                                           |
| schedule の外の実行（`--plan` など）、register の統合後 review | 今までのとおり | 変わらない                                                                                           |

- 「後ろの人の確定のタスク」は、その review に直接または間接に依存し、成果物（`local_id` か `target_local_ids`）が重なり、`execution: human` で `approach` が `finalize` か `bootstrap-finalize` のタスクとした。中止または完了済みのものは数えない。
- 直す点は、review result の「未充足事項・改善指示」の章を 1 行にして理由へ入れる（400 字まで。章が空なら review result を見るよう書く）。
- 登録簿の項目は作らない。理由に `specdojo register add` で起票する案内だけを入れた。

### 5.2. 変更したファイル

| ファイル                                                                   | 内容                                                                                           |
| -------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `src/exec/finalize-gate.ts`（新規）                                        | 後ろの人の確定のタスクを調べる処理、確定判断を読む処理、確定のタスクの完了を止める理由         |
| `src/exec/review-completion.ts`                                            | `incomplete` で後ろに人の確定がない review の block の理由を足した                             |
| `src/exec/review-result-decision.ts`                                       | review result の「未充足事項・改善指示」を読む `reviewImprovementsText` を足した               |
| `src/exec/run/schedule-task.ts`、`src/exec/run/in-place.ts`                | review の完了の判定に、後ろの人の確定のタスクの照会を渡した                                    |
| `src/exec/commands.ts`                                                     | `exec complete` の照合に、確定判断が差し戻しのタスクの拒否を足した                             |
| `tests/src/exec/finalize-gate.test.ts`（新規）                             | 後ろの人の確定の有無、確定判断の読み取り、schedule の YAML から読む経路                        |
| `tests/src/exec/complete-finalize-gate.test.ts`（新規）                    | `exec complete` が差し戻しの確定のタスクを拒否し、承認・未記入・result なしでは記録すること    |
| `tests/src/exec/review-completion.test.ts`                                 | `incomplete` の場合分けと、充足・指摘だけ・保留の verdict が変わらないこと                     |
| `tests/src/exec/review-result-decision.test.ts`                            | 未充足事項の章を日英どちらの見出しでも読むこと                                                 |
| `tests/src/exec/kata-review-stage.integration.test.ts`                     | 実際の `exec run` で、確定の段がなければ止まり、あれば完了すること                             |
| `docs/ja/product/050-business-acceptance-criteria/bac-task-completion.md`  | BAC-05・BAC-06 の実装と確認状況を、決定のとおりに直した                                        |
| `docs/ja/product/010-business-specs/020-data-model/stsd-task-execution.md` | 状態遷移の共通条件に、`T-06` を記録しない 2 つの場合を足した                                   |
| `docs/ja/specdojo/guides/review-guide.md` と英語版                         | `incomplete` の review の扱いを、後ろの人の確定の有無で分けて書いた                            |
| `docs/ja/specdojo/guides/exec-operation-guide.md` と英語版                 | stage 別の失敗の表に、後ろに人の確定がない未充足の review の行を足した                         |
| `docs/ja/specdojo/standards/exec-human-finalize-standard.md` と英語版      | 「差し戻しでも完了になる」の記述を、完了を記録できない説明に直した                             |
| `docs/ja/specdojo/recipes/exec-human-finalize-recipe.md` と英語版          | 差し戻しの手順に、`exec complete` が拒否されることと、承認へ書き換えてから完了することを書いた |

英語版 4 件は、frontmatter の `translated_from.source_hash` を直した後の日本語版の SHA-256 に、日付を 2026-12-26 に更新した。`bac-task-completion` と `stsd-task-execution` に英語版はない。

### 5.3. 検証

cli の作業ツリーで実行した。

| 検査                                                                                  | 結果                                          |
| ------------------------------------------------------------------------------------- | --------------------------------------------- |
| `npx vitest run --config vitest.unit.config.ts`（上の unit テスト 4 ファイル）        | 79 件が成功                                   |
| `npx vitest run --config vitest.integration.config.ts`（`kata-review-stage` の 1 件） | 5 件が成功                                    |
| `npx tsc -b --noEmit`                                                                 | エラーなし                                    |
| `npx prettier --write`（変えた ts と md）                                             | 整形済み                                      |
| `npx markdownlint`（変えた md 10 件）                                                 | 指摘なし                                      |
| 全件のテスト、`lint:ts`、`lint:md`、`lint:fm`                                         | executor では流していない。親の検証で確かめる |

再開後（2026-12-26）: 親の検証 `cli:test-unit` で `tests/tools/check-japanese-literals.test.ts` が落ちた。`src/exec/finalize-gate.ts` の `APPROVED` の正規表現の行に `i18n-exempt` の印が無かったためで、`SENT_BACK` と同じ形で印を足した。ほかの実装は変えていない。このテストと `finalize-gate.test.ts`、`complete-finalize-gate.test.ts` の 3 ファイル 48 件が成功した。

### 5.4. 判断した点

- 止める場所を runner の完了の判定にした。review result は記録でき、保留の verdict（`grade-stale` など）と同じ経路で blocked になるため、再開の手順が既存のものと同じになる。
- 「人の確定」を `execution: human` だけでなく finalize の `approach` まで見るのは、人が下書きする段（`draft`）を確定と数えないためである。
- 完了済みの確定のタスクを数えないのは、もう判断できないためである。確定を `reopen` で戻した後に review をやり直す場合は、確定のタスクが未着手に戻るので数えられる。
- schedule や状態を読めなかったときは「人の確定がない」として止める。確かめられないまま完了にしないためである。
- `exec complete` の拒否は `--force` でも外さない。決定が「完了を記録できないようにする」であり、外すには確定判断を承認に書き換えれば足りるためである。
- 確定判断が未記入の result と、result がないタスクは止めない。決定の対象は「差し戻しのとき」であり、今までの流れを変えないためである。受入条件の BAC-06 の確認状況に、この場合は止まらないと書いた。
- `bps-task-completion` は直していない。差し戻しを PO が判断し、未充足では完了記録を作らないという業務の記述が、決定と食い違わないためである。

### 5.5. 残ること

- 英語版が、今回直す前の日本語版と一致していたかは、直した箇所の対応でしか確かめていない。git の読み取りが executor の権限で実行できず、直す前のハッシュと比べられなかった。`specdojo index stale-translations` で確かめるのは親か人に任せる。
- worktree で実行する経路（`src/exec/run/schedule-task.ts`）は、隔離しない実行と同じ関数を呼ぶが、実際の `exec run --worktree` では試していない。2 回目の試行（[[prj-0001:pjr-s3vz-task-completion-second-local-trial|PJR-S3VZ]]）で確かめる。
- cli の `tmp/` に、調査用のファイル `debug-later.ts` と `debug-later.test.ts` が残っている。削除が executor の権限で実行できなかった。`tmp/` は commit の対象外で、テストと lint の対象にも入らない。人が消す。
- 保護された設定の変更は要らない。

### 5.6. CHANGELOG に書く事項

- 区分: Changed
- 文案: schedule の review で verdict が `incomplete` のとき、同じ成果物の後ろに人の確定（`execution: human` の finalize）のタスクが無ければ、runner は完了を記録せず blocked にします。block の理由に、直す点と `specdojo register add` での起票の案内が残ります。後ろに人の確定のタスクがあれば、今までどおり完了を記録します。
- 区分: Changed
- 文案: 確定用の result の確定判断が差し戻しのタスクは、`exec complete` で完了を記録できなくなりました（`--force` でも記録できません）。未充足を直し、確定判断を承認に書き換えてから完了を記録します。

## 6. 関連ドキュメント

- 根拠: [[prj-0001:pjr-715z-incomplete-verdict-completion-policy]]、[[prj-0001:pjr-9t1p-task-completion-acceptance-check]]、[[prj-0001:pjr-gp63-task-completion-local-trial]]
- 影響先: [[bac-task-completion]]、[[stsd-task-execution]]、[[specdojo:review-guide]]、[[specdojo:exec-operation-guide]]、[[specdojo:exec-human-finalize-standard]]、[[specdojo:exec-human-finalize-recipe]]
- 追跡先: [[prj-0001:pjr-s3vz-task-completion-second-local-trial]]
