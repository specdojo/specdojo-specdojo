---
specdojo:
  id: prj-0001:xer-pjr-fz2b-20261217t205524z-d6bdb19f
  type: exec-result
  task_id: PJR-FZ2B
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-FZ2B/20261217T205524Z-d6bdb19f/plan.md
  started_at: "2026-12-17T20:55:31.419Z"
  completed_at: "2026-12-17T21:02:30.069Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 非機能の手本 2 件の運用・検証の章を、可用性は 35% から 29%、機密性・安全性は 33% から 27% に減らした。変更ファイルは cli:docs/ja/specdojo/samples/nfr-availability-sample.md、cli:docs/ja/specdojo/samples/nfr-security-safety-sample.md、個票 pjr-fz2b-nfr-samples-conciseness.md の 3 つ。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/samples/nfr-availability-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/nfr-security-safety-sample.md`: 変更

## 3. 申し送り

- 型の grade は run の後にオーケストレーターが行う。
- 20% 以下にはしていない。残る分は、rulebook が求める要件ごとの測定方法・判定時期・検証先、RPO の暫定の合格条件、監査ログの照合元、未決事項の影響先で、削ると合否を判定できない。
- 直していない指摘: 可用性 F005（停止の定義）、機密性・安全性 F001・F002・F004・F007・F012（日数の未確定の分）・F016（`nfr-sec-012` の日数・決定者・期限）、F003、F011、F013、F014、F015、F017、F018。決まりや要件の意味を変えるか、ほかの文書の変更が要るため。理由と選択肢は個票の対応結果にある。どれを起票するかは利用者かオーケストレーターが決める。
- CHANGELOG の文案（変更）: 可用性と機密性・安全性の非機能要件の手本で、測定・検証の章から運用手順の再掲と繰り返しを除き、要件ごとの記録先と測り方を読み取りやすくしました（PJR-FZ2B）。
- 作業用の `tmp/fz2b/` は削除に承認が要るため残っている。commit の対象外。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に validate:history-links の script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-FZ2B` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                         | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-FZ2B` | `cli`      | `feature/prj-0001/nfr-samples-conciseness` | `exec/prj-0001-PJR-FZ2B` | merged    | not applicable | `4907c74fb800ae3880f5714e4b5be86f75e70673` | 2026-12-17T21:03:04.153Z |
| `prj-0001:PJR-FZ2B` | `vscode`   | `develop`                                  | `exec/prj-0001-PJR-FZ2B` | unchanged | not applicable | not applicable (no changes)                | 2026-12-17T21:03:04.153Z |

<!-- markdownlint-enable MD013 -->
