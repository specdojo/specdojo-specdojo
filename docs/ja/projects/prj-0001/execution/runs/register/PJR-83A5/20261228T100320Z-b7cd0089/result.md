---
specdojo:
  id: prj-0001:xer-pjr-83a5-20261228t100320z-b7cd0089
  type: exec-result
  task_id: PJR-83A5
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-83A5/20261228T100320Z-b7cd0089/plan.md
  started_at: "2026-12-28T10:03:50.387Z"
  completed_at: "2026-12-28T10:16:44.079Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- D-1・S-1・Sa-1 を標準・ガイド・sample の日本語版と英語版へ反映し、英語版 26 件の翻訳元のハッシュを更新した。D-3 は文書を変えず、確定の対象に入れないことを個票の対応結果に書いた。個票の作業内容・対応結果・CHANGELOG に書く事項・関連ドキュメントを記入した。検査は完了条件に従い親の検証に任せ、executor は流していない。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/`: 2 件（変更 2 件）
- `cli:docs/en/specdojo/samples/`: 21 件（変更 21 件）
- `cli:docs/en/specdojo/standards/`: 3 件（変更 3 件）
- `cli:docs/ja/specdojo/guides/`: 2 件（変更 2 件）
- `cli:docs/ja/specdojo/samples/`: 22 件（変更 22 件）
- `cli:docs/ja/specdojo/standards/`: 3 件（変更 3 件）

## 3. 申し送り

- `sld-rulebook` はすべての表の前に 1 文を求めたままで、今回の決定より広い。標準とガイドではないため変えていない。絞るかどうかは別に判断する。
- PR を強制する残りの 2 ケース（`change-request` と、不可逆・高リスクの変更）は、単独運用でも承認を待つ扱いにした。本人の確認は agent の確認で代えない。
- `specdojo` が生成する文書の sample は、生成した形の見本なので、表の前の 1 文の対象から外した。
- `atc-index-sample` は英語版が無いため、日本語版だけを直した。
- executor が作った git 管理外の一時ファイル `tmp/tables.mjs` は、削除に承認が必要で残っている。不要なので消してよい。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-83A5` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                         | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ----------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-83A5` | `cli`      | `feature/next-0230` | `feature/standards-apply-decisions` | merged    | not applicable | `c8972be3409f6bb0e1c065615d7b44bd660099e2` | 2026-12-28T10:17:17.664Z |
| `prj-0001:PJR-83A5` | `vscode`   | `develop`           | `feature/standards-apply-decisions` | unchanged | not applicable | not applicable (no changes)                | 2026-12-28T10:17:17.664Z |

<!-- markdownlint-enable MD013 -->
