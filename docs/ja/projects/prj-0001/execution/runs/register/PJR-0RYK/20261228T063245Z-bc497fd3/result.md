---
specdojo:
  id: prj-0001:xer-pjr-0ryk-20261228t063245z-bc497fd3
  type: exec-result
  task_id: PJR-0RYK
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-0RYK/20261228T063245Z-bc497fd3/plan.md
  started_at: "2026-12-28T06:33:09.571Z"
  completed_at: "2026-12-28T07:45:16.989Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- `pm-roles.yaml` に書いた独自の Role code を、名簿の `roles`・カタログの `done_criteria.roles`・schedule の owner・`--owner` で使えるようにし、schema 6 本・検査・テスト・日英の文書を合わせた。使い捨てのリポジトリでの確認は sandbox で実行できず、個票の作業内容 6 を open のまま理由と手順つきで残した。追加したテストと型検査は executor では流しておらず、親の検証で確かめる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/review-guide.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-deliverables.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-exec.md`: 変更
- `cli:docs/en/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:docs/en/specdojo/rulebooks/dct-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/pm-roles-rulebook.md`: 変更
- `cli:docs/en/specdojo/standards/people-and-organization-definition-standard.md`: 変更
- `cli:docs/ja/specdojo/guides/review-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-deliverables.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-exec.md`: 変更
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/dct-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/pm-roles-rulebook.md`: 変更
- `cli:docs/ja/specdojo/standards/people-and-organization-definition-standard.md`: 変更
- `cli:docs/specdojo/schemas/v1/agent-members.schema.yaml`: 変更
- `cli:docs/specdojo/schemas/v1/dct.schema.yaml`: 変更
- `cli:docs/specdojo/schemas/v1/pm-members.schema.yaml`: 変更
- `cli:docs/specdojo/schemas/v1/pm-review-viewpoints.schema.yaml`: 変更
- `cli:docs/specdojo/schemas/v1/pm-roles.schema.yaml`: 変更
- `cli:docs/specdojo/schemas/v1/sch-common.schema.yaml`: 変更
- `cli:src/catalog/build.ts`: 変更
- `cli:src/catalog/catalog.ts`: 変更
- `cli:src/exec/commands.ts`: 変更
- `cli:src/exec/core.ts`: 変更
- `cli:src/schedule/strategy-generate.ts`: 変更
- `cli:src/shared/standard-roles.ts`: 変更
- `cli:tests/src/init/init-roles.integration.test.ts`: 変更
- `cli:src/shared/project-roles.ts`: 追加
- `cli:tests/src/shared/project-roles.test.ts`: 追加

## 3. 申し送り

- 使い捨てのリポジトリでの確認（完了条件の 1 つ）は未実施。executor の sandbox では `/tmp` と worktree の `tmp/` に書き込めず、開発版の CLI を別の作業ディレクトリで動かせない。手順は個票の対応結果「確かめた結果」に 6 段で書いた（init → `pm-roles.yaml` と名簿に SEC を足す → `register add --owner SEC` → `catalog validate` → `schedule strategy generate --default-owner SEC` と `build --only schedule` → `exec scheduler --owner sec --dry-run`、および SCE・Sec で止まること）。
- 決めた code の形: 英大文字で始まる、英大文字と数字の 2〜8 文字（`^[A-Z][A-Z0-9]{1,7}$`）。定義は大文字だけ、`--owner` と `SPECDOJO_OWNER` は大文字にそろえて照合、標準の code は標準ロールを指し、同じ code の重複は止める。使える code は標準の 8 つと `pm-roles.yaml` の code の和集合。
- 互換性に触れる変更: `pm-review-viewpoints.schema.yaml` の `RoleCode` を同じ形に狭めた。`_`・`-` を含む code や 9 文字以上の code を観点のプロジェクト差分に書いていた場合は schema の検査でエラーになる。戻す場合は `RoleCode` の pattern だけを `^[A-Z][A-Z0-9_-]*$` に戻す。
- 照合を足していない場所: 登録簿の `owner`（人の名前も書けるため。書き間違えた code は今までどおり通る）と、名簿の `roles` の 2 件目以降（claim の時に先頭だけ照合。今までどおり）。足すかは別の項目で決める。
- `status` が `ready` の日本語の rulebook（`specdojo:pm-roles-rulebook` など）の本文を直した。`status` は変えていない。確定のやり直しと採点が要るかはオーケストレーターが決める。
- CHANGELOG に書く事項（0.23.0）は個票の対応結果「CHANGELOG に書く事項」に 5 項目で書いた: 独自の Role code の追加、code の形と止まる場所、`catalog validate` が `done_criteria.roles` を照合、名簿と schedule の code の長さを 8 文字まで・数字も可、レビュー観点の `role` の形をそろえた（互換性）。
- `cli:tests/src/init/init-roles.integration.test.ts` は schema の `enum` を読んでいたため、`examples` を読むよう直した。標準の 8 つは `pm-roles.schema.yaml` の `examples` に残してある。
- 洗い出しの結果、`vscode` にはロールの制限が無く、変更していない。
- 適用外の検証: `npm run validate:history-links`（project の `package.json` に `validate:history-links` script が無い）
- 人の確認が必要: `使い捨てのリポジトリで、独自のロールを足して起票し、schedule を作るまでを開発版の CLI で確かめる`（sandbox では `/tmp` と worktree の `tmp/` に書き込めず、開発版の CLI を別の作業ディレクトリで動かせない。個票の対応結果に書いた 6 段の手順を、host 側で流して結果を個票に書く）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-0RYK` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch            | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ---------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-0RYK` | `cli`      | `feature/next-0230` | `feature/custom-roles` | merged    | not applicable | `8b155dbf4d9ff1b23a82e564d224337414ead909` | 2026-12-28T07:45:41.929Z |
| `prj-0001:PJR-0RYK` | `vscode`   | `develop`           | `feature/custom-roles` | unchanged | not applicable | not applicable (no changes)                | 2026-12-28T07:45:41.929Z |

<!-- markdownlint-enable MD013 -->
