---
specdojo:
  id: prj-0001:xer-pjr-56gf-20261210t140833z-60d43082
  type: exec-result
  task_id: PJR-56GF
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-56GF/20261210T140833Z-60d43082/plan.md
  started_at: "2026-12-10T14:08:39.684Z"
  completed_at: "2026-12-10T14:18:44.320Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- docs-site の projects の範囲で、古い project 修飾の id をプロダクトの文書へ向け、id の無い SpecDojo の文書をファイル名と x-spec-meta で引き、ページの無いものは specdojo-cli の GitHub の正本へ向け、同じ id はリンクを書いた文書の project の repos で選ぶようにした（決まらなければ警告）。単体テストを足し、個票の workflow の案を案 B に直した。

## 2. 変更ファイル

- `cli:CHANGELOG.md`: 変更
- `cli:packages/docs-site/.vitepress/config.mts`: 変更
- `cli:packages/docs-site/.vitepress/product-repos.ts`: 変更
- `cli:packages/docs-site/.vitepress/site-scope.ts`: 変更
- `cli:packages/docs-site/README.md`: 変更
- `cli:tests/packages/docs-site/site-scope.test.ts`: 変更

## 3. 申し送り

- 例に挙がった specdojo:ifx-file-sample と specdojo:xp-common-conventions-template は docs.specdojo.org にページがある（2026-12-10 に取得して確かめた）ため、GitHub ではなく docs.specdojo.org へ向けた。前者は x-spec-meta の id を読めずに解決されていなかった。
- specdojo:pm-review-viewpoints-template は `node_modules/specdojo` に無いため、警告が残る見込み。作業 6 の 0 件の確かめで扱いを決める（project の文書の古い参照を直すか）。
- 作業 6（手元での組み立て直しと、解決されない wikilink の件数の確かめ）はオーケストレーターが行う。
- workflow の案は案 B（隣の specdojo-cli の develop の packages/docs-site を npm ci して bin/specdojo-docs-site.js で組み立てる）。@specdojo/docs-site の次の版の公開の後に package.json へ公開版を足し、npx --no-install specdojo-docs-site build . へ戻す。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に validate:history-links の script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-56GF` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch          | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-56GF` | `cli`      | `feature/project-docs-site` | `exec/prj-0001-PJR-56GF` | merged    | not applicable | `34c4fc4bffa02b303489e5e69493cbf9a240f12e` | 2026-12-10T14:25:47.286Z |
| `prj-0001:PJR-56GF` | `vscode`   | `develop`                   | `exec/prj-0001-PJR-56GF` | unchanged | not applicable | not applicable (no changes)                | 2026-12-10T14:25:47.286Z |

<!-- markdownlint-enable MD013 -->
