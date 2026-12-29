---
specdojo:
  id: prj-0001:xer-pjr-2900-20261229t051331z-5f44c98d
  type: exec-result
  task_id: PJR-2900
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-2900/20261229T051331Z-5f44c98d/plan.md
  started_at: "2026-12-29T05:15:29.800Z"
  completed_at: "2026-12-29T05:38:45.642Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- 標準 3 件（git-branching・job-definition・people-and-organization-definition）を CLI の実装・schema・確定済みの rulebook・実際の job と名簿に照らし、食い違い 7 件を日英で直した。3 件とも「確定してよい」と判断し、根拠・文書が守っていない決まり 2 件・CHANGELOG に書く事項を個票の対応結果に書いた。英語版の翻訳元ハッシュを合わせた。`status` は変えていない。検査とテストは親の検証に任せ、Prettier の整形だけ行った。

## 2. 変更ファイル

- `cli:CONTRIBUTING.md`: 変更
- `cli:docs/en/specdojo/standards/git-branching-standard.md`: 変更
- `cli:docs/en/specdojo/standards/job-definition-standard.md`: 変更
- `cli:docs/en/specdojo/standards/people-and-organization-definition-standard.md`: 変更
- `cli:docs/ja/specdojo/standards/git-branching-standard.md`: 変更
- `cli:docs/ja/specdojo/standards/job-definition-standard.md`: 変更
- `cli:docs/ja/specdojo/standards/people-and-organization-definition-standard.md`: 変更
- `cli:docs/specdojo/schemas/v1/job.schema.yaml`: 変更

## 3. 申し送り

- 判断: `git-branching-standard`・`job-definition-standard`・`people-and-organization-definition-standard` は 3 件とも「確定してよい」。`status` を `ready` に上げるかは indie が決める。根拠は個票の対応結果「判断」にある。
- CHANGELOG に書く事項（区分: 変更（文書））: Git ブランチ運用標準に、プロダクトリポジトリの exec の統合先が決まる順（`--integration-branch`、`repos[].integration_branch`、現在ブランチ）を足しました。Job 定義標準の、`task.command` の入口を 1 つに限る決まりを「command mode の規約」へ移しました。人と組織の定義標準に、Schedule の戦略の `owner` には `pm-roles.yaml` に書いたロールだけを使えることを足し、`pm-organization.md` に書く項目の表を外して組織定義の rulebook を参照するようにしました。利用者の文書の直しは要りません。
- 実際の文書が守っていない決まり D-1: prj-0001 の job 3 件・6 か所（`job-grade-kata.yaml`・`job-grade-deliverable.yaml`・`job-night-approved-register.yaml` の `task.review.agent`）が別名 `claude-expert-review-executor`・`claude-reporter` を書いており、「登録済みの member と完全一致」に合わない。動作はする。案: 文書を `opus-review-executor`・`sonnet-reporter` に直す。この項目では直していない。
- 実際の文書が守っていない決まり D-2: `job-grade-kata.yaml` と `job-grade-deliverable.yaml` の `task.command` と `task.precondition` が 70 行ほどの shell を持ち、入口を 1 つに限る決まりに合わない。案: 選択条件の和集合と上限を `grade list`・`grade run` のオプションで受けられるようにして job からはその入口だけを呼ぶ。CLI の変更が要るため別の項目にする。
- 直さずに挙げる案: 確定済みの `pm-members-rulebook` の「上位の人と組織の定義標準では任意の `roles`」という 1 文は、標準が「人間は 1 件以上」と定める今は合わない。決まりの中身は同じで利用者の文書への影響は無い。案: 「上位標準と同じく」に改める。
- 直さずに挙げる案（agent 向けの指示のファイルの変更）: specdojo-cli の `AGENTS.md` は送る範囲の表示を `guarded-push` の `--dry-run` と書いているが、標準とオーケストレーター運用ガイドは `push-range` である。案: `push-range` に改める。
- `_ASSUMPTION_:` 完了条件の「規約の文書（`.github/instructions/`）」は、specdojo-cli の `.github/instructions/` の 6 件と `AGENTS.md`・`CONTRIBUTING.md` を指すと読んだ。`.github/instructions/` の 6 件に、3 つの標準と重なる決まりは無かった。
- 確かめられなかったこと: 英語版が翻訳の構造の検査を通ることと、変えた文書の lint は親の検証に任せた。`main` のサーバー側の保護など GitHub の設定に当たる決まりは、設定を見られないため確かめていない。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-2900` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                           | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-2900` | `cli`      | `feature/next-0230` | `feature/standards-review-operations` | merged    | not applicable | `24412cea419c99caebfb0f55530d8fc9c40f45fb` | 2026-12-29T05:39:15.868Z |
| `prj-0001:PJR-2900` | `vscode`   | `develop`           | `feature/standards-review-operations` | unchanged | not applicable | not applicable (no changes)                | 2026-12-29T05:39:15.868Z |

<!-- markdownlint-enable MD013 -->
