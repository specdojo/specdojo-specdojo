---
specdojo:
  id: prj-0001:pjr-kqaa-unknown-field-merge-and-ref-path-gaps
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
  registered_at: "2026-12-28T19:33:14Z"
  due_on: "2026-12-30"
  block_reason: "executor reported incomplete: 未知の欄を返す仕様にテストの期待値を合わせ、関連単体テスト165件が成功した。統合テストはサンドボックスでGit起動が拒否されたため未完了。"
  derived_from:
    - PJR-H6XH
    - PJR-A0HR
    - PJR-2AE7
---

# PJR-KQAA 知らない欄が統合で個票に入らない場合と、枝の名前と実在するパスの取り違えを直す

## 1. 概要

0.22.4 の公開前の確かめの指摘 5・6。個票が競合した統合で知らない欄が落ちることと、宣言したリポジトリにだけあるパスを枝の名前と読むことを直す

## 2. 入力

- 0.22.4 に入れる。統合先は `cli` のパッチの作業ブランチ
- 指摘 5: `cli:src/exec/worktree-ops-merge.ts` は、個票が競合すると、統合先だけの記帳を個票に当て直す。`rebuildRegisterTicketFromEvents` に渡る記帳から知らない欄が除かれているため、統合先で足した `read_only` が個票に入らない。記帳の値は残る
- 指摘 6: `isOnlyGitRefName`（`cli:src/exec/run/change-scope.ts`）は、プロジェクトに同じ名前の枝があると、宣言したリポジトリに実在するパスを見る前に「枝の名前」と決める

## 3. 完了条件

- 指摘 5: 個票が競合した統合の後も、知らない欄の値が個票に入る。値の形を確かめられない場合の扱いを決め、理由を書いてある
- 指摘 6: プロジェクトか、宣言したリポジトリのどれかに同じ名前のパスがあれば、枝の名前とみなさない。手元に無いリポジトリは飛ばす
- どちらも、直す前に落ちるテストがある
- 対応結果に「CHANGELOG に書く事項」がある（変更履歴の 0.22.4 の文を直す必要が無ければ「なし」）。`CHANGELOG.md` は変えない
- 全件のテストと lint は親の検証で確かめる

## 4. 作業内容

| No  | 作業                     | 担当 | 状態 | メモ |
| --- | ------------------------ | ---- | ---- | ---- |
| 1   | 2 件を直し、テストを足す | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
