---
specdojo:
  id: prj-0001:xer-pjr-0etk-20261225t223527z-6a5fea2e
  type: exec-result
  task_id: PJR-0ETK
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-0ETK/20261225T223527Z-6a5fea2e/plan.md
  started_at: "2026-12-25T22:35:37.793Z"
  completed_at: "2026-12-25T22:54:11.066Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- `SPECDOJO_AGENT_ROLE` がある環境で、CLI の入口が通す一覧に無いコマンドを拒み、specdojo git が読み取りだけを通すようにした。拒む場合と通す場合のテスト、コマンドリファレンス（日英、翻訳元ハッシュ更新）、個票の対応結果を記入した。変えた範囲の単体テストは通過し、型検査・lint・全件のテストは親の検証で確かめる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:src/commands/cli-program.ts`: 変更
- `cli:src/git/git.ts`: 変更
- `cli:src/shared/agent-role.ts`: 変更
- `cli:tests/setup/git-environment.ts`: 変更
- `cli:tests/src/git/git.test.ts`: 変更
- `cli:tests/src/commands/agent-role-guard.test.ts`: 追加

## 3. 申し送り

- CHANGELOG に書く事項（区分: Changed）: executor・reporter の環境（`SPECDOJO_AGENT_ROLE` がある環境）では、CLI は読み取りと検査のコマンドだけを通し、登録簿の起票と状態遷移、exec の実行と記帳、設定の書き出し、push などを入口で拒むようにした。`specdojo git` は同じ環境で読み取りだけを通し、書き込みのコマンドと `-C`・`-c`・`--git-dir`・`--work-tree` などの指定を拒む。人とオーケストレーターの操作は変わらない。
- 保護された設定の変更は要らない。executor の権限設定（`.specdojo/claude/settings.edit.json` の `Bash(specdojo *)` の許可）はそのままで、拒否は CLI が行う。
- 選んだ形: 新しいコマンドは既定で拒む（通す一覧 `agentAllowedCommands` は `cli:src/shared/agent-role.ts`）。足し忘れても穴にならず、害は読み取りのコマンドが agent から使えないことだけ。拒むコマンドは `--dry-run` 付きでも拒み、`exec plan` も拒む側にした。
- 通すコマンド: 読み取りと検査のほか、plan の共通規約と hook が流す `catalog build`・`register build`・`exec refresh`・`index build`、`build` とその子（`yaml-pages build`・`dashboard build`）、runner が agent の環境を付けて起動する `agent launch`。洗い出しの一覧は個票の対応結果「agent の環境で使われているコマンドの洗い出し」にある。
- `cli:tests/setup/git-environment.ts` で `SPECDOJO_AGENT_ROLE` を消すようにした。executor がテストを流しても fixture の CLI が拒まれないようにするためで、目印を使うテストは自分で設定する。
- 残課題: この入口は誤った呼び出しを止めるもので認証ではない。`env -u SPECDOJO_AGENT_ROLE` で目印を消す呼び出しと、`specdojo` を通さない `git commit` は止めない（後者は runner の Git の状態の検査が検知する）。目印を消す呼び出しを権限設定で拒むかは PJR-E5GJ の残りとして判断が要る。
- `cli/tmp/` に作業用のファイル（`dump-tree.ts`・`tree.txt`）が残っている。sandbox で削除を実行できなかった。commit の対象外で、消してよい。
- 実物の CLI を `SPECDOJO_AGENT_ROLE` 付きで起動する確かめ（例: `SPECDOJO_AGENT_ROLE=executor npx specdojo register close --id PJR-0000` が終了コード 1 で拒まれること）は sandbox で実行できなかった。同じ経路は `createProgram()` を通す単体テストで確かめている。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に `validate:history-links` script が無い）
- 適用外の検証: `specdojo catalog validate`（`docs/ja/projects/` 配下の変更は登録簿の個票 1 件だけで、カタログの定義と成果物を変えていない）
- 人の確認が必要: `SPECDOJO_AGENT_ROLE=executor npx specdojo register close --id PJR-0000`（実物の CLI が agent の環境で終了コード 1 と拒む文を返すことの確かめ。sandbox では承認が要るコマンドとして止まり実行できなかった）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-0ETK` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch      | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ----------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-0ETK` | `cli`      | `feature/day-1226-code` | `exec/prj-0001-PJR-0ETK` | merged    | not applicable | `0bd707f385a29c6afaf5f7a3f489999354947373` | 2026-12-25T22:55:32.570Z |
| `prj-0001:PJR-0ETK` | `vscode`   | `develop`               | `exec/prj-0001-PJR-0ETK` | unchanged | not applicable | not applicable (no changes)                | 2026-12-25T22:55:32.570Z |

<!-- markdownlint-enable MD013 -->
