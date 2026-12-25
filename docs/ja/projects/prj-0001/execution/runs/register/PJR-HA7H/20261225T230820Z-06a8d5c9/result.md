---
specdojo:
  id: prj-0001:xer-pjr-ha7h-20261225t230820z-06a8d5c9
  type: exec-result
  task_id: PJR-HA7H
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-HA7H/20261225T230820Z-06a8d5c9/plan.md
  started_at: "2026-12-25T23:09:24.057Z"
  completed_at: "2026-12-25T23:19:59.755Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- `cdsd-execution` に評価結果・評価の再試行状態・評価 run 記録の設計を加え、`bac-task-completion` の BAC-01〜04・BAC-08 の設計の列をその参照に直した。BAC-02・03 は一部不足、BAC-08 は不足のまま。`sld-specdojo`、成果物カタログ `dct-data-model-cdsd.yaml`、個票も合わせて直した。CHANGELOG に書く事項と保護された設定の変更はない。

## 2. 変更ファイル

- `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-data-model-cdsd.yaml`: 変更、+4 / -1 行
- `cli:docs/ja/product/010-business-specs/020-data-model/cdsd-execution.md`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/sld-specdojo.md`: 変更
- `cli:docs/ja/product/050-business-acceptance-criteria/bac-task-completion.md`: 変更

## 3. 申し送り

- 評価結果の業務データ辞書はない。項目の正本は schema とした。必要なら別の項目で起票する。
- `cdfd-overview` は成果物の Frontmatter の `grade` も評価結果の正本としているが、今の `grade run` は Frontmatter に書かず `execution/grade/` に保存する。範囲外のため直していない。起票の候補とする。
- `cdsd-execution` は管理単位が増えて本文が前より長い。長さと、運用・検証の章の割合の指摘は次の grade でも残る可能性がある。
- 評価不能の停止範囲・補完担当の記録、editor との照合、review の前の評価コンテキストの確認は PJR-VJP2・PJR-FC8T・PJR-S7X7 で扱う。解消したら `cdsd-execution` の留保と `bac-task-completion` の対応表を直す。
- task worktree の中では、評価結果に記録したパス（`../specdojo-cli/`）と worktree のパス（`../cli/`）が違うため `grade validate` がエラーになる。照合は統合後の作業ツリーで行う。
- 作業用の `tmp/ha7h/edit.py` は削除に承認が要るため残っている。commit の対象外で、worktree の片付けで消える。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に `validate:history-links` script がない。個票には Markdown リンクを書かず wikilink だけを使った）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-HA7H` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch      | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ----------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-HA7H` | `cli`      | `feature/day-1226-docs` | `exec/prj-0001-PJR-HA7H` | merged    | not applicable | `4fe6efe657ce92538b79bf602c1c8b3318fae804` | 2026-12-25T23:20:57.959Z |
| `prj-0001:PJR-HA7H` | `vscode`   | `develop`               | `exec/prj-0001-PJR-HA7H` | unchanged | not applicable | not applicable (no changes)                | 2026-12-25T23:20:57.959Z |

<!-- markdownlint-enable MD013 -->
