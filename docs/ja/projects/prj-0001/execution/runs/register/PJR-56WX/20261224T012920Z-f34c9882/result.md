---
specdojo:
  id: prj-0001:xer-pjr-56wx-20261224t012920z-f34c9882
  type: exec-result
  task_id: PJR-56WX
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-56WX/20261224T012920Z-f34c9882/plan.md
  started_at: "2026-12-24T01:29:32.110Z"
  completed_at: "2026-12-24T01:53:09.415Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- PJR-B2GB の 10 件を仕分け、9 件を直し、F19 は警告と誤りの文までを直した。再現するテストを先に足し、直した後に関係するテスト 1,773 件と型検査が通った。日英のリファレンス、更新の道具の README、個票を更新した。F19 の残りは方針が要るため、個票に選択肢とお勧めを書いた。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-setup.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-setup.md`: 変更
- `cli:packages/update/README.md`: 変更
- `cli:packages/update/src/run.js`: 変更
- `cli:src/devcontainer/host-script.ts`: 変更
- `cli:src/devcontainer/messages/en.ts`: 変更
- `cli:src/devcontainer/messages/ja.ts`: 変更
- `cli:src/devcontainer/scaffold.ts`: 変更
- `cli:src/doctor/doctor.ts`: 変更
- `cli:src/init/environment.ts`: 変更
- `cli:src/init/init.ts`: 変更
- `cli:src/orchestrator/launch.ts`: 変更
- `cli:src/shared/markdownlint-config.ts`: 変更
- `cli:src/shared/markdownlint-scaffold.ts`: 変更
- `cli:src/shared/messages/en.ts`: 変更
- `cli:src/shared/messages/ja.ts`: 変更
- `cli:src/shared/provider-scaffold.ts`: 変更
- `cli:src/shared/specdojo-config-commands.ts`: 変更
- `cli:src/shared/specdojo-config.ts`: 変更
- `cli:src/shared/specdojo-gitignore.ts`: 変更
- `cli:src/update/generated-drift.ts`: 変更
- `cli:src/update/run.ts`: 変更
- `cli:templates/host/local-tmux.sh`: 変更
- `cli:templates/lefthook/tools/specdojo-pre-commit.mjs`: 変更
- `cli:tests/fixtures/shared-locale/ja-config.snap`: 変更
- `cli:tests/src/doctor/doctor.test.ts`: 変更
- `cli:tests/src/init/init-first-run.integration.test.ts`: 変更
- `cli:tests/src/init/init-isolation.test.ts`: 変更
- `cli:tests/src/shared/lefthook-scaffold.test.ts`: 変更
- `cli:tests/templates/lefthook/tools/specdojo-pre-commit.integration.test.ts`: 変更
- `cli:src/shared/agent-cli.ts`: 追加
- `cli:src/shared/host-scripts.ts`: 追加
- `cli:tests/packages/update/split-layout.test.ts`: 追加
- `cli:tests/src/devcontainer/extensions-json.test.ts`: 追加
- `cli:tests/src/init/host-scripts.test.ts`: 追加
- `cli:tests/src/orchestrator/launch-missing-cli.test.ts`: 追加
- `cli:tests/src/shared/config-setup-guidance.integration.test.ts`: 追加
- `cli:tests/src/update/host-scripts-drift.test.ts`: 追加

## 3. 申し送り

- eslint と文書のテスト（`test:docs`）は流していない。親の検証に任せる。
- F19 の残り（設定と `package.json` を別のディレクトリに置く構成への対応）は方針が要る。個票に 3 案を書いた。お勧めは案 A（対応しない構成とし、警告で知らせる）。
- `doctor` は、`orchestrator launch` の script が使う provider の CLI がすべて無いと、別の CLI があっても終了コード 1 で終わるようになった。CHANGELOG に書く事項は個票の対応結果にある。
- Windows での動きは、差し替えた環境の単体テストだけで確かめた。Windows で CLI が無いときの `orchestrator launch` は `cmd.exe` の文が出るため、今回の案内は出ない。
- このリポジトリに配ってある `tools/specdojo-pre-commit.mjs` と `.specdojo/host/` のスクリプトは変えていない。0.20.0 を入れた後に `npx specdojo update --files-only` で更新する。
- 以前の版が作った `.specdojo/host/` のスクリプトは配布の記録に無いため、最初の比較では「由来の分からない」と出る。
- `@specdojo/update` の画面は英語だけで言語ごとの表を持たないため、`WARN` も英語だけにした。効くのは、この道具の版を上げて公開した後。
- `doctor` には英語だけの既存の文が残る（agent CLI も script も無いときの案内、Docker の案内など）。監査の指摘の外なので変えていない。
- 日本語のリファレンスを統合のときに直した場合は、英語版の `source_hash` を取り直す。
- 個票のリンク記法の検査は、`validate:history-links` の script がこのリポジトリに無く、流せなかった。個票に Markdown リンクは書いていない。
- リポジトリ内に一時ファイルは作っていない。`/tmp` はテストが使うが、残りの有無は権限が無く確かめられなかった。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-56WX` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-56WX` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-56WX` | merged    | not applicable | `cd67cbd1f5342bbe2309b24b2ff01467636abe7c` | 2026-12-24T01:53:53.246Z |
| `prj-0001:PJR-56WX` | `vscode`   | `develop`              | `exec/prj-0001-PJR-56WX` | unchanged | not applicable | not applicable (no changes)                | 2026-12-24T01:53:53.246Z |

<!-- markdownlint-enable MD013 -->
