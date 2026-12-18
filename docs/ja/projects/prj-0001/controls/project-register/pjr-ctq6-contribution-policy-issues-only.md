---
specdojo:
  id: prj-0001:pjr-ctq6-contribution-policy-issues-only
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: decision
  item_status: open
  priority: high
  owner: PO
  registered_at: "2026-12-18T23:18:08Z"
  due_on: "2026-12-24"
---

# PJR-CTQ6 外からの貢献は issue だけを受け、Pull Request は今は受けない

## 1. 背景

SpecDojo が配るものは agent への指示（本文・skill・hook・権限の設定）で、外からの変更は確かめる負担が大きい。提案は issue で受け、実装は登録簿で行う。

## 2. 入力

- 2026-12-19 indie: README で issue と PR を歓迎すると出しているが、agent がコーディングする今、知らない人からの PR は受けるか迷う。
- GitHub は 2026-02 に、PR を開ける人を collaborator に限る設定と、PR を止める設定を足した（<https://github.blog/changelog/2026-02-13-new-repository-settings-for-configuring-pull-request-access/>）。

## 3. 検討した選択肢

| 選択肢 | 内容   | 利点   | 懸念   |
| ------ | ------ | ------ | ------ |
| A      | _TODO_ | _TODO_ | _TODO_ |

## 4. 決定内容

_TODO_: 採択した内容を明確に記載する。

## 5. 採択理由

- _TODO_: 判断根拠を記載する。

## 6. 承認

| 項目     | 内容   |
| -------- | ------ |
| 決定者   | _TODO_ |
| 決定日   | _TODO_ |
| 承認方式 | _TODO_ |
| 証跡     | _TODO_ |

- 承認方式は `commit` または `PR` を記載する。`PR` の場合は証跡に PR URL と merge SHA を本文テキストで記載する。
- 不可逆・高リスク・framework schema 破壊的変更に該当する決定は `PR` 方式で承認する。

## 7. 影響範囲とフォローアップ

| 項目       | 内容   |
| ---------- | ------ |
| 影響範囲   | _TODO_ |
| 必要な対応 | _TODO_ |
| 追跡先     | _TODO_ |

## 8. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
