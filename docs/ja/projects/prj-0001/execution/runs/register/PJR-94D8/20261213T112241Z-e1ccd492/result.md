---
specdojo:
  id: prj-0001:xer-pjr-94d8-20261213t112241z-e1ccd492
  type: exec-result
  task_id: PJR-94D8
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-94D8/20261213T112241Z-e1ccd492/plan.md
  started_at: "2026-12-13T11:22:49.690Z"
  completed_at: "2026-12-13T11:25:41.613Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 3 回目の指摘に合わせて直した。rulebook は契約の整合の関門で、妥当と判断した記録がない場合（不適合・判断の保留）を通さないようにした。sample は関門の文言を rulebook に合わせ、429 を本部の前提と CLI の保証に分けてそれぞれ確かめる段を書き、smoke の道筋を本部の受付の確認から始まる順にした。個票の対応結果に 3 回目を足した。grade の数え方で rulebook 4,687 字、sample 3,043 字。表の列の揃えは commit 時の hook に任せる。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/rulebooks/cbt-policy-rulebook.md`: 変更
- `cli:docs/ja/specdojo/samples/cbt-policy-sample.md`: 変更

## 3. 申し送り

- 型そのもの（rulebook と sample の組）の grade の再実行は、run の後にオーケストレーターが行う（executor は行わない）。
- sandbox から prettier を実行できなかったため、手直しした表（rulebook の段と関門、sample の契約の分け方と段と関門）は列が揃っていない。commit 時の hook（prettier `--write`）で整形されることを確かめる。
- 字数は grade の `countSizeCharacters` と同じ規則（空白・表の区切り行・frontmatter を除く）で grep・tr・wc を使って数えた（rulebook 4,687 字、sample 3,043 字）。`countSizeCharacters` そのものは実行していないため、grade の size の指標で確かめる。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に validate:history-links の script がない）
- 人の確認が必要: `npx prettier --write (cli の rulebook と sample)`（sandbox で承認が要り実行できない。commit 時の lefthook の prettier --write で整形されることを確かめる）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-94D8` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-94D8` | `cli`      | `feature/kata`     | `exec/prj-0001-PJR-94D8` | merged    | not applicable | `5bff2e69e5b3691af6129fc785c245f573357aa3` | 2026-12-13T11:26:13.796Z |
| `prj-0001:PJR-94D8` | `vscode`   | `develop`          | `exec/prj-0001-PJR-94D8` | unchanged | not applicable | not applicable (no changes)                | 2026-12-13T11:26:13.796Z |

<!-- markdownlint-enable MD013 -->
