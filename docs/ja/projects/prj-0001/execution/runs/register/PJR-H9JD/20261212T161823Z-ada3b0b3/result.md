---
specdojo:
  id: prj-0001:xer-pjr-h9jd-20261212t161823z-ada3b0b3
  type: exec-result
  task_id: PJR-H9JD
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-H9JD/20261212T161823Z-ada3b0b3/plan.md
  started_at: "2026-12-12T16:18:32.988Z"
  completed_at: "2026-12-12T16:43:36.192Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- PJR-H9JD の受信箱を実装した。cli に add event の `origin_project` と event の action triage を足し、register build は generated/pjr-inbox.md（よその project から来た未仕分けの open の項目）を作る。register triage は仕分けを記録し、受信箱に無い項目と二重の仕分けを拒否する。orchestrator inbox-triage は読み取り専用の agent を非対話で起こし（--max-items・--dry-run あり、routine の action.kind: specdojo から起動可）、question・handoff の起票と優先度の案だけを記帳する。autopilot・状態遷移・priority・成果物と src の変更を含む案と、作業ツリーを変えた実行は拒否する。配布する routine の例（enabled: false）、登録簿運用ガイドとコマンドリファレンスの説明、単体テストを足し、個票の作業内容と対応結果を記入した。実際の agent を起こす確かめ（作業内容の 5）はオーケストレーターに残した。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/register-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/pjr-rulebook.md`: 変更
- `cli:docs/ja/specdojo/templates/pjr-index-template.md`: 変更
- `cli:docs/specdojo/schemas/v1/register-events.schema.yaml`: 変更
- `cli:src/commands/orchestrator.ts`: 変更
- `cli:src/register/create-commands.ts`: 変更
- `cli:src/register/cross-project.ts`: 変更
- `cli:src/register/events.ts`: 変更
- `cli:src/register/external-project.ts`: 変更
- `cli:src/register/register.ts`: 変更
- `cli:src/register/views.ts`: 変更
- `cli:tests/src/register/register.test.ts`: 変更
- `cli:docs/ja/specdojo/templates/pjr-inbox-template.md`: 追加
- `cli:src/commands/orchestrator-inbox-triage.ts`: 追加
- `cli:src/orchestrator/inbox-triage.ts`: 追加
- `cli:src/register/inbox.ts`: 追加
- `cli:src/register/triage-command.ts`: 追加
- `cli:templates/routines/rtn-orchestrator-inbox-triage.yaml`: 追加
- `cli:tests/src/orchestrator/inbox-triage.test.ts`: 追加
- `cli:tests/src/register/inbox.test.ts`: 追加

## 3. 申し送り

- 作業内容の 5（実物での確かめと close）は open のまま。executor は実際の agent を起こせない（利用枠と名簿の agent が要る）。名簿の読み取り専用の agent を決めた後、受信箱に項目がある状態で `orchestrator inbox-triage --dry-run`、続けて 1 件だけの実行で、question・handoff の起票、個票の仕分けの 1 行、受信箱から外れることを確かめてから close する。
- 保護された設定の案（ファイルは変えていない）: 名簿 `.specdojo/agent-members.yaml` に、仕分けに使う読み取り専用の agent（`mode: review`）が要る。既存の review の agent をそのまま `--by` に使えるが、受け手のオーケストレーターの名前と権限は PJR-9C2B の後続の decision で決める。exec-defaults に足すものは無い（既定の agent を設定で持たせる場合は `watch.diagnosis.by` と同じ形の `inbox.triage.by` を足す案がある）。prj-0001 で使う場合は、`templates/routines/rtn-orchestrator-inbox-triage.yaml` を routines へ写し、`--by` を置き換えて、有効にするかを人が決める。
- `MINIMUM_EXTERNAL_ORIGIN_VERSION`（`cli:src/register/external-project.ts`）は、この変更を含む次の版を 0.17.0 と仮定した。版の番号が違う場合は合わせる。外部の project からの起票で起票元が残るのは、受け手の SpecDojo がその版になってから。
- event の action `triage` と `origin_project` は、この変更より前の SpecDojo では未知の値として event の検証に落ちる。古い版で prj-0001 の event を読む場所があれば、版を揃えてから使う。
- 英語の文書（`docs/en/specdojo` の pjr-rulebook・pjr-index-template・登録簿運用ガイド・コマンドリファレンス）は直しておらず、英語の受信箱の template も無い。登録簿の template は日本語版に固定されているため生成には影響しないが、翻訳は古くなる。
- CHANGELOG に書く事項（個票の対応結果 5.6 にも記載）: 区分 Added。文案: project 間の受信箱を足した。`register add --project &lt;別の project&gt;` は起票元を add event の `origin_project` に残し、`register build` はよその project から来た未仕分けの `open` の項目を `generated/pjr-inbox.md` に一覧する。`orchestrator inbox-triage` は読み取り専用の agent を非対話で起こし、question・handoff の起票と優先度の案だけを記帳する（autopilot・状態遷移・成果物と `src` の変更は拒否する）。仕分けは `register triage` で個票の入力と `triage` event に残り、同じ項目を二重に仕分けない。配布物に routine の例 `templates/routines/rtn-orchestrator-inbox-triage.yaml`（既定 `enabled: false`）を足した（PJR-H9JD）。
- 適用外の検証: `npm run validate:history-links`（package.json に validate:history-links のスクリプトが無い）
- 人の確認が必要: `specdojo orchestrator inbox-triage --project prj-0001 --by &lt;review-agent&gt; --max-items 1`（実際の agent を起こしての確かめ。agent の利用枠と、名簿の読み取り専用の agent の決定が要る。オーケストレーターが作業内容の 5 で行う）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-H9JD` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch           | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-H9JD` | `cli`      | `feature/orchestrator-inbox` | `exec/prj-0001-PJR-H9JD` | merged    | not applicable | `3c0e6315cbb9fbbcdda0fee8f8e858829bfafc8a` | 2026-12-12T16:50:37.856Z |
| `prj-0001:PJR-H9JD` | `vscode`   | `develop`                    | `exec/prj-0001-PJR-H9JD` | unchanged | not applicable | not applicable (no changes)                | 2026-12-12T16:50:37.856Z |

<!-- markdownlint-enable MD013 -->
