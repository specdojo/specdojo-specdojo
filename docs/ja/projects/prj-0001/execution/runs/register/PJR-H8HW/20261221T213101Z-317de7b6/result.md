---
specdojo:
  id: prj-0001:xer-pjr-h8hw-20261221t213101z-317de7b6
  type: exec-result
  task_id: PJR-H8HW
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-H8HW/20261221T213101Z-317de7b6/plan.md
  started_at: "2026-12-21T21:31:40.114Z"
  completed_at: "2026-12-21T21:43:17.117Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 対象の製品文書 9 件を実装と設定に合わせて直し、根拠の表・CHANGELOG に書く事項・残課題を個票に書いた。変更は cli:docs/ja/product/020-external-interface-specs/ifx-cmd-git-cli.yaml、cli:docs/ja/product/020-external-interface-specs/ifx-cmd-github-cli.yaml、cli:docs/ja/product/030-architecture/010-c4/cnd-specdojo.md、cli:docs/ja/product/030-architecture/020-infrastructure/ifd-specdojo.md、cli:docs/ja/product/090-operations/opr-docs-site-publishing.md、cli:docs/ja/product/040-system-design/sysd-opencode-agent-settings.md、cli:docs/ja/product/010-business-specs/020-data-model/sld-specdojo.md、cli:docs/ja/product/010-business-specs/020-data-model/bdd-job-run.yaml、cli:docs/ja/product/010-business-specs/020-data-model/stsd-task-execution.md と個票 pjr-h8hw-product-docs-stale-facts.md。git 管理外の一時ファイル tmp/h8hw-edit1.py は削除が承認待ちで拒まれ、残っている。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/020-data-model/bdd-job-run.yaml`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/sld-specdojo.md`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/stsd-task-execution.md`: 変更
- `cli:docs/ja/product/020-external-interface-specs/ifx-cmd-git-cli.yaml`: 変更
- `cli:docs/ja/product/020-external-interface-specs/ifx-cmd-github-cli.yaml`: 変更
- `cli:docs/ja/product/030-architecture/010-c4/cnd-specdojo.md`: 変更
- `cli:docs/ja/product/030-architecture/020-infrastructure/ifd-specdojo.md`: 変更
- `cli:docs/ja/product/040-system-design/sysd-opencode-agent-settings.md`: 変更
- `cli:docs/ja/product/090-operations/opr-docs-site-publishing.md`: 変更

## 3. 申し送り

- 一時ファイル project:tmp/h8hw-edit1.py（git 管理外、未使用のスクリプト）を削除できなかった。完了条件の「一時ファイルを残さない」を満たすには手での削除が要る
- CHANGELOG に書く事項: 製品の文書 9 件を実装に合わせた。git によるリモートとの同期（専用ブランチ・guarded-push など）の契約、job run の置き場と識別子、projects.specdojo.org の公開後の運用手順、OpenCode のモデルの一覧を改めた
- 人の判断: リモートの認証方式・権限範囲の標準、gh の書き込みを SpecDojo が担うか、git の実行時間の上限と並列数（PJR-CJMN）
- 人の判断: opr-docs-site-publishing はオーケストレーターが gh workflow run を流すとするが、settings.orchestrator.json は拒む。担い手を利用者にするか許可を足すか
- 人の判断: cnd-specdojo に残る公開範囲・到達先が未確定という記述（PJR-PST5 の留保）の扱い
- 人の判断: 品質評価結果と実践の型を CDSD の管理単位に加えるか、sld-specdojo に watch/ などの手元だけの記録の行を足すか
- 人の判断: stsd-task-execution の担当アクターの権限規則の業務上の確定（PJR-TN43）
- 範囲の外で古い記述: ifx-index、cxd-specdojo、cdfd-overview、cdsd-execution、cli:package.json の validate:schema:job-run（旧配置だけを検査する）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-H8HW` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                          | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-H8HW` | `cli`      | `feature/prj-0001/product-docs-stale-facts` | `exec/prj-0001-PJR-H8HW` | merged    | not applicable | `1568b953fb6525ba3ccee44617e4a797af71e31a` | 2026-12-21T21:44:15.480Z |
| `prj-0001:PJR-H8HW` | `vscode`   | `develop`                                   | `exec/prj-0001-PJR-H8HW` | unchanged | not applicable | not applicable (no changes)                | 2026-12-21T21:44:15.480Z |

<!-- markdownlint-enable MD013 -->
