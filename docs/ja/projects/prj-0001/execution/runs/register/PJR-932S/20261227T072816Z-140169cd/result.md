---
specdojo:
  id: prj-0001:xer-pjr-932s-20261227t072816z-140169cd
  type: exec-result
  task_id: PJR-932S
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-932S/20261227T072816Z-140169cd/plan.md
  started_at: "2026-12-27T07:28:28.055Z"
  completed_at: "2026-12-27T07:46:08.554Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- update --files-only --apply-unmodified が新しく配るファイル（手元にも配布の記録にも無いファイル）を足し、brief と doctor がその不足を数えるようにした。消したファイルと「置かない」と記録したファイルは足さず、別の一覧に理由と戻し方を示す。日英の文書 3 組と翻訳元のハッシュ、個票を更新した。実物の 0.21.0 の CLI で init したリポジトリを使う確かめは executor の環境で流せず、同じ形を単体テストで確かめた。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/quick-start-guide.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-setup.md`: 変更
- `cli:docs/ja/specdojo/guides/quick-start-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-setup.md`: 変更
- `cli:src/doctor/doctor.ts`: 変更
- `cli:src/orchestrator/brief.ts`: 変更
- `cli:src/update/distributed-status.ts`: 変更
- `cli:src/update/run.ts`: 変更
- `cli:src/update/scaffold-drift.ts`: 変更
- `cli:tests/src/doctor/doctor.test.ts`: 変更
- `cli:tests/src/orchestrator/brief.test.ts`: 変更
- `cli:tests/src/update/run.test.ts`: 変更
- `cli:tests/src/update/scaffold-drift.test.ts`: 変更
- `cli:tests/src/update/new-distributed-files.test.ts`: 追加

## 3. 申し送り

- 実物の 0.21.0 の CLI で init したリポジトリ（claude と codex）を 0.22.0 の候補へ上げる確かめは流していない。executor の環境ではスクリプトの実行と npm への問い合わせが承認待ちで止まった。代わりに、今の templates から skill specdojo-commit-message を除いた原本で配った形を一時のリポジトリに作る単体テスト（cli:tests/src/update/new-distributed-files.test.ts）で、1 回の --apply-unmodified で skill 2 ファイルが入り brief の注意が消えることを確かめた。リリースの前に人が実物で 1 回確かめる。
- 記録の無い古いリポジトリでの扱い: 配布の記録（.specdojo/distributed-files.json）が無いときは、無いファイルをすべて新しく配るファイルとして扱い --apply-unmodified で足す。理由は、消したファイルと見分ける材料が無いこと、足しても既存を上書きせず変更ファイルの一覧に出ること、同じ実行で記録ができて次からは同じ扱いになり実行の回数で結果が変わらないこと。置かないファイルは対話の k で記録する。
- 変更履歴に書く事項（個票の対応結果「変更履歴に書く事項」にも記載）: Fixed: update --files-only --apply-unmodified が新しい版で新しく配るファイルを足す（0.22.0 では skill specdojo-commit-message）。Fixed: orchestrator brief の distributed-files の注意と doctor の distributed files が新しく配るファイルの不足を数える（内訳に new and not yet added が加わる）。Changed: update --files-only が、消したファイルと「置かない」と記録したファイルを足さないファイルの一覧として理由と戻し方とともに示す。Changed: 配布の記録が無いリポジトリでは無いファイルを新しく配るファイルとして扱う（以前は由来不明として一覧に残した）。
- 設定から生成して配るファイル（lefthook.yml の tools/・workflow・.devcontainer/）で新しく配るファイルは、--files-only では今までどおり候補にしない。devcontainer は scaffold の条件を既存のファイルから推し量るため、無いファイルを足すと選んでいない構成のファイルを足すおそれがある。必要なら別の項目で扱う。
- オーケストレーターの定義の正本（cli:.agents/specdojo-orchestrator.agent.md の 88 行目）は --apply-unmodified を「未編集の写しだけを更新する」と書いている。新しく配るファイルも足すことを書き足す案がある。写しの作り直しを伴うため、この項目では変えていない。
- 確かめ用のスクリプト tmp/pjr-932s/e2e.sh が project の worktree に残っている（削除が承認待ちで止まった）。tmp/ は commit の対象外。実物での確かめに使う場合は中身を読んでから流す。
- brief と doctor の文言が変わった: 「differ from ... or are missing」と内訳の「N new and not yet added」。brief の JSON の schema（caution の kind・command・count）は変えていない。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に validate:history-links script が無い）
- 人の確認が必要: `bash tmp/pjr-932s/e2e.sh`（実物の 0.21.0 の CLI で init したリポジトリを 0.22.0 の候補へ上げ、--apply-unmodified の 1 回で skill 2 ファイルが入り brief の注意が消えることを人が確かめる。executor の環境ではスクリプトの実行が承認待ちで止まった）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-932S` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch              | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-932S` | `cli`      | `feature/update-new-files-1227` | `exec/prj-0001-PJR-932S` | merged    | not applicable | `c733bad0adc9d040092070b603147efb55d0eb0d` | 2026-12-27T07:46:45.172Z |
| `prj-0001:PJR-932S` | `vscode`   | `develop`                       | `exec/prj-0001-PJR-932S` | unchanged | not applicable | not applicable (no changes)                | 2026-12-27T07:46:45.172Z |

<!-- markdownlint-enable MD013 -->
