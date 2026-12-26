---
specdojo:
  id: prj-0001:xer-pjr-k609-20261226t071333z-ce53ce14
  type: exec-result
  task_id: PJR-K609
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-K609/20261226T071333Z-ce53ce14/plan.md
  started_at: "2026-12-26T07:13:44.424Z"
  completed_at: "2026-12-26T08:36:33.685Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- `grade run` が agent の起動前に、評価役と文書を書いた agent（exec の実行記録の executor）を照合するようにした。名簿の同じ agent（別名を含む）なら警告して評価結果の `editor_match` に残し、exec-defaults の `run.grade_same_agent: stop` では評価を始めずに終了コード 1 で終わる。モデルだけの一致・人・書いた主体が分からない文書は照合しない。cli の実装・schema・テストと、BAC-08・仕様 2 件・リファレンスとガイド（日英、翻訳元のハッシュを更新）、個票を直した。型検査・lint・テストは executor では実行しておらず、親の検証で確かめる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-grade.md`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/cdsd-execution.md`: 変更
- `cli:docs/ja/product/010-business-specs/030-business-model/bps-deliverable-evaluation.md`: 変更
- `cli:docs/ja/product/050-business-acceptance-criteria/bac-task-completion.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-grade.md`: 変更
- `cli:docs/specdojo/schemas/v1/exec-defaults.schema.yaml`: 変更
- `cli:docs/specdojo/schemas/v1/grade-result.schema.yaml`: 変更
- `cli:src/commands/cli-program.ts`: 変更
- `cli:src/exec/agent-config.ts`: 変更
- `cli:src/exec/grade-worktree.ts`: 変更
- `cli:src/grade/apply.ts`: 変更
- `cli:src/grade/run.ts`: 変更
- `cli:src/shared/agent-plan.ts`: 変更
- `cli:src/shared/grade-result.ts`: 変更
- `cli:tests/src/exec/agent-config.test.ts`: 変更
- `cli:src/grade/editor.ts`: 追加
- `cli:tests/src/grade/editor-match.test.ts`: 追加

## 3. 申し送り

- 完了条件の「変えた範囲のテスト・型検査を流す」は、pipeline の取り決め（親の検証と同じコマンドとその対象限定版を executor で実行しない）に従い実行していない。新しいテスト `cli:tests/src/grade/editor-match.test.ts` と `cli:tests/src/exec/agent-config.test.ts` の追加分、および型検査は、親の検証（`cli:typecheck`・`cli:test-unit`・`cli:lint-ts`）で初めて確かめられる。
- 判断（記録元）: 文書の frontmatter にも評価結果にも書いた主体の欄がなく、プロダクト側の commit にも agent 名が残らないため、書いた主体は `&lt;execution_path&gt;/runs/` の executor の evidence（`evidence.json` の `stage.actor` と `attempt_changes` / `changes`）のうち、その文書を最後に変更して成功した記録から引く。実行記録に残らない手作業の編集は分からず、agent の編集の後に人が直した文書は記録上の最後の agent と照合する（リファレンスと BAC-08 の確認状況に制約として書いた）。
- 判断（設定）: 設定は exec-defaults の `run.grade_same_agent`（`warn` / `stop`、省略時 `warn`）。保護された設定の変更は不要。評価を始めない project にする場合だけ、`.specdojo/exec-defaults.yaml` の `run` に `grade_same_agent: stop` を足す（PO の判断）。
- 判断（`stop` の範囲）: 並列の評価では文書ごとの評価役が実行中に決まるため、評価役（`--fallback-by` を含む）のいずれかが一致する文書が 1 件でもあれば run 全体を始めず、run の状態も書かない。`--dry-run` は一致を表示するだけで止まらない。`grade apply` 単体には照合を入れていない。
- CHANGELOG に書く事項（区分 Added）: `grade run` が、評価役と文書を書いた agent（exec の実行記録の executor）を評価の前に照合する。名簿の同じ agent（別名を含む）なら警告し、評価結果の `editor_match` に残す。`.specdojo/exec-defaults.yaml` の `run.grade_same_agent: stop` で評価を始めずに終わる。省略時は `warn`（PJR-K609）。
- `bac-task-completion` の BAC-08 を「確認済み」にし、留保の一覧と追跡先から BAC-08・PJR-FC8T・PJR-K609 を外した。同じ留保の行を PJR-7TJR・PJR-NM1Q の実行が直す場合、統合で衝突しうる。BAC-08 の根拠の `bps-deliverable-evaluation`（前提条件・`E-01`・受入観点）と `cdsd-execution`（評価結果・留保）も決定に合わせて直した。`status` は変えていない。
- 残課題: review の前の grade は、`stop` で止まっても 3 回まで試す（agent は起動しない）。やり直さない終了コードを分けるかは、`stop` を使う project が出たときに決める。
- 既定の構成では評価役は review executor、書いた agent は edit executor で名簿の別の agent のため一致しない。一致するのは `--by` で書いた agent を指定したときである。
- 作業用の `tmp/k609/`（schema の検証の見本 3 件）は削除のコマンドが許可されず残した。commit の対象外で、削除してよい。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に `validate:history-links` script がない。個票には Markdown リンクを書かず wikilink だけを使った）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-K609` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch         | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | -------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-K609` | `cli`      | `feature/completion-rules` | `exec/prj-0001-PJR-K609` | merged    | not applicable | `ddd41811b8107540e039665dab49eaff23fa2dc1` | 2026-12-26T08:36:56.889Z |
| `prj-0001:PJR-K609` | `vscode`   | `develop`                  | `exec/prj-0001-PJR-K609` | unchanged | not applicable | not applicable (no changes)                | 2026-12-26T08:36:56.889Z |

<!-- markdownlint-enable MD013 -->
