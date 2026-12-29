---
specdojo:
  id: prj-0001:pjr-crhe-new-product-folder-stops
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-29T16:23:27Z"
---

# PJR-CRHE 製品のリポジトリに新しい最上位のフォルダを作る項目が、最後の統合で止まり、直し方が分からない

## 1. 概要

製品のリポジトリにまだ無いフォルダに agent が新しいファイルを作ると、executor と検証が終わった後の統合で止まる。始める前には分からず、エラーにも直し方が出ない。

## 2. 入力

- 2026-12-30 に、prj-0003 の PJR-EMTT が `specdojo-presentations` の `presentations/` に新しいファイルを作って止まった。空のフォルダに README を置いて commit し、task の作業ツリーに取り込んでから再開すると通った。
- 新しいファイルを許すのは、`docs/`・`src/` などの決まったフォルダと、HEAD にある最上位のフォルダだけである。作業用の一時ファイルを混ぜないための守りで、判定は `cli:src/exec/worktree-ops-commit.ts` にある。
- 入れる版は 0.23.x。実際の利用で困ったことに当たる（PJR-YKQN）。

## 3. 完了条件

- 止まったときのエラーと申し送りに、原因（新しい最上位のフォルダ）と直し方が出る。
- 項目の側で、作ってよいフォルダを前もって示せるかを検討し、案と勧めを対応結果に書いてある。守りの範囲を既定で広げない。
- 製品のリポジトリで新しい最上位のフォルダに作る場合のテストがある。
- 変更履歴は書かず、「CHANGELOG に書く事項」に区分と文案を書く。検査とテストは親の検証で確かめる。

## 4. 作業内容

| No  | 作業                             | 担当 | 状態 | メモ |
| --- | -------------------------------- | ---- | ---- | ---- |
| 1   | エラーと申し送りを直し、案を書く | DEV  | open | -    |
| 2   | 差分を確かめる                   | PM   | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
