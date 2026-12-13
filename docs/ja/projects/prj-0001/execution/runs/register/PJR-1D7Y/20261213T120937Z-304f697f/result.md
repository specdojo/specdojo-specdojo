---
specdojo:
  id: prj-0001:xer-pjr-1d7y-20261213t120937z-304f697f
  type: exec-result
  task_id: PJR-1D7Y
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-1D7Y/20261213T120937Z-304f697f/plan.md
  started_at: "2026-12-13T12:11:38.684Z"
  completed_at: "2026-12-13T14:19:35.640Z"
  agent: opus-executor
  block_reason: "executor validation failed or not run: npx specdojo catalog validate --project prj-0001"
---

# Edit Result

## 1. 実施内容

- 再開の指示に従い、`strategy` から rulebook を作成する段（040）を削除し、新しい 4 種類の型（`cbt-contracts`, `cbt-consistency`, `cbt-smoke`, `cbt-test-code`）は `sample` → `recipe` → `template` → `grade` / `review` の順で構成されるよう変更しました。
- `cbt-policy` は `recipe` と `template` の段のみとし、`schedule build` を実行して 18 タスクからなる新しい track `kata-contract-testing` を生成しました。
- 以前の試行で残っていた `retired_task_ids`（task ID `040`）を手動で取り除き、`schedule build` を再実行して内容が一致することを確認しました。
- `catalog validate` を実行した結果、cbt 関連の rulebook エラーは解消されましたが、以前から存在していた `pm-quality-management-plan` に関するエラーが 1 件残っています。

## 2. 変更ファイル

- `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-kata.yaml`: 成果物カタログの更新。
- `docs/ja/projects/prj-0001/schedule/sch-strategy-kata-contract-testing.yaml`: `strategy` の定義を更新。rulebook 作成の段を削除し、新しい型の構成を `sample` から始まる形に変更しました。
- `docs/ja/projects/prj-0001/schedule/sch-track-kata-contract-testing.yaml`: 新しい `track` の構成を定義。

## 3. 申し送り

- `cbt-policy` と新しい 4 種類（`cbt-contracts`, `cbt-consistency`, `cbt-smoke`, `cbt-test-code`）の rulebook は、いずれも frontmatter の `recipe`・`template` を `undecided` と宣言しています。このままでは 055・060 の plan が `unresolved` で止まり、`cbt-policy-sample` の 055 を待つ新しい 4 種類の 050 も進まないため、track を流す前に cli で `&lt;型の ID&gt;-recipe`・`&lt;型の ID&gt;-template` を宣言する必要があります。
- track のタスクは、cbt の rulebook がある cli の統合先（`feature/kata` または `develop`）で実行してください。
- 完了条件の「rulebook を作る」段は、再開の指示に基づき、rulebook は `todo`（`C10Q`, `VKKV`, `JND2`, `6M34`）ですでに作成済みであるとして、`strategy` の構成を置き換えました。track は 18 タスク（新しい型 4×4, `cbt-policy` 2）で構成されます。
- `npx specdojo catalog validate` に残る error は、以前からある `dct-project-management.yaml` の `pm-quality-management-plan` の 1 件のみです（本タスクでは変更していません）。
- `npm run validate:schema` はプロジェクトの `package.json` に存在しないため、sandbox からの検証は行っていません。`strategy` と `track` の schema 検証は、親の検証（cli の `validate:schema`）またはオーケストレーターで行ってください。
- `schedule build` は `sch-milestones.yaml` の先頭の modeline を書き換えますが、本タスクに関連しないため、変更後に元に戻しています。
- `cbt-policy` と新しい 4 種類（`cbt-contracts`・`cbt-consistency`・`cbt-smoke`・`cbt-test-code`）の rulebook は、いずれも frontmatter の recipe・template を `undecided` と宣言している。このままでは 055・060 の plan が `unresolved` で止まり、`cbt-policy-sample` の 055 を待つ新しい 4 種類の 050 も進まない。track を流す前に、cli で `&lt;型の ID&gt;-recipe`・`&lt;型の ID&gt;-template` を宣言する（この項目では cli を変えていない）。
- track のタスクは、cbt の rulebook がある cli の統合先（feature/kata または develop）で流す。
- 完了条件の「rulebook を作る」段は、再開の指示（rulebook は todo の C10Q・VKKV・JND2・6M34 で作成済み）で置き換わった。track は 18 タスク（新しい型 4×4、cbt-policy 2）。前の試行の下書きの 040 の task ID は commit されていないため、`retired_task_ids` から取り除いた。
- `npx specdojo catalog validate` に残る error は、以前からある `dct-project-management.yaml` の `pm-quality-management-plan` の 1 件だけ（この項目では触っていない）。
- `npm run validate:schema` はプロジェクトになく、sandbox から schema 検証を流せなかった。strategy と track の schema は親の検証（cli の `validate:schema`）かオーケストレーターが確かめる。
- `schedule build` は `sch-milestones.yaml` 先頭の modeline を書き換える。この項目と関係がないため元に戻し、差分はない。
- CHANGELOG に書く事項: なし（個票の対応結果に記載）。
- 対象 `docs/ja/projects/prj-0001/schedule/sch-milestones.yaml` は未変更: schedule build が書き換えた先頭の modeline はこの項目と関係がないため元に戻した。この track のマイルストーンは追加されないため、ほかに変更はない
- 適用外の検証: `npm run validate:schema`（プロジェクトの package.json にこのスクリプトがない。cli の validate:schema は親の検証が流す）

## 4. 進め方

再開の指示に基づき、`strategy` から rulebook 作成の工程を削除し、新しい型が `sample` から始まる構成に変更しました。その後、`schedule build` を実行して新しい track を生成しました。また、以前の試行で残っていた不要な task ID を `retired_task_ids` から削除する調整を行いました。
