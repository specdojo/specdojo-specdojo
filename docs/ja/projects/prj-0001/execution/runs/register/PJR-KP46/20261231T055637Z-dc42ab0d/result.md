---
specdojo:
  id: prj-0001:xer-pjr-kp46-20261231t055637z-dc42ab0d
  type: exec-result
  task_id: PJR-KP46
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-KP46/20261231T055637Z-dc42ab0d/plan.md
  started_at: "2026-12-31T05:56:47.208Z"
  completed_at: "2026-12-31T06:14:27.915Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- `orchestrator brief` の段階 2 で、最初の起票より先にリモートと `sync` の準備を案内するようにし、日英のガイド・リファレンス・標準で `sync` を標準の位置づけに改めた。単体・結合テストを足した（実行は親の検証）。onboarding の skill は正本が保護された設定のため未反映で、置き換え用の全文を個票に書いた。skill に関する完了条件は、反映するまで満たさない。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/branch-workflow-guide.md`: 変更
- `cli:docs/en/specdojo/guides/quick-start-guide.md`: 変更
- `cli:docs/en/specdojo/guides/register-operation-guide.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:docs/en/specdojo/references/skill-reference.md`: 変更
- `cli:docs/en/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:docs/en/specdojo/standards/git-branching-standard.md`: 変更
- `cli:docs/ja/specdojo/guides/branch-workflow-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/quick-start-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/register-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:docs/ja/specdojo/references/skill-reference.md`: 変更
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:docs/ja/specdojo/standards/git-branching-standard.md`: 変更
- `cli:src/orchestrator/brief.ts`: 変更
- `cli:tests/src/init/init-first-run.integration.test.ts`: 変更
- `cli:tests/src/orchestrator/brief.integration.test.ts`: 変更
- `cli:tests/src/orchestrator/brief.test.ts`: 変更

## 3. 申し送り

- skill の反映が必要: 個票は `cli:templates/agent-skills/specdojo-onboarding/SKILL.md` を正本としているが、`cli:tools/validate-orchestrator-sync.mjs` では保護された `cli:.agents/skills/specdojo-onboarding/SKILL.md` が正本で、`templates/` は commit の hook（`orchestrator-sync`）が作り直す写しである。写しだけを直すと消えるため、どちらも変えていない。利用者の承認を得て、個票の対応結果「skill の文案（保護された設定）」の 3 か所（`description`、段階 2 の章、必要になった設定の箇条書き）を正本に反映し、`cli` で `npm run orchestrator:sync` を流す。反映するまで、skill に関する完了条件は満たさない。
- 写しとの一致を見る検査は `cli` の `npm run lint:orchestrator-sync`。今回は正本も写しも変えていないため、一致は変わらない。
- 通しの確かめが残っている: skill の反映と統合の後に、オーケストレーターが、空のリモートから最初の起票までと、手元だけの場合の 2 通りを、手元の bare リポジトリで流す。`sync` が有効な場合は、起票の後に `register branch-merge` を流すまで `brief` が段階 2 のままで、起票の案内が再び出る。skill の文案にはこの取り込みの手順を入れた。
- 判断: `project_register_path` が無いときと登録簿が未作成のときは、`sync` の案内より先に、今までどおりその設定と `register scaffold` を案内する。`sync` のキーがあっても `enabled` が書かれていなければ「まだ決めていない」と扱う。
- `--protect-main` の hook を入れたリポジトリでは、利用者の最初の `main` の push も拒まれる。skill の文案では、最初の 1 回だけ利用者が `LEFTHOOK=0` を付けて送る案内にした。この案内でよいか、反映のときに確かめてほしい。
- `CHANGELOG.md` は変えず、文案を個票の「CHANGELOG に書く事項」に書いた。skill の行は、文案を反映した版で書く。
- 適用外の検証: `npm run validate:history-links`（個票を変えたが、プロジェクトリポジトリの `package.json` に `validate:history-links` の script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-KP46` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                | exec branch                          | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------------------- | ------------------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-KP46` | `cli`      | `feature/onboarding-sync-default` | `feature/onboarding-sync-by-default` | merged    | not applicable | `f62e7b7ef5420df6f4c97b1b4c2c312ae091be77` | 2026-12-31T06:15:03.367Z |
| `prj-0001:PJR-KP46` | `vscode`   | `develop`                         | `feature/onboarding-sync-by-default` | unchanged | not applicable | not applicable (no changes)                | 2026-12-31T06:15:03.367Z |

<!-- markdownlint-enable MD013 -->
