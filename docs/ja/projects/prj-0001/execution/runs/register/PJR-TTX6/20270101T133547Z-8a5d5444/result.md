---
specdojo:
  id: prj-0001:xer-pjr-ttx6-20270101t133547z-8a5d5444
  type: exec-result
  task_id: PJR-TTX6
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-TTX6/20270101T133547Z-8a5d5444/plan.md
  started_at: "2027-01-01T13:36:00.645Z"
  completed_at: "2027-01-01T13:53:24.332Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 大きさの指標を、sample より項目（表の行・ID を持つ節・図の関係線）の多い文書だけ、項目の数に合わせて補正した上限で判定するように直した。5 案を 174 文書で比べて選び、major は 10 件から 1 件、minor は 71 件から 33 件になった。業務の章を見出しの語だけで文書の運用の章に数える誤りも直した。型は変えていない。変更は cli の src/grade・src/shared/grade-result.ts・schema 2 件・コマンドリファレンス（日英）・CHANGELOG・テストと、個票。

## 2. 変更ファイル

- `cli:CHANGELOG.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-grade.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-grade.md`: 変更
- `cli:docs/specdojo/schemas/v1/grade-result.schema.yaml`: 変更
- `cli:docs/specdojo/schemas/v1/pm-review-viewpoints.schema.yaml`: 変更
- `cli:src/grade/messages/en.ts`: 変更
- `cli:src/grade/messages/ja.ts`: 変更
- `cli:src/grade/plan.ts`: 変更
- `cli:src/grade/size-metrics.ts`: 変更
- `cli:src/shared/grade-result.ts`: 変更
- `cli:tests/src/grade/size-metrics.test.ts`: 変更
- `cli:src/grade/size-items.ts`: 追加
- `cli:tests/src/grade/size-items.test.ts`: 追加

## 3. 申し送り

- `br-actor-assignment`・`trc-requirements-to-specs`・`sysd-execution-security` の採点し直しは、この項目の後にオーケストレーターが行う。新しい sample との比は 2.19（minor）・1.01（上限を超えない）・2.19（minor）で、直す前の規則では 4.83・7.07・5.44（いずれも major）。
- 残課題: sample を題材で選び分ける件（`opr` の障害対応、`sysd` の agent 設定・provider 別の子設計、時期で起きる `bes`）。項目の数が sample と変わらないため、今回の補正では解けない。
- 残課題: 型ごとの分冊の目安（`br`・`sysd`・`bps`・`cbt-contracts` など）。`specdojo:bac-rulebook` に実装との対応を書く章を置けるかと、`specdojo:sac-rulebook` の受入条件の件数の目安を要件と 1 対 1 の文書にどう当てるかも残る。
- 補正後も major のまま残るのは `sysd-job-execution`（3.54 倍）だけ。項目の数は sample 以下で、本文が長い。
- 計測用の一時ファイル `cli:tmp/ttx6/`（3 ファイルと出力）は、`rm` の許可が下りず削除できなかった。git の対象外で commit には入らない。worktree の片付けと一緒に消すか、手で削除する。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-TTX6` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch             | exec branch                         | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------------ | ----------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-TTX6` | `cli`      | `feature/v0240-init-and-grade` | `feature/kata-size-metric-by-items` | merged    | not applicable | `9c22f04a28d0b3b7e38ba929bcc88abb9be2778c` | 2027-01-01T13:53:54.299Z |
| `prj-0001:PJR-TTX6` | `vscode`   | `develop`                      | `feature/kata-size-metric-by-items` | unchanged | not applicable | not applicable (no changes)                | 2027-01-01T13:53:54.299Z |

<!-- markdownlint-enable MD013 -->
