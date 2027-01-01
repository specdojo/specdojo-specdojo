---
specdojo:
  id: prj-0001:xer-pjr-fg8n-20270101t140719z-42167f0c
  type: exec-result
  task_id: PJR-FG8N
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-FG8N/20270101T140719Z-42167f0c/plan.md
  started_at: "2027-01-01T14:07:32.570Z"
  completed_at: "2027-01-01T14:19:09.740Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- 15 文書を全文読み、判定（合格 3・直せば合格 9・確定できない 3）、指摘 17 件（重い 2・軽い 15）、判断が要ること 6 件、未決の印の影響を個票 PJR-FG8N の対応結果に書いた。対象の文書と `status` は変えていない。済んだ 12 文書の側の誤りは見つからなかった。

## 2. 変更ファイル

- なし

## 3. 申し送り

- 重い指摘 2 件を先に直す。F-01: `cdfd-uc-schedule` のデータストアと「進捗の可視化報告」「派生情報の閲覧提供」の図を `cdfd-schedule` の読み書きに合わせる（正は `cdfd-schedule`）。F-02: `bps-routine-required` に、Job を介さない操作の段（`kind: specdojo`）を定義する流れを足す（正は `cdfd-routine` の `P-05-01` と `br-routine-action-routing` の `R-03`）。
- 判断が要ること J-01〜J-06 は個票の対応結果「判断が要ること」にある。J-02（`bes-routine-due` の発生時点の仮定）、J-03（`bes-derived-content-requested` の対象の範囲と数え方）、J-04（`br-routine-action-routing` の `U-01`）は、決まるまで 3 文書を `ready` にできない。お勧めはいずれも案 A（今の記述・今の動きのまま決める）。
- F-11（`cdfd-schedule` の実行計画を作る時期の未決）は J-01、F-12（サイトのビルド出力）は J-05 を決めた後に直す。
- 対象の外で見つけた点: `bes-index`「個別仕様への詳細化」が `bes-derived-content-requested` を「未作成」としている。`cdfd-exec-cycle` の `E-07-07` が F-13 と同じく「複数の段（`task.steps`）を持つ Job」と書いている（実装は `task.steps` があれば段が 1 つでも待つ）。
- 確かめきれなかった点: `cdfd-schedule` の `E-04-01`〜`E-04-05` の細かい条件と `P-09-02` の「カタログの雛形一覧」、`br-routine-action-routing` の `R-05`〜`R-07`、`bps-routine-job-run` の識別規則は、実装と 1 件ずつは突き合わせていない。指摘にも合格の理由にも使っていない。
- 指摘を直す項目と J-01〜J-06 を決める項目は起票していない。起票するかは人が決める。
- 完了条件についての仮説は置いていない。個票の完了条件をそのまま基準にした。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-FG8N` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch                            | state     | PR             | commit snapshot             | recorded at              |
| ------------------- | ---------- | ------------------ | -------------------------------------- | --------- | -------------- | --------------------------- | ------------------------ |
| `prj-0001:PJR-FG8N` | `cli`      | `develop`          | `feature/fable-review-business-flow-3` | unchanged | not applicable | not applicable (no changes) | 2027-01-01T14:19:44.132Z |
| `prj-0001:PJR-FG8N` | `vscode`   | `develop`          | `feature/fable-review-business-flow-3` | unchanged | not applicable | not applicable (no changes) | 2027-01-01T14:19:44.132Z |

<!-- markdownlint-enable MD013 -->
