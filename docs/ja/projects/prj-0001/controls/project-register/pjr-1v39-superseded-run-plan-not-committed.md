---
specdojo:
  id: prj-0001:pjr-1v39-superseded-run-plan-not-committed
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-21T21:05:29Z"
  due_on: "2026-12-26"
  completed_at: "2026-12-21T22:00:33Z"
  conclusion: 作り直した run の plan・result・pipeline-state をそろえて commit し、止まった段を閉じるようにした。
---

# PJR-1V39 作り直した run の plan が commit されず、push の前の検査で止まる

## 1. 課題内容

親が途中で止まった run を作り直すと、置き換えた run の result だけが commit され、plan が無いため検査が失敗する

## 2. 入力

- 2026-12-21 の project の develop の push が、PJR-33R7 と PJR-C4KY の置き換えた run の plan が無いために 2 回止まった。手元の plan を commit して解消した（3f4434403）
- オーケストレーターが、統合の確認と push で見つけた事実から起票した（2026-12-22）

## 3. 影響範囲

| 観点         | 影響                                                            |
| ------------ | --------------------------------------------------------------- |
| スコープ     | register の run の作り直し（worktree と、commit する in-place） |
| スケジュール | push の前の検査が止まり、手での commit が要る                   |
| コスト       | 止まるたびに原因の調査と記録の補いが要る                        |
| 品質         | 統合先の実行記録が欠け、`exec validate` を通らない              |
| 関係者       | オーケストレーター、push する人                                 |

## 4. 対応方針

| 項目     | 内容                                                                                                                                                                                                                                                                                                                   |
| -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 原因     | `cli:src/exec/results.ts` の `scaffoldResult` が返す `supersededPaths` は `result.md` だけで、`register-worktree.ts` の checkpoint と `register-core.ts` の in-place の commit がそのまま使っていた。親が途中で止まった run の `plan.md` と `pipeline-state.json` は統合先に未 commit で残り、どの commit にも入らない |
| 対応策   | 置き換えた run の未 commit の記録をそろえて commit の対象にする処理を `cli:src/exec/run/superseded-records.ts` に置き、2 つの経路から使う                                                                                                                                                                              |
| 依存事項 | なし                                                                                                                                                                                                                                                                                                                   |
| 完了条件 | 下の一覧                                                                                                                                                                                                                                                                                                               |

完了条件:

- 親が途中で止まった run を `--force-restart` で作り直したとき、置き換えた run の記録（`run.json`・`plan.md`・`result.md`）が 1 回の記帳でそろって commit される。`result.md` だけが commit される状態を無くす。
- 置き換えた run の `plan.md` が手元にも無いときは、run を止めず、何が無いかを画面に出す。
- 使い捨てのリポジトリのテストで、作り直しの後に commit した記録が `specdojo exec validate` を通ることと、これまでの正常な run の commit の範囲が変わらないことを確かめる。直す前の実装で失敗するテストにする。
- 原因の場所（`cli:src/exec/run/register-core.ts`・`cli:src/exec/run/register-worktree.ts` の `supersededPaths` など）を確かめ、対応方針に書く。schedule のタスクと BYO の run に同じ誤りがあるかも見て、あれば直す。
- `CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」を書く。一時ファイルを残さない。
- typecheck・lint・関係する単体テストを流す。全件のテストは親の検証で確かめるので、流せないことだけを理由に incomplete にしない。

## 5. 対応結果

### 5.1. 直したこと

- 置き換えた run の `plan.md`・`result.md`・`pipeline-state.json`（統合先に未 commit で残っていれば `evidence.json` と共通規約の写しも）を、作り直した run の 1 回の commit に入れる。すでに commit 済みで変わっていない記録は対象に足さない。
- worktree を破棄する前に、一度も commit されていない run の最新の `pipeline-state.json` を統合先へ写す。統合先の写しは準備の段で更新が止まり、実際に止まった段と食い違うため。
- 止まった run の `running` の段は `failed` にして閉じる。`running` のまま commit すると、evidence の無い run として `exec validate` が落ちるため。
- `plan.md` が手元にも worktree にも commit にも無いときは、欠けている記録と run の場所を警告に出して続ける。未 commit の `result.md` は単独では commit しない。
- `--force-restart` の警告から、同じ内容が統合先に残る記録を外した。
- `cli:docs/ja/specdojo/guides/exec-operation-guide.md` に、作り直しの時の記録の扱いを足した。

_ASSUMPTION_: 完了条件の `run.json` は、register の run で状態を持つ `pipeline-state.json` と読んだ。register の run に `run.json` というファイルは無い（grade の run だけが使う）。

### 5.2. 案の比較

| 案                                           | 判断     | 理由                                         |
| -------------------------------------------- | -------- | -------------------------------------------- |
| `result.md` に `plan.md` だけを足す          | 採らない | 検査は通るが、完了条件の状態の記録が残らない |
| 置き換えた run を commit せず消す            | 採らない | 止まった run の経緯が履歴から消える          |
| 記録をそろえ、止まった段を閉じて commit する | 採る     | 履歴が残り、検査の規則を緩めずに通る         |

### 5.3. ほかの経路の確認

コードを読んで確かめた。どちらも直していない。

- schedule のタスク: 同じ誤りは無い。`cli:src/exec/trailing-records.ts` がタスクの run の記録をまとめて選び、必須の記録が欠ける run を commit から外す。
- BYO の run（`exec run --plan`）: 同じ誤りは無い。runner が commit をしない。

### 5.4. 確認結果

- 使い捨てのリポジトリのテスト `cli:tests/src/exec/register-superseded-records.integration.test.ts`（4 件）が通った。`--force-restart` の後に `exec validate --records-only` が通ること、plan が無い時の警告と続行、in-place の commit、wait の commit の後の作り直しで commit の範囲が変わらないことを確かめる。
- `result.md` だけを渡す直す前の動作に戻すと、上の 4 件のうち 3 件が失敗した。残る 1 件は範囲が変わらないことの確認で、前後とも通る。
- 段を閉じる処理の単体テスト `cli:tests/src/exec/run/superseded-records.test.ts`（3 件）と、関係する既存のテスト（worktree・wait・再開・複数 ID・記帳・作り直し）が通った。型の検査と、変えた範囲の ESLint にエラーは無い。全件のテストは親の検証に任せる。

### 5.5. CHANGELOG に書く事項

- 修正: 親が途中で止まった register の run を作り直すと、置き換えた run の `result.md` だけが commit され、`exec validate` と push の前の検査が失敗する問題を直した。`plan.md`・`result.md`・`pipeline-state.json` をそろえて commit する。`plan.md` が無い場合は警告を出して続ける。

### 5.6. 申し送り

- post-review をやり直すと、前の未完了の post-review の `result.md` が `superseded` に書き換わるが、`cli:src/exec/run/register-post-review.ts` はそれを commit の対象に入れない。`result.md` だけが commit される誤りではないため直していない。未 commit の変更が残りうるので、別の項目にするかの判断が要る。
- 作り直した run の親がまた途中で止まり、`--resume` で再開する場合は試していない。統合先に残る置き換えた run の記録は再開の時の記帳の対象に入らず、統合の前の重なりの検査で止まる可能性がある。直す前から `result.md` で同じ条件になる。

## 6. 関連ドキュメント

- [[prj-0001:pjr-14ce-waiting-run-records-push-block]]
- [[prj-0001:pjr-fwbw-stopped-run-records-block-push]]
- [[prj-0001:pjr-33r7-kata-cdfd-from-kinuya-run]]
- [[prj-0001:pjr-c4ky-release-script-update-package]]
