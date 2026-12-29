---
specdojo:
  id: prj-0001:pjr-jgp0-test-code-security-rules
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: easy
  owner: ARC
  registered_at: "2026-12-29T00:08:45Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-29T08:05:22Z"
  conclusion: テストが触れてよい範囲の規則を、代わりの方法と一緒にテストの規則へ足した。
  derived_from:
    - PJR-K34B
---

# PJR-JGP0 テストのコードで外部の通信・ホーム・認証情報に触れない規則を、指示文に加える

## 1. 概要

agent がうっかり書くのを防ぎ、機械の検査とレビューの基準にする

## 2. 入力

- 対象は `cli:.github/instructions/vitest.instructions.md`。保護された設定のため、executor には渡さず、オーケストレーターが feature ブランチで直す
- 規則は守りの本体ではない。悪意のある指示に従った agent は、規則も守らないことがある

## 3. 完了条件

- テストのコードから、外部への通信、ホームの下の実物の読み書き、認証情報の環境変数とファイルの読み取りをしないことと、要るときの代わりの方法（mock・一時フォルダ・手元の待ち受け）が書いてある
- 今のテストと食い違う規則になっていない

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ |
| --- | -------------------------------------- | ---- | ---- | ---- |
| 1   | 今のテストの使い方を調べ、規則を加える | ARC  | done | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

テストの規則に「テストが触れてよい範囲」の節と禁止事項 1 件を足し、indie が差分を確かめて承認した後、0.23.0 のブランチへ取り込んだ。今の通信のテスト 2 件は 127.0.0.1 の待ち受けを使っており、規則と食い違わない。CHANGELOG に書く事項は無い（利用者へ配らない規則）。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
