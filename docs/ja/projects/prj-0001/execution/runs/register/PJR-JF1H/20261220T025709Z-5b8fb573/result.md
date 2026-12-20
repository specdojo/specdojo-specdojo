---
specdojo:
  id: prj-0001:xer-pjr-jf1h-20261220t025709z-5b8fb573
  type: exec-result
  task_id: PJR-JF1H
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-JF1H/20261220T025709Z-5b8fb573/plan.md
  started_at: "2026-12-20T02:59:28.905Z"
  completed_at: "2026-12-20T03:04:40.954Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- command-reference-grade.md の章 grade をサブコマンドごとの見出し（list・run・plan・apply・validate・state）に組み替え、共通説明は冒頭と「対象の選択」に残した。本文の文は変えていない。他文書の参照は章「grade」を指しており付け替えは0件。個票の作業内容・対応結果（CHANGELOG 案を含む）を記入。lint と docs:build は親の検証に委ね、行の突き合わせは環境の制約で機械的には行えていない。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/references/command-reference-grade.md`: 変更

## 3. 申し送り

- 直す前後の本文の行（見出しとコードの囲みを除く）の欠落確認は、executor の環境で git・スクリプトが承認待ちになり実行できなかった。オーケストレーターが git show HEAD:&lt;path&gt; との行の集合の比較で確かめる。
- 「対象の選択」は概要の段落が名前で参照するため見出しを残した。旧 1.5・1.6 は複数コマンドの手順のため 1.8・1.9 として題名のまま残した。translation-plan・localize・result は独立した段落が無く見出しを立てていない。
- docs:build はオーケストレーターの確かめで通す。CHANGELOG は変更していない（区分 Changed と行の案は個票の対応結果に記載）。
- 適用外の検証: `npm run lint:md`（親 runner の検証（lint-md）で実行される。executor のサンドボックスでは実行しない。）
- 適用外の検証: `npm run lint:fm`（親 runner の検証（lint-fm）で実行される。executor のサンドボックスでは実行しない。）
- 人の確認が必要: `npm run docs:build`（親の検証とオーケストレーターの確かめで流す（個票の完了条件）。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-JF1H` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                                  | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-JF1H` | `cli`      | `feature/prj-0001/command-reference-headings-grade` | `exec/prj-0001-PJR-JF1H` | merged    | not applicable | `f23b9b61b6b6b3d601449778abae577b1502c123` | 2026-12-20T03:05:01.402Z |
| `prj-0001:PJR-JF1H` | `vscode`   | `develop`                                           | `exec/prj-0001-PJR-JF1H` | unchanged | not applicable | not applicable (no changes)                | 2026-12-20T03:05:01.402Z |

<!-- markdownlint-enable MD013 -->
