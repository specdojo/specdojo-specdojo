---
specdojo:
  id: prj-0001:pjr-yfva-align-plan-result-schema
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2027-01-02T04:15:22Z"
  completed_at: "2027-01-02T04:40:39Z"
  conclusion: 実行計画・結果の schema と型、親の検証の ID の一覧を、実装に合わせた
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

| No  | 作業                       | 担当 | 状態 | メモ                                                            |
| --- | -------------------------- | ---- | ---- | --------------------------------------------------------------- |
| 1   | schema と型を直す          | DEV  | done | schema 3 件と型を直し、テストを 2 件足した                      |
| 2   | 既存の記録と文書に合わせる | DEV  | done | 既存の記録の値を確かめ、辞書 2 件の印と説明を消した。記録は不変 |

## 5. 対応結果

### 5.1. 実施内容

変えたのは specdojo-cli である。

- 配置の説明: `exec-plan-frontmatter.schema.yaml` と `exec-result-frontmatter.schema.yaml` を、`runs/<origin>/<item>/<run>/` の `plan.md`・`result.md` に直した。
- `block_reason`: result の schema に、空でない文字列の任意の項目として足した。書き込んだ値が通り、空・数値・配列が通らないことをテストにした（`tests/src/exec/results.test.ts`）。
- `paths`: 型 `ExecPlanMeta` に足した。書き出しは今までどおり `src/job/job.ts` が行い、動きは変わらない。
- 親の検証の ID: `specdojo-config.schema.yaml` の列挙に `lint-fm-changed`・`lint-md-changed`・`test-docs` を足した。設定の schema・共有の一覧の schema・実装の登録表の 3 つがそろうことをテストにした（`tests/docs/specdojo/schemas/specdojo-config-schema.test.ts`）。比べるために、実装の ID の一覧を `PARENT_VALIDATION_IDS` として公開した。
- 辞書: [[bdd-exec-plan-result]] の未決の印 4 か所と、[[bdd-project-config]] の食い違いの説明を消した。`status` は変えていない。
- `CHANGELOG.md` の未公開の節（不具合修正）に書いた。

### 5.2. 既存の記録の確かめ

- plan の schema は説明だけの変更で、検査の結果は変わらない。
- result の schema で増えた制約は `block_reason` だけである。prj-0001 の実行記録でこの項目を持つ 46 件を `grep` で調べ、すべて引用符で囲んだ空でない文字列だった。よって既存の記録は引き続き通る。
- 新しい schema で全件を流す検査は、executor の権限で実行できず、行っていない。プロジェクト側の `npm run lint:fm` は導入済みの公開版の schema を使うため、この変更の確かめにはならない。

### 5.3. 残課題

- 全テスト・typecheck は親の検証で確かめる。

### 確かめ（specdojo-orchestrator、2027-01-02）

- 差分を読んだ。schema の説明・項目、型、ID の一覧だけの変更で、実行の動きは変わらない。
- 実装側で流せなかった既存の記録の検査を、新しい schema で全件流した。plan 1,234 件・result 1,297 件（`block_reason` を持つ 46 件を含む）で、違反は 0 件だった。
- 全テストは親の検証で通っている。develop への取り込みは、ほかの直しとまとめて行う。

## 6. 関連ドキュメント

- 決定: [[prj-0001:pjr-69mn-data-model-and-follow-up-decisions|PJR-69MN]]
- 食い違いの出どころ: [[prj-0001:pjr-qk63-fable-review-data-model-2|PJR-QK63]]、[[prj-0001:pjr-f32e-fix-data-model-2|PJR-F32E]]
