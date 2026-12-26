---
specdojo:
  id: prj-0001:pjr-qftz-product-message-defaults
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: decision
  item_status: open
  priority: medium
  owner: PO
  registered_at: "2026-12-26T13:32:59Z"
  derived_from:
    - prj-0002:PJR-A650
---

# PJR-QFTZ プロダクトの commit・merge・ブランチ名の既定を、一般的な形に変えるか決める

## 1. 背景

repos に書式の設定がないと、プロダクトの commit と merge の題が exec(register PJR-XXXX) になり、変更の内容が伝わらない。Conventional Commits と git flow の形を既定にするかを決める。PJR-BNMV の「設定がない場合は今と同じ」を改める

## 2. 入力

- 利用者の意見（2026-12-26）: prj-0002 で足した commit メッセージの設定を、SpecDojo の既定にした方がよい
- 確認（0.20.0）: PJR-BNMV の決定内容では merge commit の既定は git の標準の `Merge branch '{branch}' into {target}` だが、実装と設定リファレンスの既定は `exec(register {id}): {title}` で、食い違っている
- 確認（2026-12-26）: prj-0001 の cli と vscode にも、書式の設定がない
- 確認（2026-12-26）: skill specdojo-onboarding のリポジトリを足す手順は、統合先と統合方式を選ぶだけで、書式の設定に触れていない。クイックスタートガイドには設定の例がある
- 確認（0.20.0）: prj-0002 の設定を書式の処理に渡し、ブランチ名・commit・merge commit が期待の形になることを確かめた。実際の exec run では試していない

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
