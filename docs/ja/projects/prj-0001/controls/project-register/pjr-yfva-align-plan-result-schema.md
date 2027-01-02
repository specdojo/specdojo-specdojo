---
specdojo:
  id: prj-0001:pjr-yfva-align-plan-result-schema
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2027-01-02T04:15:22Z"
  derived_from:
    - PJR-69MN
---

# PJR-YFVA 実行計画・結果の schema と型、親の検証の ID の一覧を実装に合わせる

## 1. 概要

schema の説明の配置、result の block_reason、plan の paths、project 側で使える親の検証の ID が、実装と食い違っている

## 2. 入力

- 決定: PJR-69MN の 3
- 食い違いの一覧: PJR-QK63 の F-14・F-17 と J-02、PJR-F32E の対応結果

## 3. 完了条件

- `exec-plan-frontmatter.schema.yaml` と `exec-result-frontmatter.schema.yaml` の説明の配置が、今の置き場に合っている。
- result の schema に `block_reason`、型 `ExecPlanMeta` に `paths` があり、既存の記録（prj-0001 の plan・result）が引き続き検査を通る。
- `specdojo-config.schema.yaml` の project 側の列挙に、実装が受け付ける `lint-fm-changed`・`lint-md-changed`・`test-docs` がある。共有の一覧とそろうことをテストで確かめている。
- `bdd-exec-plan-result` と `bdd-project-config` の、この食い違いの印と説明を消してある。`status` は変えていない。
- `CHANGELOG.md` の未公開の節に書いてある。全テストは親の検証で確かめる。

## 4. 作業内容

| No  | 作業                       | 担当 | 状態 | メモ |
| --- | -------------------------- | ---- | ---- | ---- |
| 1   | schema と型を直す          | DEV  | open | -    |
| 2   | 既存の記録と文書に合わせる | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
