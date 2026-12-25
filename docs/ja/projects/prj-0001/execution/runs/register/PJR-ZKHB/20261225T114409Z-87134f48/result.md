---
specdojo:
  id: prj-0001:xer-pjr-zkhb-20261225t114409z-87134f48
  type: exec-result
  task_id: PJR-ZKHB
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-ZKHB/20261225T114409Z-87134f48/plan.md
  started_at: "2026-12-25T11:44:27.457Z"
  completed_at: "2026-12-25T11:53:06.583Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 版の決まり 3 点、ifx-index の公開の記述、きぬやの台帳の M-10・M-11、tsd-index の選定理由の参照を直し、対応する英語版 2 件も訳し直した。個票の作業内容と対応結果を更新した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference.md`: 変更
- `cli:docs/en/specdojo/samples/kinuya-accounting-prj-fact-ledger-sample.md`: 変更
- `cli:docs/ja/product/020-external-interface-specs/ifx-index.yaml`: 変更
- `cli:docs/ja/product/030-architecture/020-infrastructure/tsd-index.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference.md`: 変更
- `cli:docs/ja/specdojo/samples/kinuya-accounting-prj-fact-ledger-sample.md`: 変更

## 3. 申し送り

- indie の確認: きぬやの台帳で、M-10・M-11 の答えの出どころに架空の question ID `PJR-KA05` と日付 2026 年 12 月 25 日を仮に置いた。A（お勧め）: このままにする。B: `PJR-KA01` に含めたことにし、台帳の日英を直す。
- ifx-index の「公開は PO が連携ごとに判断する」は、契約を整備・確認済みのものとして公開するかの判断と読んで書き直した。判断の主体は変えていない。
- CHANGELOG に書く事項は、個票の対応結果 5.4 に文案を 2 件書いた。
- 統合の後に、オーケストレーターが `docs:build` を確かめる。
- 作業用の `tmp/zkhb.py` は削除の許可が無く、worktree に残っている（未実行、commit の対象外）。worktree の片付けのときに消す。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に validate:history-links の script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-ZKHB` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch       | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-ZKHB` | `cli`      | `feature/decisions-1225` | `exec/prj-0001-PJR-ZKHB` | merged    | not applicable | `4da95344a42a66cdf466ad16456b497ca0c390f2` | 2026-12-25T11:53:57.606Z |
| `prj-0001:PJR-ZKHB` | `vscode`   | `develop`                | `exec/prj-0001-PJR-ZKHB` | unchanged | not applicable | not applicable (no changes)                | 2026-12-25T11:53:57.606Z |

<!-- markdownlint-enable MD013 -->
