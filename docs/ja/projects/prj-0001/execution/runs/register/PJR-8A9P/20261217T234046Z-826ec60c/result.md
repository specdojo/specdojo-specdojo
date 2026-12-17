---
specdojo:
  id: prj-0001:xer-pjr-8a9p-20261217t234046z-826ec60c
  type: exec-result
  task_id: PJR-8A9P
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-8A9P/20261217T234046Z-826ec60c/plan.md
  started_at: "2026-12-17T23:40:57.006Z"
  completed_at: "2026-12-17T23:46:28.037Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 既存の cli:docs/ja/specdojo/references/command-reference.md の「安定度の区分」に、約束ごとの一覧（区分・形を確かめる手段・移行の道・正本）と stable / experimental の意味を書いた。新しい文書は作っていない。PJR-9KF7 の案から、event と doc-index.json を stable にし、設定の coordinator 系のキーなどを experimental と明記した。理由は個票に書いた。コマンドの区分の正本は変えず、notice と exec validate を stable にする案と理由、CHANGELOG の区分と文案を個票の対応結果に書いた。型検査・テスト・lint は親の検証で確かめる。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/references/command-reference.md`: 変更

## 3. 申し送り

- コマンドの区分の案（正本は変えていない）: `notice` と `exec validate` を stable にする。理由は、stable の約束ごとの移行の道と形を確かめる手段がこれらのコマンドに頼っているため。cli:src/shared/command-stability.ts のコメント「確定は PJR-XFVY で行う」は古くなっているので、この案を決めるときに書き直す。
- CHANGELOG に書く事項（区分は「追加」）: CLI コマンドリファレンスの「安定度の区分」に、利用者のリポジトリが頼る約束ごとの一覧を加えた。exec のイベント・登録簿の event と `.specdojo/doc-index.json` を stable とした。文案は個票の対応結果「CHANGELOG に書く事項」にある。
- Schema 版管理標準の `_UNDECIDED_` の 3 件（文書ごとの版の宣言、CLI が直書きで読む schema の読み分け、doctor による v1 の参照の検出）は今の実装に無い。frontmatter と schema の置き場の stable は、v2 の規則とお知らせを移行の道としている。
- 採点と実際の実行での確かめはオーケストレーターが行う（個票の作業内容の No 5 は open のまま）。
- 適用外の検証: `npm run validate:history-links`（project repository package.json does not define validate:history-links）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-8A9P` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                          | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-8A9P` | `cli`      | `feature/prj-0001/contract-stability-table` | `exec/prj-0001-PJR-8A9P` | merged    | not applicable | `ea376f6b90d4c130165c01088717561d8aa21450` | 2026-12-17T23:47:00.787Z |
| `prj-0001:PJR-8A9P` | `vscode`   | `develop`                                   | `exec/prj-0001-PJR-8A9P` | unchanged | not applicable | not applicable (no changes)                | 2026-12-17T23:47:00.787Z |

<!-- markdownlint-enable MD013 -->
