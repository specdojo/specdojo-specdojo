---
specdojo:
  id: prj-0001:xer-pjr-05qz-20261229t055544z-53447381
  type: exec-result
  task_id: PJR-05QZ
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-05QZ/20261229T055544Z-53447381/plan.md
  started_at: "2026-12-29T05:55:55.035Z"
  completed_at: "2026-12-29T06:11:36.643Z"
  agent: agy-opus-executor
---

# Edit Result

## 1. 実施内容

- 登録簿の template 18 種と agent-members-template を照合し、pjr-index-template（日英）の派生ビューへの wikilink 8 件の project 修飾と導入文、agent-members-template（日英）の model の欠落を直した。テストのスナップショット 4 件も合わせた。対象はすべて「確定してよい」と判断し、根拠と CHANGELOG に書く事項を個票の対応結果に記載した。status は変えていない。

## 2. 変更ファイル

- `cli:docs/en/specdojo/templates/agent-members-template.yaml`: 変更
- `cli:docs/en/specdojo/templates/pjr-index-template.md`: 変更
- `cli:docs/ja/specdojo/templates/agent-members-template.yaml`: 変更
- `cli:docs/ja/specdojo/templates/pjr-index-template.md`: 変更
- `cli:tests/fixtures/register-locale/en-empty.snap`: 変更
- `cli:tests/fixtures/register-locale/en-views.snap`: 変更
- `cli:tests/fixtures/register-locale/ja-empty.snap`: 変更
- `cli:tests/fixtures/register-locale/ja-views.snap`: 変更

## 3. 申し送り

- CHANGELOG に書く事項: 登録簿の一覧（pjr-index）の派生ビューへのリンクが開けるようになった（register build で反映）。一覧の導入文の管理対象に epic と引き継ぎを足した。agent の名簿の template に `model` を足した。
- 確定の判断: 登録簿の template 18 種と agent-members-template は、今回の直しの後の状態で「確定してよい」。利用者が書いた文書の直しが要る変更はない。`status` の確定は indie が決める。
- 確定を妨げない残り: 生成ビューの `frontmatter_template` の `status` が、epic-items・handoffs・inbox は `draft`、ほかの 6 種は `ready` でそろっていない。
- 確定を妨げない残り: `agent-members.schema.yaml` の member の `effort` は、起動コマンドの組み立て（`cli:src/exec/agent-config.ts`）で `{effort}` に使われていない。扱いを決めるなら別の項目にする。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に validate:history-links の script がない）
- rate limit後に agy-opus-executor から sonnet-executor へ切り替え、2026-12-29T05:58:13.904Z に再開

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-05QZ` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                         | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ----------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-05QZ` | `cli`      | `feature/next-0230` | `feature/pjr-templates-pre-confirm` | merged    | not applicable | `1207c7933fce598db17b862a866f6bd277a2cc2f` | 2026-12-29T06:12:10.583Z |
| `prj-0001:PJR-05QZ` | `vscode`   | `develop`           | `feature/pjr-templates-pre-confirm` | unchanged | not applicable | not applicable (no changes)                | 2026-12-29T06:12:10.583Z |

<!-- markdownlint-enable MD013 -->
