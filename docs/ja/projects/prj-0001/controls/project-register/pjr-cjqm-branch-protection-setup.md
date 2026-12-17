---
specdojo:
  id: prj-0001:pjr-cjqm-branch-protection-setup
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: low
  owner: OPS
  registered_at: "2026-09-23T02:37:14Z"
  due_on: "2026-12-31"
---

# PJR-CJQM main と develop に、PR と承認を必須とする保護を設定する

## 1. 概要

[[specdojo:git-branching-standard]] は、複数人・複数 actor の運用で `main` と `project/<project-id>/develop` の保護を求めている。今は削除と force-push の禁止だけを設定しており（2026-12-09）、Pull Request と承認の必須は未設定である。本項目は、複数人の開発が具体化した時点で残りの保護を設定する作業を扱う。

当初は統合専用の actor を bypass に指定する方式（PJR-11EX）を前提にしていたが、PJR-2TX0（2026-11-21）がそれを置き換えた。2026-12-17 に indie が、保護の例外を置かず、exec の成果も Pull Request で統合する方式を改めて確かめたため、完了条件を直した。

リポジトリの管理権限が要るため、担当は OPS（人）とする。

## 2. 完了条件

PJR-2TX0（保護の例外を置かず、sync ブランチだけを直接 push で共有する方式）に従う。統合専用の GitHub App・service account は使わない。

- `main` に、サーバー側の保護が設定されている（Pull Request 経由、承認 1 件以上、Code Owners のレビュー、新規 commit 時の古い承認の無効化、未解決 conversation の解消、必須 CI、管理者を含む bypass・force-push・削除の禁止）。
- `project/prj-0001/develop` に同じ考え方の保護が設定され、直接の push が誰からも禁止されている。bypass actor を置いていない。
- 保護の対象に `project/prj-0001/sync/*` が含まれず、記帳の push が設定後も通ることを確かめている。
- `branch-workflow-guide` の `CODEOWNERS と branch protection を設定する` にある確認項目を実施し、結果を本個票へ記録している。
- exec の成果を、ガイドの手順どおり Pull Request で統合できることを、実際の exec の実行で確かめている。

## 3. 作業内容

| No  | 作業                                                                          | 担当 | 状態 | メモ                         |
| --- | ----------------------------------------------------------------------------- | ---- | ---- | ---------------------------- |
| 1   | `main` と `project/prj-0001/develop` の保護に、PR・承認・必須 CI の規則を足す | OPS  | open | リポジトリ管理者の権限が要る |
| 2   | sync ブランチへの記帳の push が通ることを確かめる                             | OPS  | open | 保護の対象に sync を含めない |
| 3   | ガイドの確認項目を実施し、exec の成果を PR で統合できることを確かめる         | OPS  | open | 結果を対応結果へ記録する     |

## 4. 対応結果

2026-12-09: 分割の後の 3 つのリポジトリに、最小限の ruleset を利用者が設定した。この項目の完了条件（統合専用 actor・PR と承認の必須）はまだ満たしていないため open のまま残す。

| リポジトリ        | ruleset                         | 対象                    | 規則                           | 状態   |
| ----------------- | ------------------------------- | ----------------------- | ------------------------------ | ------ |
| specdojo-cli      | `block-deletion-and-force-push` | `main`・`develop`       | `deletion`・`non_fast_forward` | active |
| specdojo-vscode   | `block-deletion-and-force-push` | `main`・`develop`       | `deletion`・`non_fast_forward` | active |
| specdojo-specdojo | `block-deletion-and-force-push` | `project/prj-*/develop` | `deletion`・`non_fast_forward` | active |

- bypass actor は付けていない。PR の必須は付けないため、runner の統合と `guarded-push` の早送りの push は止まらない。
- specdojo-specdojo では `project/prj-0001/develop` に規則が効き、`project/prj-0001/sync/register` には効かないことを `gh api .../rules/branches/...` で確かめた（パターンの `*` は `/` をまたがない）。prj-0002 の統合ブランチも同じ ruleset の対象に入る。
- 完全な形（統合専用 actor・`main` の PR と承認の必須など）は、別の ruleset（例: `require-pr-review`）として、複数人の開発が具体化した時点で足す。

## 5. 関連ドキュメント

- [[prj-0001:pjr-ewwx-feature-branch-policy]]
- [[specdojo:git-branching-standard]]
- [[specdojo:branch-workflow-guide]]
- `.github/CODEOWNERS`
