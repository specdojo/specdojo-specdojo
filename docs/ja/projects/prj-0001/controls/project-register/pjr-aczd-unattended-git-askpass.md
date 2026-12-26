---
specdojo:
  id: prj-0001:pjr-aczd-unattended-git-askpass
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-26T13:48:19Z"
  due_on: "2027-01-05"
  block_reason: "parent validation failed: cli:test-unit"
  derived_from:
    - PJR-XDGK
  commit_type: fix
  commit_scope: sync
---

# PJR-ACZD 人が操作しない同期で、認証の入力の画面を出さない

## 1. 概要

GIT_TERMINAL_PROMPT だけでは askpass の画面が止まらない見込みと、Windows で監視役が残る見込みを確かめて直す

## 2. 入力

- indie が 2026-12-26 夜に、朝まで自律的に進めることを任せた。その範囲でオーケストレーターが起票した
- PJR-XDGK の対応結果「気づいた点」の 2 件。どちらもコードを読んだ見立てで、動かして確かめていない

## 3. 完了条件

- 人が操作しない実行（端末が無い、または背面）の同期の通信で、`GIT_ASKPASS`・`core.askPass`・`SSH_ASKPASS` が設定されていても、入力の画面を出さずに失敗し、認証が必要と案内する。まず今の版で画面が出うることを、偽の askpass で再現して確かめる。再現しなければ直さず、そのことを書く。
- 人が端末で操作しているときの認証の入力と、設定済みの認証情報の自動の利用（credential helper）は、今までどおり使える。
- Windows で、呼び出し元が先に終わっても監視役が気づかない見込みについて、コードと Node の公式の文書で確かめ、直せるなら直す。Linux で試せない部分は未確認と書く。動きの確かめは GitHub の Windows の検査で行う。
- 上の場合分けのテストがある。Linux で今あるテストは減らさない。
- 変更履歴のファイル・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 保護された設定の変更が要るときは、案を対応結果に書き、報告の `handoff` にも書く。
- 日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ |
| --- | -------------------------------------- | ---- | ---- | ---- |
| 1   | 今の動きを確かめ、直し方を決める       | DEV  | open |      |
| 2   | 直して、テストと文書（日英）をそろえる | DEV  | open |      |
| 3   | 検証し、対応結果にまとめる             | DEV  | open |      |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
