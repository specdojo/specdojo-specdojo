---
specdojo:
  id: prj-0001:xer-pjr-c4yw-20270102t005155z-012db501
  type: exec-result
  task_id: PJR-C4YW
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-C4YW/20270102T005155Z-012db501/plan.md
  started_at: "2027-01-02T00:53:07.297Z"
  completed_at: "2027-01-02T01:06:46.274Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- schedule のタスクの統合だけの再開で、統合先の新しい commit を取り込んだら親の検証をすべて流し直し、失敗したら統合せずに理由と次の操作を残して blocked にするようにした。取り込むものが無く、記録済みの検証がそろって成功していれば流し直さない。登録項目の再開のコードは変えていない。テスト、日英のガイドと `source_hash`、`CHANGELOG.md`、個票も更新した。追加したテストと型検査は変更後に実行しておらず、親の検証で確かめる。

## 2. 変更ファイル

- `cli:CHANGELOG.md`: 変更
- `cli:docs/en/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/en/specdojo/guides/exec-outcome-guide.md`: 変更
- `cli:docs/ja/product/040-system-design/sysd-agent-settings.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-outcome-guide.md`: 変更
- `cli:src/exec/run/schedule-integrate.ts`: 変更
- `cli:src/exec/run/schedule-task.ts`: 変更
- `cli:tests/src/exec/pipeline-e2e-resume-integrate.integration.test.ts`: 変更
- `cli:tests/src/exec/product-commit-hooks.integration.test.ts`: 変更

## 3. 申し送り

- 前回の停止を runner が記帳した commit も、統合先の新しい commit に数える。このため通常の運用では、統合だけの再開のたびに親の検証が流れる。登録項目の再開と同じ判定にそろえた結果で、減らすなら両方の再開をまとめて変える別の項目にする。
- 取り込みの後、検証が終わる前に runner が落ちた場合と、人が作業場所へ統合先を手で取り込んだ場合は、次の再開で取り込むものが無く、検証は流れない。コードを読んだ限り、登録項目の再開も同じである。直すなら別の項目にする。
- executor の証跡が無いか run と合わないとき、統合だけの再開は取り込みの前に blocked で止まるようになった(親の検証を設定している場合)。今までは止まらなかった。
- 既存のテスト 1 件の期待を変えた。取り込んだ後の内容を検証し直すため、その検証が覆う commit の hook は流さない。今までは取り込んだら hook をすべて流していた。
- 親 runner が担う検証を、途中で手元でも 1 回ずつ実行した。`pipeline-e2e-resume-integrate.integration.test.ts` はテストを足す前の 4 件が通った。typecheck はテスト側の呼び出しの古さで 1 件落ち、直した後は再実行していない。どちらも親の検証の結果を正とする。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-C4YW` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                | exec branch                               | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------------------- | ----------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-C4YW` | `cli`      | `feature/business-flow-decisions` | `feature/revalidate-on-integration-retry` | merged    | not applicable | `5a209b07ebd6a03ddf7dde38f785983c79c64ff1` | 2027-01-02T01:07:22.049Z |
| `prj-0001:PJR-C4YW` | `vscode`   | `develop`                         | `feature/revalidate-on-integration-retry` | unchanged | not applicable | not applicable (no changes)                | 2027-01-02T01:07:22.049Z |

<!-- markdownlint-enable MD013 -->
