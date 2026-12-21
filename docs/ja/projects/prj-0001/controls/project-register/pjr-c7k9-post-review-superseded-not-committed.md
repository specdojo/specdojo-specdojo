---
specdojo:
  id: prj-0001:pjr-c7k9-post-review-superseded-not-committed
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
  registered_at: "2026-12-21T22:14:36Z"
  due_on: "2026-12-26"
---

# PJR-C7K9 post-review をやり直すと、置き換えた result が commit されずに残る

## 1. 課題内容

前の未完了の post-review の result を superseded に書き換えても、その記録が記帳の commit に入らず、作業ツリーに未 commit の変更が残る

## 2. 入力

- PJR-1V39 の申し送り（2026-12-22）。cli の src/exec/run/register-post-review.ts は置き換えた result を commit の対象に入れない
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

- post-review をやり直すとき、前の未完了の post-review の `result.md` を `superseded` に書き換えたら、その記録（`result.md` と、そろって要る記録）が同じ記帳の commit に入る。作業ツリーに未 commit の変更が残らない。
- 原因の場所（`cli:src/exec/run/register-post-review.ts` の `scaffoldResult` の呼び出しなど）を確かめ、対応方針に書く。PJR-1V39 で足した `cli:src/exec/run/superseded-records.ts` を使えるなら使い、同じ処理を写さない。
- 使い捨てのリポジトリのテストで、post-review を 2 回流した後に未 commit の変更が無いことと、`specdojo exec validate` が通ることを確かめる。直す前の実装で失敗するテストにする。実際の agent は呼ばない。
- `CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」を書く。一時ファイルを残さない。
- typecheck・lint・関係する単体テストを流す。全件のテストは親の検証で確かめるので、流せないことだけを理由に incomplete にしない。

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
