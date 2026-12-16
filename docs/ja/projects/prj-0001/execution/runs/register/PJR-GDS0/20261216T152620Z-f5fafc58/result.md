---
specdojo:
  id: prj-0001:xer-pjr-gds0-20261216t152620z-f5fafc58
  type: exec-result
  task_id: PJR-GDS0
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-GDS0/20261216T152620Z-f5fafc58/plan.md
  started_at: "2026-12-16T15:26:56.131Z"
  completed_at: "2026-12-16T15:42:16.439Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 文書サイトが `external_projects` の project の grade の記録（リポジトリ名のフォルダーを含む）も読み、要約を折りたたみで表示して指摘の中身を出すようにした。記録は `document` と `path` の両方が一致するものだけを使う。実際の記録 448 件のうち、文書が残る 440 件で 434 件の一致を確かめた。サイト全体の組み立てとブラウザーでの表示は確かめていない。

## 2. 変更ファイル

- `cli:packages/docs-site/.vitepress/config.mts`: 変更
- `cli:packages/docs-site/.vitepress/external-links.ts`: 変更
- `cli:packages/docs-site/.vitepress/theme/GradeSummary.vue`: 変更
- `cli:packages/docs-site/README.md`: 変更
- `cli:packages/docs-site/.vitepress/grade-records.ts`: 追加
- `cli:packages/docs-site/.vitepress/theme/grade-summary-view.ts`: 追加
- `cli:tests/packages/docs-site/grade-records.test.ts`: 追加

## 3. 申し送り

- 取り込みの前後に cli で `npm run docs:build` を 1 回流し、型の文書のページで、要約の表示、キーボードでの開閉、検索と目次に指摘の文が混ざらないことを確かめる。executor の権限ではサイトの組み立てを起動できなかった。
- 記録 6 件（`bdd-register-entry`・`ccd-project-planning`・`cdt-register-type`・`ifx-file-agent-evidence`・`ifx-index`・`stsd-deliverable`）は、ファイル名が旧 ID の `prj-0001.&lt;id&gt;.yaml` のままで、CLI の命名の規則でも引けない。docs-site では救わず、記録の改名か再採点を別の項目で扱う。
- 一致した 434 件のうち 242 件は、採点の後に文書が変わっているため「採点後に変更あり」と表示される。
- 自分のリポジトリの `results/` の下のリポジトリ名のフォルダーは、完了条件に無いため見ない。project のリポジトリのサイトに `repos` の製品の文書を重ねる構成では、その文書の要約は出ない。要るなら別の項目で扱う。
- `.github/workflows/` の変更は不要と判断した。公開の workflow の checkout の配置（隣の specdojo-specdojo と linked worktree）で、記録の `path` が一致する計算になる。
- CHANGELOG に書く事項（区分: 不具合修正）: 文書サイトで、製品と project のリポジトリを分けた構成のときに grade の要約が出ない不具合を直しました。`external_projects` に宣言した project の記録も読み、文書の `document` と `path` が一致するものだけを出します。要約は折りたたみになり、開くと指摘の重さ・行・該当箇所・説明を見られます。採点の後に変わった文書には「採点後に変更あり」と示します（PJR-GDS0）。
- 確認用のファイルが project の worktree の `tmp/gds0/`（Git の管理外）に残る。executor には削除の権限が無かったため、worktree と一緒に片付ける。
- 適用外の検証: `npm run validate:history-links`（project のリポジトリの package.json に validate:history-links の script が無い）
- 人の確認が必要: `npm run docs:build (in cli)`（サイト全体を組み立て、grade の要約の表示、キーボードでの開閉、検索と目次に指摘の文が混ざらないことをブラウザーで確かめる）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-GDS0` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-GDS0` | `cli`      | `feature/docs-site-grade-summary` | `exec/prj-0001-PJR-GDS0` | merged    | not applicable | `b7bc5b0288debd032b7bcf2ac4d1bfb096ddd482` | 2026-12-16T15:49:51.204Z |
| `prj-0001:PJR-GDS0` | `vscode`   | `develop`                         | `exec/prj-0001-PJR-GDS0` | unchanged | not applicable | not applicable (no changes)                | 2026-12-16T15:49:51.204Z |

<!-- markdownlint-enable MD013 -->
