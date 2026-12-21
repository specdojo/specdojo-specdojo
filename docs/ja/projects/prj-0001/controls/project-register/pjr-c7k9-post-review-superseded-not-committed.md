---
specdojo:
  id: prj-0001:pjr-c7k9-post-review-superseded-not-committed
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
  registered_at: "2026-12-21T22:14:36Z"
  due_on: "2026-12-26"
  completed_at: "2026-12-21T22:37:47Z"
  conclusion: post-review をやり直したとき、置き換えた記録を同じ記帳の commit に入れるようにした。
---

# PJR-C7K9 post-review をやり直すと、置き換えた result が commit されずに残る

## 1. 課題内容

前の未完了の post-review の result を superseded に書き換えても、その記録が記帳の commit に入らず、作業ツリーに未 commit の変更が残る

## 2. 入力

- PJR-1V39 の申し送り（2026-12-22）。cli の src/exec/run/register-post-review.ts は置き換えた result を commit の対象に入れない
- オーケストレーターが、統合の確認と push で見つけた事実から起票した（2026-12-22）

## 3. 影響範囲

| 観点         | 影響                                                                |
| ------------ | ------------------------------------------------------------------- |
| スコープ     | register の worktree 実行で、`--post-review` をやり直す場合         |
| スケジュール | 残った変更を手で commit する手間が、後の作業の前に入る              |
| コスト       | やり直すたびに、残った変更の原因の調査と commit が要る              |
| 品質         | 統合先の記録が `blocked` のまま残り、手元の `superseded` と食い違う |
| 関係者       | オーケストレーター、push する人                                     |

## 4. 対応方針

| 項目     | 内容                                                                                                                                                                                                                                                 |
| -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 原因     | `cli:src/exec/run/register-post-review.ts` の `runRegisterPostReview` が、`scaffoldResult` の返す `supersededPaths` を捨てていた。記帳の commit の対象は今回の post-review の plan・result と run のディレクトリだけで、置き換えた result が入らない |
| 対応策   | `supersededPaths` を `cli:src/exec/run/superseded-records.ts` の `supersededRunRecordPaths` に渡し、返る記録を記帳の commit に足す                                                                                                                   |
| 依存事項 | なし                                                                                                                                                                                                                                                 |
| 完了条件 | 下の一覧                                                                                                                                                                                                                                             |

完了条件:

- post-review をやり直すとき、前の未完了の post-review の `result.md` を `superseded` に書き換えたら、その記録（`result.md` と、そろって要る記録）が同じ記帳の commit に入る。作業ツリーに未 commit の変更が残らない。
- 原因の場所（`cli:src/exec/run/register-post-review.ts` の `scaffoldResult` の呼び出しなど）を確かめ、対応方針に書く。PJR-1V39 で足した `cli:src/exec/run/superseded-records.ts` を使えるなら使い、同じ処理を写さない。
- 使い捨てのリポジトリのテストで、post-review を 2 回流した後に未 commit の変更が無いことと、`specdojo exec validate` が通ることを確かめる。直す前の実装で失敗するテストにする。実際の agent は呼ばない。
- `CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」を書く。一時ファイルを残さない。
- typecheck・lint・関係する単体テストを流す。全件のテストは親の検証で確かめるので、流せないことだけを理由に incomplete にしない。

## 5. 対応結果

### 5.1. 直したこと

- 置き換えた post-review の `result.md` と、同じ run の未 commit の記録を、やり直した post-review の記帳の commit に入れる。commit 済みで変わっていない記録は足さない。
- `supersededRunRecordPaths` に `includeLogs` を足し、post-review だけが使う。post-review の記帳は run のディレクトリをログごと commit するため、親が途中で止まった post-review のログも残さないようにした。ほかの呼び出し元の範囲は変わらない。
- `cli:docs/ja/specdojo/guides/exec-operation-guide.md` に、やり直した時の記録の扱いを足した。

### 5.2. 案の比較

| 案                                          | 判断     | 理由                                                                                               |
| ------------------------------------------- | -------- | -------------------------------------------------------------------------------------------------- |
| `supersededPaths` の `result.md` だけを足す | 採らない | 親が途中で止まった post-review では plan と状態が欠けたまま commit され、PJR-1V39 と同じ誤りになる |
| 置き換えた直後に別の commit を作る          | 採らない | 「同じ記帳の commit」という完了条件に合わない                                                      |
| PJR-1V39 の処理を使い、記帳の commit に足す | 採る     | 処理を写さず、止まった段を閉じる扱いもそろう                                                       |

### 5.3. 確認結果

- 使い捨てのリポジトリのテスト `cli:tests/src/exec/register-post-review-superseded.integration.test.ts`（2 件）を足した。agent は偽のスクリプトで、実際の agent は呼ばない。直す前の実装では 2 件とも、置き換えた記録が commit に無いために失敗し、直した後は通った。
  - post-review を 2 回流すと、置き換えた `result.md` が 2 回目の記帳の commit に入る。
  - 記帳の前に親が止まった post-review は、`plan.md`・`result.md`・`pipeline-state.json`・ログがそろって入る。
  - どちらも、終わった後に未 commit の変更が無く、`exec validate --records-only`（実行記録の検査）が通る。`--records-only` を付けない検査は流していない。
- PJR-1V39 のテスト（4 件）と、関係する単体テスト（16 件）が通った。型の検査と ESLint にエラーは無い。全件のテストは親の検証に任せる。

### 5.4. CHANGELOG に書く事項

- 修正: register の post-review をやり直すと、置き換えた post-review の `result.md`（`superseded`）が commit されず、作業ツリーに残る問題を直した。やり直した post-review の記帳の commit に、未 commit の記録とともに入れる。

### 5.5. 申し送り

- やり直した post-review の親も記帳の前に止まった場合、その前に `superseded` になった記録は、次のやり直しでも対象に入らず未 commit で残る。`scaffoldResult` は、今回 `superseded` に変えた result だけを返すため。コードを読んで分かったことで、試していない。手で commit すれば解消する。直すかは別の項目で判断する。

## 6. 関連ドキュメント

- [[prj-0001:pjr-1v39-superseded-run-plan-not-committed]]
- [[specdojo:exec-operation-guide]]
