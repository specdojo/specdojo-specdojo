---
specdojo:
  id: prj-0001:pjr-cd9k-evidence-schema-version-compat
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: decision
  item_status: open
  priority: medium
  owner: PO
  registered_at: "2026-12-24T23:20:14Z"
  derived_from:
    - PJR-MFS4
---

# PJR-CD9K 証跡と段の状態の版を上げるときの互換性の条件を決める

## 1. 背景

版を上げたときの既存の記録の読み込みと移行の条件が決まらず、V-15 を判定できない。次に schema_version を上げる前に決める

## 2. 入力

- 2026-12-25 の [[prj-0001:pjr-gvmg-tza8-triage-docs]] の照合で、設計の未決の追跡先が無いことが分かり、起票した
- 追跡の元: [[prj-0001:sf-task-execution]] の「証跡・段状態の版の互換性」
- 決める前に、今の動きと影響する文書・実装、選べる案の利点と欠点をまとめる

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
