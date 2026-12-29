---
specdojo:
  id: prj-0003:pjr-qs0a-align-slide-template
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0003:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-29T17:13:53Z"
  completed_at: "2026-12-29T17:24:52Z"
  conclusion: スライドの雛形に、外部への通信を止める設定・副題・削るときのノート・HTML の図の案内を足した
  depends_on:
    - PJR-88Z5
  approach: template-maintenance
  targets:
    - biz:psd-slidev-template
---

# PJR-QS0A スライドの型の手直しに、スライドの雛形を合わせる

## 1. 概要

PJR-88Z5 の対応結果にある文案を、スライドの雛形に反映する。

## 2. 入力

- 反映する文案は、PJR-88Z5 の対応結果の「`biz:psd-slidev-template`」の文案の全部である。オーケストレーターが読み、このまま反映してよいと判断した。
- 雛形は、Slidev で組み立てられる形を保つ。先頭の設定の間に空行を入れない。

## 3. 完了条件

- PJR-88Z5 の文案が、`biz:psd-slidev-template` にすべて反映され、前後の文とつながっている。
- 今の `biz:psd-slidev-rulebook` と食い違う所が、雛形に無い。
- 文案に無い変更を足していない。`status` は `draft` のままである。
- 自分で変えたファイルの検査（markdownlint と Prettier）を流して通す。全体の検査は親の検証で確かめる。

## 4. 作業内容

| No  | 作業                 | 担当 | 状態 | メモ |
| --- | -------------------- | ---- | ---- | ---- |
| 1   | 完了条件に沿って直す | DEV  | done | -    |
| 2   | 実物を読んで確かめる | PM   | done | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
