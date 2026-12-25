---
specdojo:
  id: prj-0001:xer-pjr-0sqj-20261225t225132z-c1ee1d12
  type: exec-result
  task_id: PJR-0SQJ
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-0SQJ/20261225T225132Z-c1ee1d12/plan.md
  started_at: "2026-12-25T22:51:44.647Z"
  completed_at: "2026-12-25T23:08:03.343Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- publish.mjs に develop の先頭の ci・Onboarding の関門を足し、文書サイトの公開と日英の案内 URL の確認を npm の承認の前へ移した。check:release に翻訳の鮮度の検査を足し、テストと CONTRIBUTING.md をそろえた。変えたテスト 2 ファイル 95 件は成功。check:release の実走は sandbox で流せず、人の確認が要る。

## 2. 変更ファイル

- `cli:CONTRIBUTING.md`: 変更
- `cli:tests/tools/release-publish.test.ts`: 変更
- `cli:tests/tools/run-checks-parallel.test.ts`: 変更
- `cli:tools/release/publish.d.mts`: 変更
- `cli:tools/release/publish.mjs`: 変更
- `cli:tools/run-checks-parallel.mjs`: 変更

## 3. 申し送り

- 保護された設定の案 1（`package.json`）: `check:release` を `node tools/run-checks-parallel.mjs --test --release --max-workers 4` にして `--release` を明示する。今のままでも `npm_lifecycle_event` の判定で検査は効く。反映した後は、その判定を外せる。
- 保護された設定の案 2（`.github/workflows/onboarding.yml`）: 英語の指定の組 `english`（ubuntu-latest）を足す。`npx specdojo init --yes --no-tmux --kata-locale en` の後に `.specdojo/specdojo.config.json` の `output_locale` が `en` であること、`doctor`、`register add`、`exec validate --records-only` を確かめる。差分は個票の「保護された設定の変更の案」にある。実際の runner では流していないため、設定ファイルの字下げに合わせた `grep` の文字列は入れるときに確かめる。
- 保護された設定の案 3（`.github/workflows/onboarding.yml`）: `workflow_dispatch` に入力 `scope`（`all` / `windows-unit`）を足し、`windows-unit` のときは `onboarding` の job と Windows の導入の確かめを省いて単体テストだけを流す。`gh workflow run onboarding.yml --ref feature/&lt;topic&gt; -f scope=windows-unit` で feature ブランチに流せる。差分は個票にある。
- CHANGELOG に書く事項（区分: 変更）: (1) リリースの道具 `tools/release/publish.mjs` が、PR へ進む前に統合ブランチの先頭の commit の `ci` と `Onboarding` の成功を確かめ、失敗・取り消し・未完了なら止まるようにしました。文書サイトの公開の成功と、CLI が案内する日本語・英語のページが開けることを確かめてから npm の承認へ進みます（PJR-0SQJ）。(2) `npm run check:release` が、原文より古い翻訳があると失敗するようにしました（PJR-0SQJ）。`CHANGELOG.md` は変えていない。
- `npm run check:release` の実走は executor の sandbox で `node`・`tsx` の起動が許されず流せていない。今の `develop` に古い翻訳があればこの検査で落ちるため、リリースの前に人が流して確かめる。
- `_ASSUMPTION_:` リリースは `develop` からしか出さない。関門を飛ばす指定は作っていないため、`--develop-branch` でほかの名前のブランチから出すと、そのブランチで `ci` と `Onboarding` が動かず止まる。ほかのブランチから出す必要が出たら、指定を足すかを決める。
- 関門が数えるのは push で動いた実行だけで、手動の実行（`workflow_dispatch`）は数えない。Onboarding が一時的に落ちたときは GitHub で流し直せば、最も新しい実行を見て通る。
- 案内の URL の確認は、転送を辿って 200 が返ることだけを見る。ページの中身が新しい版かどうかは見ていない。
- 変更ファイル: `cli:tools/release/publish.mjs`、`cli:tools/release/publish.d.mts`、`cli:tools/run-checks-parallel.mjs`、`cli:tests/tools/release-publish.test.ts`、`cli:tests/tools/run-checks-parallel.test.ts`、`cli:CONTRIBUTING.md`、`docs/ja/projects/prj-0001/controls/project-register/pjr-0sqj-release-gates.md`。英訳のある文書は変えておらず、翻訳元のハッシュの更新は無い。
- 適用外の検証: `npm run validate:history-links`（project の `package.json` に `validate:history-links` の script が無い。個票には Markdown リンクを書かず、wikilink とインラインコードだけを使った）
- 人の確認が必要: `npm run check:release (in cli)`（sandbox で `node`・`tsx` の起動が許されず流せない。リリースの前に人が流し、古い翻訳で落ちないことを確かめる）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-0SQJ` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch      | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ----------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-0SQJ` | `cli`      | `feature/day-1226-code` | `exec/prj-0001-PJR-0SQJ` | merged    | not applicable | `3637059eb2f5d65d93760f29fd93048f626c6576` | 2026-12-25T23:08:49.962Z |
| `prj-0001:PJR-0SQJ` | `vscode`   | `develop`               | `exec/prj-0001-PJR-0SQJ` | unchanged | not applicable | not applicable (no changes)                | 2026-12-25T23:08:49.962Z |

<!-- markdownlint-enable MD013 -->
