---
specdojo:
  id: prj-0001:pjr-d9sz-accept-completed-status
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-29T06:46:34Z"
  due_on: "2026-12-30"
  completed_at: "2026-12-29T07:58:25Z"
  conclusion: 報告の completed を complete と読むようにした。知らない値は未完了のままで、理由に書かれた値と使える値を出す。
---

# PJR-D9SZ 報告の completed を complete と読む

## 1. 概要

executor が報告の `completion_status` に completed と書くと、作業が終わっていても未完了として止まる。書き方の揺れは complete と読み、それ以外の値は今までどおり未完了とする。

## 2. 入力

- 読み取りは `cli:src/exec/evidence.ts` にある。PJR-6JZY で実際に起きた。
- 大文字と前後の空白の違いも同じ値と読む。done・success など意味を推し量る値は広げない。
- 未完了と読んだときは、書かれていた値と使える値を、止めた理由に示す。

## 3. 完了条件

- `completed` と書いた報告が `complete` として扱われ、記録には `complete` で残る
- 知らない値は未完了のままで、理由に書かれた値と使える値が出る
- 両方の単体テストがある。検査とテストは親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                                                       | 担当 | 状態 | メモ                                               |
| --- | ---------------------------------------------------------- | ---- | ---- | -------------------------------------------------- |
| 1   | `cli:src/exec/evidence.ts` と `cli:tests/src/exec/` を直す | DEV  | done | 状態の正規化と未知の値の停止理由、単体テストを追加 |

## 5. 対応結果

`completed` と大文字・前後の空白を正規化し、未知の値は未完了とした上で元の値と使える値を停止理由に記録する。`cli:src/exec/evidence.ts` と `cli:tests/src/exec/evidence.test.ts` を変更した。検査とテストは親 runner が実行する。残課題はない。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
