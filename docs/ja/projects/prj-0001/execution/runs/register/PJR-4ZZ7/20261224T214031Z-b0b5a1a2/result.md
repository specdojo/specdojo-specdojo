---
specdojo:
  id: prj-0001:xer-pjr-4zz7-20261224t214031z-b0b5a1a2
  type: exec-result
  task_id: PJR-4ZZ7
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-4ZZ7/20261224T214031Z-b0b5a1a2/plan.md
  started_at: "2026-12-24T21:40:45.431Z"
  completed_at: "2026-12-24T21:51:20.552Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 41 文書の重い指摘 81 件を照合し、個票の作業内容と対応結果に記載した。判定は当たり 55、一部だけ当たり 3、外れ 2、判断が要る 21。直しは R-01〜R-43、判断は Q-01〜Q-12 にまとめた。変更したのは個票だけで、文書・型・実装・設定は直していない。

## 2. 変更ファイル

- なし

## 3. 申し送り

- indie が R-01〜R-43 のうち直す範囲を選び、Q-01〜Q-12 を決める。手直しは別の項目で行う
- ready の文書を直すものは、事実に合わせるだけの場合も事前に人の了承が要る
- 直すときは cli:docs/en/specdojo/ の英語版に同じ記述があれば同時に直す
- 外れの 2 件は cli:src/grade/size-metrics.ts の resolveBodyHeadings が、template のない非機能要件の型の必須の章を文書の運用の章として数えるため。採点の側を直すかを別に決める
- 作業用の tmp/x.mjs（git の管理外）は、削除の実行が許可されず残っている。削除が必要
- 適用外の検証: `npm run validate:history-links`（package.json にこの script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-4ZZ7` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch              | state     | PR             | commit snapshot             | recorded at              |
| ------------------- | ---------- | ------------------ | ------------------------ | --------- | -------------- | --------------------------- | ------------------------ |
| `prj-0001:PJR-4ZZ7` | `cli`      | `develop`          | `exec/prj-0001-PJR-4ZZ7` | unchanged | not applicable | not applicable (no changes) | 2026-12-24T21:52:01.142Z |
| `prj-0001:PJR-4ZZ7` | `vscode`   | `develop`          | `exec/prj-0001-PJR-4ZZ7` | unchanged | not applicable | not applicable (no changes) | 2026-12-24T21:52:01.142Z |

<!-- markdownlint-enable MD013 -->
