---
specdojo:
  id: prj-0001:xer-pjr-m2dy-20270102t013916z-f9ddd76b
  type: exec-result
  task_id: PJR-M2DY
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-M2DY/20270102T013916Z-f9ddd76b/plan.md
  started_at: "2027-01-02T01:39:24.396Z"
  completed_at: "2027-01-02T01:43:07.927Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 成果物リファレンス（日英）の業務仕様の章で、三要素分析法の 3 要素をデータモデル・業務モデル・機能モデルに直し、機能モデルのうち画面と帳票の部分をユーザーインターフェースモデル、システム間の部分を外部I/F仕様として整理することを書いた。英語版の `source_hash` と `date`、個票の作業内容・対応結果・関連ドキュメントも更新した。分類・図・ID は変えていない。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/deliverables-reference.md`: 変更
- `cli:docs/ja/specdojo/references/deliverables-reference.md`: 変更

## 3. 申し送り

- 文書サイトのサイドバー（`cli:packages/docs-site/.vitepress/sidebar-kata-config.ts`）の分類名に「インターフェースモデル」が残る。三要素分析法を説明する記述ではなく完了条件の対象外のため変えていない。リファレンスの「ユーザーインターフェースモデル」に表記をそろえるかは別に判断する。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-M2DY` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                | exec branch                            | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------------------- | -------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-M2DY` | `cli`      | `feature/business-flow-decisions` | `feature/three-element-method-wording` | merged    | not applicable | `500f7472ee564eaf5004fea793e2889484c47a8b` | 2027-01-02T01:43:41.463Z |
| `prj-0001:PJR-M2DY` | `vscode`   | `develop`                         | `feature/three-element-method-wording` | unchanged | not applicable | not applicable (no changes)                | 2027-01-02T01:43:41.463Z |

<!-- markdownlint-enable MD013 -->
