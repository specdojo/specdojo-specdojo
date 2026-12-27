---
specdojo:
  id: prj-0001:xer-pjr-z2fk-20261227t181734z-cd77f4ea
  type: exec-result
  task_id: PJR-Z2FK
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-Z2FK/20261227T181734Z-cd77f4ea/plan.md
  started_at: "2026-12-27T18:17:48.722Z"
  completed_at: "2026-12-27T18:33:07.604Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 検証の照合が、`--prefix` に書いた本体の checkout の絶対パスと `$SPECDOJO_REPO_&lt;NAME&gt;` を、そのプロダクトの検証として読むようにした。対象を示さないコマンドは、script や package がプロジェクトに無く、run が変えたプロダクトにあるとき、対象を未確定とする。このときの `not_run` は、候補のプロダクトのすべてで親の検証が満たした場合だけ通す。`failed` は常に止まり、プロジェクトにある script の読み方は変えていない。テスト、日本語と英語のガイド、個票を更新した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-outcome-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-outcome-guide.md`: 変更
- `cli:src/exec/reporter-validation-applicability.ts`: 変更
- `cli:src/exec/reporter.ts`: 変更
- `cli:src/exec/result-reporter-body.ts`: 変更
- `cli:tests/src/exec/reporter.test.ts`: 変更

## 3. 申し送り

- 対象を示さないコマンドの扱いは 4 案を比べた。プロジェクトに無く、run が変えたプロダクトにあるときだけ対象を未確定とする案を採った。プロジェクトの検証の読み方を変えず、流していない検証を通さないためである。比較は個票の対応結果にある。
- 動きの変化: これまで「script がない」として通っていた、プロダクトで流していない `not_run` が、止まるようになる場合がある。
- 残課題: プロジェクトとプロダクトの両方に同じ script があるとき、対象を示さない `not_run` はプロジェクトのものと読む。プロダクトだけで通っていれば止まる。
- 残課題: `cd &lt;path&gt; && npm run &lt;script&gt;` の `cd` の先は読まない。この形の `not_run` は今までどおり止まる。
- 直す前の動きはコードを読んで確かめた。直す前のコードに対して、足したテストは流していない。
- CHANGELOG に書く事項（区分: 修正）の文案は、個票の対応結果の「CHANGELOG に書く事項」にある。
- 作業用の `tmp/edit.mjs` が project の worktree に残っている。削除が許可されなかった。`tmp/` は commit の対象外である。
- 適用外の検証: `npm run validate:history-links`（プロジェクトの package.json に `validate:history-links` がない。個票の参照は wikilink だけで書いた）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-Z2FK` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                             | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | --------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-Z2FK` | `cli`      | `feature/next-0230` | `feature/validation-product-path-forms` | merged    | not applicable | `896f23d3a49a4f070d5febeb005ce34603666908` | 2026-12-27T18:33:42.328Z |
| `prj-0001:PJR-Z2FK` | `vscode`   | `develop`           | `feature/validation-product-path-forms` | unchanged | not applicable | not applicable (no changes)                | 2026-12-27T18:33:42.328Z |

<!-- markdownlint-enable MD013 -->
