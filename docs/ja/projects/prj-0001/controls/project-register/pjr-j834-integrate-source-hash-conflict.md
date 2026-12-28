---
specdojo:
  id: prj-0001:pjr-j834-integrate-source-hash-conflict
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-28T06:10:44Z"
  due_on: "2026-12-30"
---

# PJR-J834 統合の前に、翻訳元のハッシュだけの衝突を runner が解く

## 1. 概要

同じ文書を直す項目を並べて流すと、英語版の source_hash の 1 行だけが衝突して run が waiting で止まり、毎回手で解いて再開している。

## 2. 入力

- 2026-12-28 に PJR-FF88 と PJR-KCDX が、どちらも `command-reference-exec.md` の英語版の `source_hash` だけの衝突で止まった。本文は自動で合わさっていた
- 今は、作業ブランチへ統合先を取り込み、合わさった日本語版の内容からハッシュを計算し直して commit し、`--resume` している
- 入れる版は 0.23.0

## 3. 完了条件

- プロダクトとプロジェクトの統合で、衝突が翻訳元の版（`source_hash`、`docs/en/translated-from.yaml` の値）の行だけのとき、runner が合わさった原文から計算し直して解き、統合を続ける
- 原文か訳の本文に衝突があるとき、またはほかのファイルに衝突があるときは、今までどおり止まる。止まったときは、解くファイルと再開の方法が示される
- 解いた後の内容を親の検証で確かめてから統合する。両方の版で、訳がそれぞれの原文に合っていたことを確かめてから計算し直し、古い訳を新しいと偽らない
- 自動で解いたことと、対象のファイルが、統合の commit の本文と run の記録に残る
- 場合分けを使い捨てのリポジトリのテストで確かめてある。ガイドとリファレンス（日本語と英語）を直し、英語版の翻訳元のハッシュを更新してある
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。対応結果に「CHANGELOG に書く事項」を書く。全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
