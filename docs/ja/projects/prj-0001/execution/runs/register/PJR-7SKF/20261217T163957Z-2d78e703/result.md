---
specdojo:
  id: prj-0001:xer-pjr-7skf-20261217t163957z-2d78e703
  type: exec-result
  task_id: PJR-7SKF
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-7SKF/20261217T163957Z-2d78e703/plan.md
  started_at: "2026-12-17T16:40:52.711Z"
  completed_at: "2026-12-17T16:53:02.201Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- cbt-policy・cbt-contracts・cbt-test-code の rulebook・recipe・sample・template（12 ファイル）に、性能以外の品質の例（`nfr-sec-007`・`nfr-avl-004`・`nfr-usb-001`・`nfr-usb-004`）、運用中に測る契約とリリース前の関門の分け方、性能のテストを書く手順を足した。sample を読む cli:tests/src/test-docs/cbt/samples.test.ts の期待値と、個票の作業内容・対応結果も更新した。単体のテストと lint は executor では流していない（親の検証による）。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/recipes/cbt-contracts-recipe.md`: 変更
- `cli:docs/ja/specdojo/recipes/cbt-policy-recipe.md`: 変更
- `cli:docs/ja/specdojo/recipes/cbt-test-code-recipe.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cbt-contracts-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cbt-policy-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cbt-test-code-rulebook.md`: 変更
- `cli:docs/ja/specdojo/samples/cbt-contracts-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/cbt-policy-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/cbt-test-code-sample.md`: 変更
- `cli:docs/ja/specdojo/templates/cbt-contracts-template.md`: 変更
- `cli:docs/ja/specdojo/templates/cbt-policy-template.md`: 変更
- `cli:docs/ja/specdojo/templates/cbt-test-code-template.md`: 変更
- `cli:tests/src/test-docs/cbt/samples.test.ts`: 変更

## 3. 申し送り

- 型の grade と develop への取り込みは、run の後にオーケストレーターが行う（個票の作業内容 No 4 は open のまま）。
- 既存の決まりは変えていない。変えないと解けない点はなかったため、2 つの案は書いていない。cbt-policy の「人が確かめるもの」には、運用中に測る契約は「段と関門」に従う、という参照を足した。
- `_ASSUMPTION_:` 操作性要件の対象は販売登録画面だが、現金会計の基準を販売管理 CLI の会計にも当てた。契約一覧の sample の「メモ / 将来課題」にも書いた。CLI に当てるかの判断が要る。
- nfr で直すべき点（変更していない）: `nfr-usability-sample` の対象に CLI が含まれない。`nfr-security-safety-sample`・`nfr-availability-sample`・`nfr-usability-sample` は `cbt-contracts` を未作成と書いており、足した 4 つの要件 ID は契約一覧の sample を指せる。
- nfr の rulebook で直すべき点（変更していない）: `nfr-performance-rulebook` にウォームアップの除き方・複数回の結果のまとめ方・分位値の求め方を書く決まりがない。`nfr-availability-rulebook`・`nfr-security-safety-rulebook`・`nfr-usability-rulebook` に未達の扱いを書く決まりがない。
- 対象外の型の `cbt-consistency-sample` は、詳細化の行が BAC と SAC だけを挙げる。契約一覧の母集団に足した 4 つの要件 ID を加える必要がある。opr に直すべき点は見つからなかった。
- CHANGELOG に書く事項（区分: 変更）: テストの型（`cbt-policy`・`cbt-contracts`・`cbt-test-code`）に、セキュリティ・可用性・操作性の契約の例、稼働率のように運用中に測る契約とリリース前の関門の分け方、性能のテストを書く手順を足しました（PJR-7SKF）。
- 作業用の tmp/edit.py が worktree に残っている（実行も削除も承認待ちで止まったため未使用）。commit の対象外で、消してよい。
- 適用外の検証: `npm run validate:history-links`（project の package.json に validate:history-links script がない）
- 適用外の検証: `npm run validate:schema:file`（変更したファイルに `*.yaml`・`*.yml` がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-7SKF` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                      | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-7SKF` | `cli`      | `feature/prj-0001/cbt-quality-examples` | `exec/prj-0001-PJR-7SKF` | merged    | not applicable | `594772bec2dd8ac29bf142e9c039260452735be9` | 2026-12-17T17:01:00.192Z |
| `prj-0001:PJR-7SKF` | `vscode`   | `develop`                               | `exec/prj-0001-PJR-7SKF` | unchanged | not applicable | not applicable (no changes)                | 2026-12-17T17:01:00.192Z |

<!-- markdownlint-enable MD013 -->
