---
specdojo:
  id: prj-0001:pjr-a8zf-docs-lint-comment-placeholder
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: low
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-29T16:23:33Z"
  completed_at: "2026-12-29T17:10:42Z"
  conclusion: docs-lint が HTML コメントの中の山括弧の目印を誤りにしないように直した。本文の目印は今までどおり誤りにする
---

# PJR-A8ZF docs-lint が、HTML コメントの中の山括弧の目印も誤りにする

## 1. 概要

表示されない HTML コメントの中に山括弧の目印を書いても、remark の検査が誤りにする。template の書く人への案内で起きる。

## 2. 入力

- 2026-12-30 に、prj-0003 の PJR-78T7 で `lint-fm-changed` が止まった。コメントの中の書き方を変えて通した。
- 検査は `cli:packages/docs-lint` にある。入れる版は 0.23.x。

## 3. 完了条件

- HTML コメントの中だけにある山括弧の目印を、誤りにしない。本文の目印は今までどおり誤りにする。
- 両方の場合のテストがある。複数行のコメントも含める。
- 変更履歴は書かず、「CHANGELOG に書く事項」に区分と文案を書く。検査とテストは親の検証で確かめる。

## 4. 作業内容

| No  | 作業                   | 担当 | 状態 | メモ                       |
| --- | ---------------------- | ---- | ---- | -------------------------- |
| 1   | 検査を直してテストする | DEV  | done | 実装と回帰テストを追加した |
| 2   | 差分を確かめる         | PM   | done | 実装者から PM への引き継ぎ |

## 5. 対応結果

remark の HTML ノードからタグ名を調べる前に HTML コメント部分を除外した。単行・複数行コメント内の目印は検出せず、コメント後の本文にある目印は検出する回帰テストを追加した。実装は `cli:packages/docs-lint/src/remark-no-unescaped-angle-placeholder.ts`、テストは `cli:tests/packages/docs-lint/remark-no-unescaped-angle-placeholder.test.ts`。検査とテストは親 runner の検証待ち。PM は実装差分を確認する。

### CHANGELOG に書く事項

- 修正（docs-lint）: HTML コメントの中に書いた `<lang>` のような目印を、山括弧の書き忘れとして誤りにしていた問題を直しました。本文の目印は、これまでどおり誤りにします。

## 6. 関連ドキュメント

- `cli:packages/docs-lint/src/remark-no-unescaped-angle-placeholder.ts`
- `cli:tests/packages/docs-lint/remark-no-unescaped-angle-placeholder.test.ts`
