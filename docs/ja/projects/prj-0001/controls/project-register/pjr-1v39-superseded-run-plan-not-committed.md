---
specdojo:
  id: prj-0001:pjr-1v39-superseded-run-plan-not-committed
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-21T21:05:29Z"
  due_on: "2026-12-26"
---

# PJR-1V39 作り直した run の plan が commit されず、push の前の検査で止まる

## 1. 課題内容

親が途中で止まった run を作り直すと、置き換えた run の result だけが commit され、plan が無いため検査が失敗する

## 2. 入力

- 2026-12-21 の project の develop の push が、PJR-33R7 と PJR-C4KY の置き換えた run の plan が無いために 2 回止まった。手元の plan を commit して解消した（3f4434403）
- オーケストレーターが、統合の確認と push で見つけた事実から起票した（2026-12-22）

## 3. 影響範囲

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 関係者       | _TODO_ |

## 4. 対応方針

| 項目     | 内容                                                             |
| -------- | ---------------------------------------------------------------- |
| 原因     | 入力のとおり                                                     |
| 対応策   | 完了条件の範囲で executor が案を比べて決め、理由を対応結果に書く |
| 依存事項 | なし                                                             |
| 完了条件 | 下の一覧                                                         |

完了条件:

- 親が途中で止まった run を `--force-restart` で作り直したとき、置き換えた run の記録（`run.json`・`plan.md`・`result.md`）が 1 回の記帳でそろって commit される。`result.md` だけが commit される状態を無くす。
- 置き換えた run の `plan.md` が手元にも無いときは、run を止めず、何が無いかを画面に出す。
- 使い捨てのリポジトリのテストで、作り直しの後に commit した記録が `specdojo exec validate` を通ることと、これまでの正常な run の commit の範囲が変わらないことを確かめる。直す前の実装で失敗するテストにする。
- 原因の場所（`cli:src/exec/run/register-core.ts`・`cli:src/exec/run/register-worktree.ts` の `supersededPaths` など）を確かめ、対応方針に書く。schedule のタスクと BYO の run に同じ誤りがあるかも見て、あれば直す。
- `CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」を書く。一時ファイルを残さない。
- typecheck・lint・関係する単体テストを流す。全件のテストは親の検証で確かめるので、流せないことだけを理由に incomplete にしない。

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
