---
specdojo:
  id: prj-0001:xer-pjr-0ey5-20261217t212854z-e8185b5c
  type: exec-result
  task_id: PJR-0EY5
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-0EY5/20261217T212854Z-e8185b5c/plan.md
  started_at: "2026-12-17T21:32:20.396Z"
  completed_at: "2026-12-17T21:41:46.587Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- `grade run` の評価者が agy のとき、`gradeAgentReadRoots` が返す宣言済みリポジトリだけを `agent launch --reference-dir` で読み取り専用として渡すようにした。宣言していない場所は agy を起動せずエラーで止める。テスト・文書・個票も更新した。型検査・lint・テストは executor では実行しておらず、親の検証に委ねる。

## 2. 変更ファイル

- `cli:docs/ja/product/040-system-design/sysd-antigravity-agent-settings.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference.md`: 変更
- `cli:src/agent/agent.ts`: 変更
- `cli:src/commands/agent.ts`: 変更
- `cli:src/exec/agent-plan.ts`: 変更
- `cli:src/exec/agent-read-roots.ts`: 変更
- `cli:tests/src/exec/antigravity-session.integration.test.ts`: 変更
- `cli:tests/src/exec/antigravity-session.test.ts`: 変更
- `cli:tests/src/grade/repo-worktree-paths.test.ts`: 変更

## 3. 申し送り

- 実際の agy での採点は未確認。統合の後に、オーケストレーターが `mode: review` の agy の評価者で、宣言したリポジトリの 1 文書を `grade run` で採点して確かめる。起動コマンドは PATH の `specdojo` を呼ぶため、この変更を含む版を使う（古い版では `--reference-dir` が未知のオプションとして失敗する）。
- 制約: `agy` を直接呼ぶ独自の起動コマンドには読み取りの場所を渡さない（動作は今までと同じ）。評価者に `mode: edit` の member を指定した場合、`write_file` は拒むが、edit の役割が許す `command(*)` 経由の書き込みは止めきれない。
- CHANGELOG に書く事項（修正）: `grade run` の評価者に Antigravity（`agy`）を指定したとき、`repos` で宣言したリポジトリの文書を読めずに評価が止まる問題を直した。宣言したリポジトリだけを読み取り専用で渡す。
- CHANGELOG に書く事項（追加）: `agent launch` に `--reference-dir &lt;path&gt;` と `--project &lt;project-id&gt;` を追加した。宣言していない場所を渡すと、起動せずエラーで止まる。
- project の worktree の `tmp/edit.py` に、使わなかった編集用スクリプトが残っている（削除の実行が許可されなかった）。`tmp/` は commit の対象外で、消してよい。
- 適用外の検証: `npm run validate:history-links`（project のリポジトリの `package.json` に `validate:history-links` script がない）
- 人の確認が必要: `specdojo grade run --target kata --path &lt;宣言したリポジトリの文書&gt; --run-id &lt;run-id&gt; --by &lt;agy の review executor&gt;`（実際の agy は認証と使用枠を使うため、統合の後にオーケストレーターが 1 文書で確かめる）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-0EY5` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                      | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-0EY5` | `cli`      | `feature/prj-0001/grade-agy-read-roots` | `exec/prj-0001-PJR-0EY5` | merged    | not applicable | `8aaa039b2df3274a5651b790684752f277a04c7e` | 2026-12-17T21:49:37.630Z |
| `prj-0001:PJR-0EY5` | `vscode`   | `develop`                               | `exec/prj-0001-PJR-0EY5` | unchanged | not applicable | not applicable (no changes)                | 2026-12-17T21:49:37.630Z |

<!-- markdownlint-enable MD013 -->
