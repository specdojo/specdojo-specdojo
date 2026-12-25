---
specdojo:
  id: prj-0001:pjr-vjp2-grade-unavailable-scope-owner
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-25T22:03:06Z"
  due_on: "2027-01-05"
  block_reason: "integrate failed: cli: pre-integration check failed (no repository was integrated in this attempt): cli: merge conflicts with feature/day-1226-code: docs/en/specdojo/guides/review-guide.md, docs/ja/pr…"
  derived_from:
    - PJR-9T1P
  commit_type: feat
  commit_scope: grade
---

# PJR-VJP2 評価不能の記録に、停止範囲と補完の担当を残す

## 1. 概要

評価できなかったときの記録に、どこまで止めるかと誰が補うかの欄が無いため足す

## 2. 入力

- 2026-12-26 の監査で見つかり、indie が同じ日に起票と対応を承認した
- 照合の結果（PJR-9T1P）: BAC-03 に足りない
- 完了条件の定義が無い成果物を評価不能にするかも、未決として挙がっている

## 3. 完了条件

- 評価不能のときの記録と表示に、停止の範囲と補完の担当が残る。担当はカタログの owner などの今ある情報から決め、決められないときはその旨を書く。
- 記録の形を変えるときは、前の版の記録も読める。schema・日英の文書・テストをそろえる。
- 完了条件の定義が無い成果物の扱いは変えず、選べる案とお勧めを対応結果に書く。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 保護された設定の変更が要るときは、案を対応結果に書き、報告の `handoff` にも書く。
- 日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                                                                                     |
| --- | -------------------------------------------- | ---- | ---- | -------------------------------------------------------------------------------------------------------- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | 評価不能の記録は block の理由（自由記述）で、作るのは `cli:src/exec/review-completion.ts` だけと確かめた |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | done | block の理由に `scope=` と `owner=` を足し、テスト・review ガイド（日英）・BAC の実装状況を直した        |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | 変えたテストのファイルと整形を流した。全件のテスト・型検査・lint は親の検証で確かめる                    |

## 5. 対応結果

### 5.1. 実施内容

- 評価不能の記録は、runner が review タスクを blocked にするときの block の理由である。block の event、result の `block_reason`、画面の `Review not completed:` / `run blocked:` の行に同じ文が出る。作る場所は `cli:src/exec/review-completion.ts` の `reviewCompletionBlockReason` だけである。
- 評価不能の 2 つの場合（grade が再試行の後も失敗した場合、verdict が `grade-unavailable` の場合）の block の理由の末尾に、`; scope=<停止の範囲>; owner=<補完の担当>` を足した。
  - 停止の範囲は「その review タスクの完了と、それに依存するタスク」とし、タスク ID を入れる。runner が実際に止めるのはこの範囲だけで、成果物やほかのタスクは止めないため、そのとおりに書いた。
  - 補完の担当は schedule のタスクの `owner` とした。無いときは `owner=undetermined (the task has no owner; decide who supplies the missing grade)` と書く。
- 呼び出し元（`cli:src/exec/run/schedule-task.ts`、`cli:src/exec/run/in-place.ts`）からタスク ID と `owner` を渡すようにした。
- 記録の形は自由記述の文字列のままで、`block_reason` の schema は変えていない。以前の記録（`scope=`・`owner=` が無い）はそのまま読める。block の理由を `need=`・`ref=` で分解して読む処理は `cli`・`vscode` の `src` に無いことを確かめた。
- 文書は、review ガイド（日英）に 1 項目を足し、英語版の `translated_from` の `source_hash` と `date` を更新した。[[bac-task-completion]] の BAC-03 の実装状況の欄を、欄が無いという記述から今の動きへ直した（`status` は変えていない）。
- 完了条件の定義が無い成果物の扱いは変えていない。

### 5.2. 変更ファイル

- `cli:src/exec/review-completion.ts`: `ReviewHoldContext`・`reviewHoldScopeAndOwner` を足し、評価不能の block の理由へ付ける。
- `cli:src/exec/run/schedule-task.ts`、`cli:src/exec/run/in-place.ts`: タスク ID と `owner` を渡す。
- `cli:tests/src/exec/review-completion.test.ts`: 既存の期待値を直し、担当あり・担当なし・評価不能でない verdict には付かないことのテストを足した。
- `cli:docs/ja/specdojo/guides/review-guide.md`、`cli:docs/en/specdojo/guides/review-guide.md`: `scope=`・`owner=` の説明。
- `cli:docs/ja/product/050-business-acceptance-criteria/bac-task-completion.md`: BAC-03 の実装状況（整形で表の桁もそろえ直された）。

### 5.3. 迷った点と選んだ理由

- 構造化した欄（schema の項目）を新しく作らず、block の理由の `key=value` に足した。今の記録が `<理由>; need=...; ref=...` の形で、event・result・画面の 3 か所へ同じ文が流れるため、欄を足すより変更が小さく、以前の記録との互換の処理も要らない。機械で読む必要が出たら、`block_reason` と別の項目に分ける案を別の項目で扱う。
- 担当はカタログの成果物の項目ではなく schedule のタスクの `owner` から取った。成果物カタログの項目（`DctDeliverableItem`）に owner の項目が無く、今ある情報で役割が決まるのはタスクの `owner` だけだったためである。review タスクの `owner` は review の担当の役割であり、[[bps-deliverable-evaluation]] の E-01 が記録の担当とする QE と同じとは限らない。
- `grade-stale` と `changed-during-review` には付けなかった。この 2 つは評価不能ではなく鮮度の保留（BAC-07）で、評価し直せば進むためである。そろえるほうがよければ 1 行の変更で足せる。
- 登録簿の項目の post-review（`cli:src/exec/run/register-post-review.ts`）と Job（`cli:src/exec/run/job.ts`）は、verdict を別の経路で扱い、この block の理由を使わない。今回は schedule のタスクと in-place の実行だけを直した。_ASSUMPTION_: BAC-03 の対象は schedule のタスクの完了である。登録簿・Job の評価不能にも同じ欄が要るかは、次の照合で確かめる。

### 5.4. 完了条件の定義が無い成果物の扱い（未決。今回は変えていない）

今は、評価不能にせず「完了条件なし」として観点だけで評価する。選べる案は次のとおり。

| 案  | 内容                                                                                            | 利点                                            | 欠点                                                                |
| --- | ----------------------------------------------------------------------------------------------- | ----------------------------------------------- | ------------------------------------------------------------------- |
| A   | 今のまま（完了条件なしとして評価する）                                                          | 変更が無い                                      | 完了条件の抜けに気づけない                                          |
| B   | 評価はそのまま行い、定義が無いことを評価結果と review plan に明示し、カタログの検証で警告にする | 既存の成果物を止めずに、抜けが見える            | 警告を直すかは人に任される                                          |
| C   | 評価不能（`grade-unavailable`）にして完了を保留する                                             | BAC-03 の「必須の基準を取得できない」に最も忠実 | 完了条件を書いていない既存の成果物の review がすべて blocked になる |

お勧めは B。観点による grade・finding は確定できるので評価不能とは言いにくく、C は既存のプロジェクトへの影響が大きい。C にするなら、成果物カタログの `done_criteria` を必須にする移行と合わせて decision で決める。カタログの検証が今この警告を出しているかは、今回は確かめていない。

### 5.5. CHANGELOG に書く事項

- 区分: Changed
- 文案: 評価不能（review の前の grade が再試行の後も失敗した場合と、verdict が `grade-unavailable` の場合）で review タスクを blocked にするとき、block の理由に停止の範囲（`scope=`）と補完の担当（`owner=`）を残すようにした。担当は schedule のタスクの `owner` で、無いときは未定と書く。

### 5.6. 保護された設定

変更は要らない。

### 5.7. 検証

- `npx vitest run tests/src/exec/review-completion.test.ts`（`cli`）: 15 件が通った。
- `npx prettier --write`（変えた 7 ファイル）: 済み。
- 全件のテスト・型検査・lint は親の検証で確かめる。

### 5.8. 残課題

- 完了条件の定義が無い成果物の扱いを決める（上の案 A〜C）。
- 登録簿の項目・Job の評価不能にも停止の範囲と担当を残すかを決める。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-9t1p-task-completion-acceptance-check]]
