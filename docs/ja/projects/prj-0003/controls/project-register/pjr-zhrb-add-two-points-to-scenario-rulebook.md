---
specdojo:
  id: prj-0003:pjr-zhrb-add-two-points-to-scenario-rulebook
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
  registered_at: "2026-12-29T17:14:08Z"
  completed_at: "2026-12-29T17:25:20Z"
  conclusion: シナリオの rulebook に、質疑を会場が別に取るときの持ち時間と、共通の問い合わせ先の置き方を足した
  depends_on:
    - PJR-88Z5
  approach: rulebook-maintenance
  targets:
    - biz:psc-rulebook
---

# PJR-ZHRB シナリオの rulebook に、持ち時間と問い合わせ先の 2 点を足す

## 1. 概要

PJR-88Z5 の対応結果にある文案を、シナリオの rulebookに反映する。

## 2. 入力

- 反映する文案は、PJR-88Z5 の対応結果の「`biz:psc-rulebook`」の文案の全部である。オーケストレーターが読み、このまま反映してよいと判断した。

## 3. 完了条件

- PJR-88Z5 の文案が、`biz:psc-rulebook` にすべて反映され、前後の文とつながっている。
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
