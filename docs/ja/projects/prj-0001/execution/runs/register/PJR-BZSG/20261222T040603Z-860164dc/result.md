---
specdojo:
  id: prj-0001:xer-pjr-bzsg-20261222t040603z-860164dc
  type: exec-result
  task_id: PJR-BZSG
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-BZSG/20261222T040603Z-860164dc/plan.md
  started_at: "2026-12-22T04:06:13.761Z"
  completed_at: "2026-12-22T04:27:50.268Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 試しの訳 10 件を `cli:docs/en/specdojo/` に作成し、構造の検査は 10 件とも error 0 件。個票に 10 件の一覧、`sch-rulebook` と `sld-rulebook` を選んだ理由、用語集に無い語、迷った訳、CHANGELOG に書く事項を記載した。`translations.test.ts` に、今の原文から訳した英語版の構造の error で失敗する確認を加えた。規則の強さの突き合わせと `docs:build` の確認は executor の担当外で、未実施。

## 2. 変更ファイル

- `cli:tests/docs/specdojo/translations.test.ts`: 変更
- `cli:docs/en/specdojo/guides/exec-operation-guide.md`: 追加
- `cli:docs/en/specdojo/guides/register-operation-guide.md`: 追加
- `cli:docs/en/specdojo/guides/ryu-guide.md`: 追加
- `cli:docs/en/specdojo/recipes/cdfd-recipe.md`: 追加
- `cli:docs/en/specdojo/references/command-reference.md`: 追加
- `cli:docs/en/specdojo/rulebooks/cdfd-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/sch-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/sld-rulebook.md`: 追加
- `cli:docs/en/specdojo/samples/cdfd-sample.md`: 追加
- `cli:docs/en/specdojo/templates/cdfd-template.md`: 追加

## 3. 申し送り

- 規則の強さ（must・must not・should）を、訳した agent とは別の agent（reporter でよい）が 1 文ずつ原文と突き合わせ、結果を個票の対応結果に書き、作業内容の 5 行目を更新する。
- `docs:build` で英語版が読めることを確かめ、作業内容の 6 行目を更新する。渡された親の検証の一覧には `docs:build` が無い。
- indie が、用語集に無い語（プロセス領域、守破離）と迷った訳の一覧を判断する。
- `references/command-reference.md` の wikilink は日本語の見出しを指す。リンク先の英語版を作るときに直す。
- `tmp/tr/build.mjs` と `tmp/tr/command-reference.1.txt` は削除が承認待ちになり残っている。commit の対象外。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-BZSG` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-BZSG` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-BZSG` | merged    | not applicable | `87bb800fbb15a52e124b1594bddcd3e7e11616a7` | 2026-12-22T04:28:29.724Z |
| `prj-0001:PJR-BZSG` | `vscode`   | `develop`              | `exec/prj-0001-PJR-BZSG` | unchanged | not applicable | not applicable (no changes)                | 2026-12-22T04:28:29.724Z |

<!-- markdownlint-enable MD013 -->
