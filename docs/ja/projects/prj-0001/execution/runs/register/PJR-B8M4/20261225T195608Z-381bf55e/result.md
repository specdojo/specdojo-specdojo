---
specdojo:
  id: prj-0001:xer-pjr-b8m4-20261225t195608z-381bf55e
  type: exec-result
  task_id: PJR-B8M4
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-B8M4/20261225T195608Z-381bf55e/plan.md
  started_at: "2026-12-25T19:56:17.644Z"
  completed_at: "2026-12-25T20:07:41.282Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 「残す」記録の `source_sha256` を、作業フォルダに依らない固定の名前で描画した中身から計算するように直した。前の版の記録は、記録したときと同じ名前のフォルダで有効なまま。テストを追加し、コマンドリファレンス（日本語・英語）と個票を更新した。追加したテストは executor では未実行で、合否は親 runner の検証で確かめる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference-setup.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-setup.md`: 変更
- `cli:src/devcontainer/scaffold.ts`: 変更
- `cli:src/shared/distributed-files.ts`: 変更
- `cli:src/update/generated-drift.ts`: 変更
- `cli:src/update/run.ts`: 変更
- `cli:src/update/scaffold-drift.ts`: 変更
- `cli:tests/src/update/generated-drift.test.ts`: 変更
- `cli:tests/src/update/run.test.ts`: 変更

## 3. 申し送り

- `CHANGELOG.md` の `[Unreleased]` の「修正」への文案: 「`update --files-only` で「残す」と記録した `.devcontainer/` のファイルが、フォルダ名の違う clone や worktree で「source changed」と扱われ、見直しの注意が出る問題を直しました。前の版の記録は、記録したときと同じ名前のフォルダでそのまま有効です。ほかの名前のフォルダでも有効にするには、`npx specdojo update --files-only` で記録し直してください（PJR-B8M4）。」
- 前の版の計算で付けた記録は、名前の違うフォルダでは今までどおり注意が出る。一度記録し直せば、以後はどのフォルダでも有効になる。
- 新しい計算の記録を 0.21.0 以前の版で読むと「source changed」の注意が出る。同じリポジトリを使う環境の版をそろえる。
- 手を加えていない `devcontainer.json`（`files` の記録）も、名前の違うフォルダでは描画の結果と違うため差分の候補に出る。本項目の範囲外なので変えていない。直すかは別に決める。
- 追加したテストは executor の環境では実行していない。親 runner の `cli:test-unit` と `cli:typecheck` の結果で完了条件 1〜4 を確かめる。
- 使い捨ての `tmp/edit-b8m4.mjs` は、削除に承認が必要で消せなかった。commit の対象外だが、worktree を片付けるときに消す。
- 適用外の検証: `npm run validate:history-links`（project の package.json に `validate:history-links` script がない。個票の参照は wikilink とインラインコードだけで書いた）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-B8M4` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch        | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-B8M4` | `cli`      | `feature/night-1226-code` | `exec/prj-0001-PJR-B8M4` | merged    | not applicable | `7eb6e5724b36498800628d468946a93b37c2e4ab` | 2026-12-25T20:08:22.198Z |
| `prj-0001:PJR-B8M4` | `vscode`   | `develop`                 | `exec/prj-0001-PJR-B8M4` | unchanged | not applicable | not applicable (no changes)                | 2026-12-25T20:08:22.198Z |

<!-- markdownlint-enable MD013 -->
