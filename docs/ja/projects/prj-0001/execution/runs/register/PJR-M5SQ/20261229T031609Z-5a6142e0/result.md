---
specdojo:
  id: prj-0001:xer-pjr-m5sq-20261229t031609z-5a6142e0
  type: exec-result
  task_id: PJR-M5SQ
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-M5SQ/20261229T031609Z-5a6142e0/plan.md
  started_at: "2026-12-29T03:33:31.084Z"
  completed_at: "2026-12-29T03:42:55.966Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- 影響調査の 3 型（imp-business・imp-data・imp-interface）の日英 template を追加し、rulebook の template 宣言と成果物リファレンスを合わせた。deliverable scaffold は executor の実行中は拒否されるため流せておらず、個票の完了条件に従いその旨と確認手順を対応結果に記録した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/deliverables-reference.md`: 変更
- `cli:docs/en/specdojo/rulebooks/imp-business-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/imp-data-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/imp-interface-rulebook.md`: 変更
- `cli:docs/ja/specdojo/references/deliverables-reference.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/imp-business-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/imp-data-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/imp-interface-rulebook.md`: 変更
- `cli:docs/en/specdojo/templates/imp-business-template.md`: 追加
- `cli:docs/en/specdojo/templates/imp-data-template.md`: 追加
- `cli:docs/en/specdojo/templates/imp-interface-template.md`: 追加
- `cli:docs/ja/specdojo/templates/imp-business-template.md`: 追加
- `cli:docs/ja/specdojo/templates/imp-data-template.md`: 追加
- `cli:docs/ja/specdojo/templates/imp-interface-template.md`: 追加

## 3. 申し送り

- `deliverable scaffold` の確認が未実施（`SPECDOJO_AGENT_ROLE` が設定された実行中は拒否される）。使い捨てのリポジトリのカタログに `imp-business`・`imp-data`・`imp-interface` の行を置き、この変更を含む `cli` で `specdojo deliverable scaffold` を流す。合格の条件は、生成された 3 文書に各 template の 6 章があり、Frontmatter の `id` と `based_on` が置き換わっていること。
- プロジェクト側の `tmp/m5sq/` に確認用のカタログ 1 件が残っている（権限の設定で削除できなかった。commit の対象外）。
- CHANGELOG に書く事項: 影響調査（業務・データ・I/F）の template を日本語版と英語版で追加し、各 rulebook に `template` を宣言した。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-M5SQ` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | -------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-M5SQ` | `cli`      | `feature/next-0230` | `feature/templates-impact` | merged    | not applicable | `9ee8d542bc35f782a5478d8803485681ea751bef` | 2026-12-29T03:58:03.999Z |
| `prj-0001:PJR-M5SQ` | `vscode`   | `develop`           | `feature/templates-impact` | unchanged | not applicable | not applicable (no changes)                | 2026-12-29T03:58:03.999Z |

<!-- markdownlint-enable MD013 -->
