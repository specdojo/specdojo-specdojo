---
specdojo:
  id: prj-0001:xer-pjr-q8wc-20261229t025446z-8d442f18
  type: exec-result
  task_id: PJR-Q8WC
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-Q8WC/20261229T025446Z-8d442f18/plan.md
  started_at: "2026-12-29T02:55:02.076Z"
  completed_at: "2026-12-29T03:35:57.922Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- in-place の `--register-commit` の commit の前に、範囲の外の変更と `ready` への昇格を確かめて止める守りを足し、`G-07`・`G-11`・`G-12` の機構名を標準エラーと申し送りでそろえ、job の親が止めた理由を job run の記録に残すようにした。テスト・ガイドとリファレンス（日英、翻訳元のハッシュ）・個票の対応結果を更新した。型検査・lint・テストは親の検証に任せ、足したテストも executor では流していない。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/en/specdojo/guides/register-operation-guide.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-exec.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/register-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-exec.md`: 変更
- `cli:src/exec/messages/en.ts`: 変更
- `cli:src/exec/messages/ja.ts`: 変更
- `cli:src/exec/protection-handoff.ts`: 変更
- `cli:src/exec/run/agent.ts`: 変更
- `cli:src/exec/run/job.ts`: 変更
- `cli:src/exec/run/register-core.ts`: 変更
- `cli:src/exec/watch-scan-classify.ts`: 変更
- `cli:src/exec/worktree-ops-commit.ts`: 変更
- `cli:src/exec/worktree-ops.ts`: 変更
- `cli:src/job/job.ts`: 変更
- `cli:tests/src/exec/pipeline-e2e-resume-integrate.integration.test.ts`: 変更
- `cli:tests/src/exec/protection-handoff.test.ts`: 変更
- `cli:tests/src/exec/watch-scan-classify.test.ts`: 変更
- `cli:tests/src/exec/worktree-ops.integration.test.ts`: 変更
- `cli:src/exec/run/register-inplace-guards.ts`: 追加
- `cli:tests/src/exec/review-product-write.integration.test.ts`: 追加
- `cli:tests/src/exec/run/register-inplace-guards.integration.test.ts`: 追加
- `cli:tests/src/job/run-stop.test.ts`: 追加

## 3. 申し送り

- 決めた機構名: `G-11` は `commit-scope`（申し送りの `agent-commit-scope` から改名。標準エラーの行は worktree が `commit-scope: integration blocked; paths=...; N non-target changes (worktree kept)`、in-place が `commit-scope: commit blocked; paths=...; N non-target changes (left in the working tree)`。行の先頭は変えていない）、`G-12` は `ready-promotion`、`G-07` は `review-product-write`。job の親は既存の `agent-git-state-write` のまま。
- 仕様・設計で直すべき行（この項目では変えていない。個票の対応結果の表に全件）: `sf-execution-guard` の「止めたときの表示と記録」（`G-07`・`G-12` の機構名、`G-11` の標準エラーの形、job の親の記録先）、「守りの一覧」の `G-11`・`G-12` の確かめる時点（in-place で runner が commit する経路）、「前提条件と事後条件」の適用範囲、「入出力」、`V-06`・`V-09`・`V-11`、未決事項 `Q-02`・`Q-03`。`sysd-execution-security` の「設計方針・採用理由」「責務分担・境界」「全体構成・主要フロー」「守りごとの設計」の `G-11`・`G-12`、対応表の `nfr-sec-010`・`nfr-sec-013`・`nfr-sec-017`、「仕様・要件との照合と案」の食い違い 2〜5 と `Q-02`・`Q-04`、「残る弱点」、「未決事項」の機構名の行。
- CHANGELOG に書く事項（`CHANGELOG.md` は変えていない。0.23.0）: 追加 = in-place の `--register-commit` の commit の前に、範囲の外の変更（`commit-scope:`）と `ready` への昇格（`ready-promotion:`）を確かめて止める。`ready` への昇格と review の段による product の変更で止めたとき、申し送りに自動で残す。job の親が設定の変化で止めた理由を `job-run.json` の最後の試行の `reason` に残す。変更 = 範囲の外の変更で止めた行を標準エラーにも出し、申し送りの機構名を `agent-commit-scope` から `commit-scope` に変えた。`ready` への昇格と review の段の停止の文を、機構名で始まる形に変えた（前の文を読む道具に影響する）。
- `_ASSUMPTION_:` job の親の理由は、job run の記録に新しい項目を足さず、最後の試行の `reason` に足した。`job-run.schema.yaml` が最上位の追加の項目を受け付けず、schema とデータモデルの文書の変更が要るため。専用の項目が要るなら別の項目で決める。子が記録を作る前に止まったときは標準エラーだけに残る。
- `_ASSUMPTION_:` in-place の範囲の確かめは、worktree の commit が黙って外すパス（`tmp/`・手元の実行記録・`.specdojo/doc-index.json` など）を判定しない。in-place の commit がこれらを含めるかどうかは変えていない。
- 残る範囲: in-place の commit の前に保護対象の再検査（`G-10`）は足していない。確かめるのは project のリポジトリだけ。起動の前から変更のあったパスへ agent が重ねた変更は、commit されず確かめもしない（runner が管理する個票の `ready` への昇格だけは確かめる）。`G-14`（食い違い 6）は標準エラーだけのまま。
- 次の作業の案: 見張りに `ready-promotion`・`review-product-write` の分類は足していない。要るなら別の項目で足す。
- 足したテスト（統合 9 件、単体 7 件）と、文に合わせて直した既存のテスト（`worktree-ops.integration.test.ts`・`pipeline-e2e-resume-integrate.integration.test.ts`）は executor では流していない。標準エラーに 1 行増えたため、標準エラーの中身を厳密に比べる既存のテストがあれば親の検証で落ちる可能性がある。
- 適用外の検証: `npm run validate:history-links`（変更した履歴蓄積ファイル（個票）は project リポジトリにあり、その `package.json` に `validate:history-links` の script が無い。個票には Markdown リンクを書かず、wikilink とパス表記だけにした）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-Q8WC` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                         | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ----------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-Q8WC` | `cli`      | `feature/next-0230` | `feature/fill-execution-guard-gaps` | merged    | not applicable | `51b5f379e83a91f5fb4c9dc9b66f52b14dd3a6c4` | 2026-12-29T03:36:28.341Z |
| `prj-0001:PJR-Q8WC` | `vscode`   | `develop`           | `feature/fill-execution-guard-gaps` | unchanged | not applicable | not applicable (no changes)                | 2026-12-29T03:36:28.341Z |

<!-- markdownlint-enable MD013 -->
