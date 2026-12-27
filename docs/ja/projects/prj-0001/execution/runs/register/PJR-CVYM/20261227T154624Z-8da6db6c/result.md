---
specdojo:
  id: prj-0001:xer-pjr-cvym-20261227t154624z-8da6db6c
  type: exec-result
  task_id: PJR-CVYM
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-CVYM/20261227T154624Z-8da6db6c/plan.md
  started_at: "2026-12-27T15:53:09.793Z"
  completed_at: "2026-12-27T16:11:24.269Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- `init` と `config init --project` が標準の 8 ロールの `pm-roles.yaml` を作り、設定に `roles_path` を書き、最初の人に 8 ロールをすべて割り当てるようにした。既存の project の設定と名簿、既存の `pm-roles.yaml` は書き換えない。quick start・人と組織の定義標準・ロール定義 作成ルール・コマンドリファレンスを日英でそろえて直し、`bps-init-required` も合わせた。関連テストは 28 ファイル・471 件が合格。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/quick-start-guide.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-setup.md`: 変更
- `cli:docs/en/specdojo/rulebooks/pm-roles-rulebook.md`: 変更
- `cli:docs/en/specdojo/standards/people-and-organization-definition-standard.md`: 変更
- `cli:docs/ja/product/010-business-specs/030-business-model/bps-init-required.md`: 変更
- `cli:docs/ja/specdojo/guides/quick-start-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-setup.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/pm-roles-rulebook.md`: 変更
- `cli:docs/ja/specdojo/standards/people-and-organization-definition-standard.md`: 変更
- `cli:src/init/init.ts`: 変更
- `cli:src/init/messages/en.ts`: 変更
- `cli:src/init/messages/ja.ts`: 変更
- `cli:tests/fixtures/init-locale/ja-pm-members.snap`: 変更
- `cli:tests/src/init/init-locale.test.ts`: 変更
- `cli:src/shared/standard-roles.ts`: 追加
- `cli:tests/fixtures/init-locale/ja-pm-roles.snap`: 追加
- `cli:tests/src/init/init-roles.integration.test.ts`: 追加

## 3. 申し送り

- 組織定義がまだ無い導入の直後は、`pm-roles.yaml` の標準の 8 ロールを採用集合として扱い、組織定義を作るときにその採否へ合わせると決めた。導入の直後に採否を聞くと質問が増え、判断の材料もまだ無いため。`based_on` は参照先が無いため書かない。
- 日本語版が `ready` の `pm-roles-rulebook` の「`roles` の採用範囲」に、上の扱いを 1 文足した。`status` は変えていない。内容の確認をお願いしたい。
- 新しい project の置き場に `pm-roles.yaml` がすでにあるときは、最初の人にはそのファイルにあるロールだけを割り当てる。名簿の `roles` は `pm-roles.yaml` にあるコードに限る決まりのため。
- 名簿の `title` を、`pm-members-rulebook` が定める「メンバー定義: プロジェクト名」の形に変えた。
- 引数なしの `config init` は、名簿を作らない従来の設定の雛形のままで、`roles_path` も書かない。
- skill の変更の案（未変更）: `specdojo-joining` の「名簿への登録」に次を足す。「新しい人には、その人が担うロールだけを割り当てる。同じロールを最初の人（`init` で全ロールを兼務している人）から外すか、2 人で持つかを 1 問で聞き、外すときは同じ変更に含める。」
- CHANGELOG の文案は個票の「CHANGELOG に書く事項」に書いた（区分: 変更）。`CHANGELOG.md` は変えていない。
- 作業用の `tmp/cvym.py` が project の worktree に残っている。削除に承認が要るため消せなかった。commit の対象外。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に validate:history-links script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-CVYM` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                             | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | --------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-CVYM` | `cli`      | `feature/next-0230` | `feature/config-init-empty-human-roles` | merged    | not applicable | `923eca05b75cc9f460e332e56ca76a6108f827f2` | 2026-12-27T16:12:37.099Z |
| `prj-0001:PJR-CVYM` | `vscode`   | `develop`           | `feature/config-init-empty-human-roles` | unchanged | not applicable | not applicable (no changes)                | 2026-12-27T16:12:37.099Z |

<!-- markdownlint-enable MD013 -->
