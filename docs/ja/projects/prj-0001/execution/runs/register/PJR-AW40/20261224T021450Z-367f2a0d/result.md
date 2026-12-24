---
specdojo:
  id: prj-0001:xer-pjr-aw40-20261224t021450z-367f2a0d
  type: exec-result
  task_id: PJR-AW40
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-AW40/20261224T021450Z-367f2a0d/plan.md
  started_at: "2026-12-24T02:15:04.038Z"
  completed_at: "2026-12-24T03:11:25.462Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 親の検証 cli:validate-schema の失敗を直した。cli:docs/en/translated-from.yaml の specdojo-schema の注釈を reason=translation-versions-list にして先頭の行へ移し、個票の対応結果に記録した。npm run validate:schema は親の検証に任せ、executor では流していない。前回までの変更はそのまま残した。

## 2. 変更ファイル

- `cli:./`: 3 件（変更 3 件）
- `cli:docs/en/`: 1 件（追加 1 件）
- `cli:docs/en/specdojo/defaults/`: 1 件（変更 1 件）
- `cli:docs/en/specdojo/guides/`: 5 件（変更 5 件）
- `cli:docs/en/specdojo/recipes/`: 1 件（変更 1 件）
- `cli:docs/en/specdojo/references/`: 6 件（変更 6 件）
- `cli:docs/en/specdojo/rulebooks/`: 8 件（変更 8 件）
- `cli:docs/en/specdojo/samples/`: 5 件（変更 5 件）
- `cli:docs/en/specdojo/standards/`: 2 件（変更 2 件）
- `cli:docs/en/specdojo/templates/`: 3 件（変更 3 件）
- `cli:docs/ja/specdojo/guides/`: 3 件（変更 3 件）
- `cli:docs/ja/specdojo/references/`: 4 件（変更 4 件）
- `cli:docs/ja/specdojo/rulebooks/`: 1 件（変更 1 件）
- `cli:docs/ja/specdojo/standards/`: 1 件（変更 1 件）
- `cli:docs/specdojo/schemas/v1/`: 1 件（変更 1 件）
- `cli:packages/docs-lint/src/`: 2 件（変更 2 件）
- `cli:src/catalog/`: 4 件（変更 4 件）
- `cli:src/catalog/messages/`: 2 件（変更 2 件）
- `cli:src/docs/`: 1 件（変更 1 件）
- `cli:src/exec/run/`: 1 件（変更 1 件）
- `cli:src/grade/`: 3 件（変更 3 件）
- `cli:src/grade/messages/`: 2 件（変更 2 件）
- `cli:src/init/`: 1 件（変更 1 件）
- `cli:src/init/messages/`: 2 件（変更 2 件）
- `cli:src/kata/`: 1 件（変更 1 件）
- `cli:src/orchestrator/`: 4 件（変更 4 件）
- `cli:src/orchestrator/messages/`: 2 件（変更 2 件）
- `cli:src/review/`: 1 件（変更 1 件）
- `cli:src/schedule/`: 2 件（変更 2 件）
- `cli:src/schedule/messages/`: 3 件（変更 3 件）
- `cli:src/shared/`: 4 件（変更 4 件）
- `cli:src/shared/messages/`: 1 件（変更 1 件）
- `cli:tests/docs/specdojo/`: 1 件（追加 1 件）
- `cli:tests/docs/specdojo/schemas/`: 1 件（追加 1 件）
- `cli:tests/fixtures/schedule-locale/`: 2 件（変更 2 件）
- `cli:tests/packages/docs-lint/`: 1 件（変更 1 件）
- `cli:tests/src/catalog/`: 3 件（変更 3 件）
- `cli:tests/src/docs/`: 1 件（変更 1 件）
- `cli:tests/src/exec/`: 2 件（変更 2 件）
- `cli:tests/src/grade/`: 1 件（変更 1 件）
- `cli:tests/src/init/`: 2 件（変更 2 件）
- `cli:tests/src/kata/`: 1 件（変更 1 件）
- `cli:tests/src/orchestrator/`: 3 件（変更 3 件）
- `cli:tests/src/review/`: 1 件（変更 1 件）
- `cli:tests/src/schedule/`: 1 件（変更 1 件）
- `cli:tests/src/shared/`: 1 件（変更 1 件）
- `cli:tools/`: 1 件（変更 1 件）

## 3. 申し送り

- npm run validate:schema は親の検証だけが流す決まりのため、executor では流していない。注釈が検査の正規表現の書式に合うことはコードを読んで確かめた。通ることは再開後の親の検証で確かめる。前回は validate:schema:yaml で止まったため、後に続く job-run・grade-pipeline・pipeline-state・rulebook-enums・glossary の検査は今回初めて流れる。
- 実物の agent で、新しいリポジトリの README の手順 1〜7 を英語の設定で流し、exec run の後の result.md と個票に日本語が無いことを確かめる。
- 実物の agent で、`output_locale` が en のリポジトリの grade run --target deliverable を流し、指摘が英語になることを確かめる。
- 前回の試行の一時ファイルが残っている: cli:tmp/walk/ と cli:dist/ は今回も残っていることを確かめた。/tmp/aw40-ws/ は許可された範囲の外で、今回は有無を確かめられていない。いずれも git の管理外なので、オーケストレーターが消す。
- 前回の試行の申し送り: スナップショットの更新で指定を誤り、全件テストを更新モードで一度流した。書き換わったのは cli:tests/fixtures/schedule-locale/ の en-files.snap と en-profiles.snap だけで、どちらも意図した更新である。
- cli:docs/en/translated-from.yaml の最初の版（92 件）は、PJR-FRAW と PJR-DY9K で照合した今の原文を訳した版とみなして記録した。訳文は読み直していない。
- 判断待ち: rulebook が求める npm run lint:fm と lint:md が、init したばかりの利用者のリポジトリに無い。日英で同じため、別の項目として起票するかを決める。
- 判断待ち: schedule strategy generate が unknown format "date" ignored を 6 行出す（言語によらない）。別の項目で扱うかを決める。
- CHANGELOG に書く事項は、個票の対応結果に書いた。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に validate:history-links の script が無い。）
- 人の確認が必要: `実物の agent での exec run と grade run`（executor では流していない。手順は個票と申し送りに書いた。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-AW40` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-AW40` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-AW40` | merged    | not applicable | `e393f2aa8ec8e195f750925fafef11265d73878d` | 2026-12-24T03:12:10.487Z |
| `prj-0001:PJR-AW40` | `vscode`   | `develop`              | `exec/prj-0001-PJR-AW40` | unchanged | not applicable | not applicable (no changes)                | 2026-12-24T03:12:10.487Z |

<!-- markdownlint-enable MD013 -->
