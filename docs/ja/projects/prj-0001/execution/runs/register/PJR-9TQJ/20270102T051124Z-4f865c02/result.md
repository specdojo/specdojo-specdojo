---
specdojo:
  id: prj-0001:xer-pjr-9tqj-20270102t051124z-4f865c02
  type: exec-result
  task_id: PJR-9TQJ
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-9TQJ/20270102T051124Z-4f865c02/plan.md
  started_at: "2027-01-02T05:11:33.972Z"
  completed_at: "2027-01-02T05:53:54.473Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 文書サイトのホスト側の番号を `devcontainer.json` に書かず、起動スクリプトがコンテナを作るときに選ぶ形にした。URL と `LocalForward` の表示、起動の失敗の案内、テスト、日英のガイドとコマンドリファレンス、CHANGELOG、個票を直した。修正後の全テスト・型検査・lint は親の検証で確かめる。Mac の実機の確認（indie）が残るため、まだ close できない。

## 2. 変更ファイル

- `cli:CHANGELOG.md`: 変更
- `cli:docs/en/specdojo/guides/environment-setup-guide.md`: 変更
- `cli:docs/en/specdojo/guides/remote-host-development-guide.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-setup.md`: 変更
- `cli:docs/ja/specdojo/guides/environment-setup-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/remote-host-development-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-setup.md`: 変更
- `cli:src/commands/init.ts`: 変更
- `cli:src/devcontainer/command.ts`: 変更
- `cli:src/devcontainer/host-port.ts`: 変更
- `cli:src/devcontainer/messages/en.ts`: 変更
- `cli:src/devcontainer/messages/ja.ts`: 変更
- `cli:src/devcontainer/scaffold.ts`: 変更
- `cli:src/init/init.ts`: 変更
- `cli:src/update/generated-drift.ts`: 変更
- `cli:templates/devcontainer/devcontainer.json`: 変更
- `cli:templates/devcontainer/remote-host/devcontainer-tmux.sh`: 変更
- `cli:templates/devcontainer/remote-host/specdojo-tmux.sh.sample`: 変更
- `cli:tests/src/devcontainer/host-port.test.ts`: 変更
- `cli:tests/src/devcontainer/scaffold.integration.test.ts`: 変更
- `cli:tests/src/devcontainer/scaffold.test.ts`: 変更
- `cli:tests/src/devcontainer/host-script-port.test.ts`: 追加

## 3. 申し送り

- Mac の実機で、2 つの project のコンテナを続けて作り、両方の文書サイトが開けることを indie が確かめる。手順は個票の「Mac の実機での確かめ方」にある。この確認が済むまで close しない。
- VS Code から直接コンテナを作るときに `SPECDOJO_DOCS_PORT` が渡るかは確かめていない。ガイドには `devcontainer up` と同じ扱いとして書いた。
- 新しいテスト `cli:tests/src/devcontainer/host-script-port.test.ts` を、親の検証と重なるが executor で 1 回だけ流した。27 件中 6 件が失敗し、原因は `docker ps` のラベル名に一致してしまう期待値の誤りだった。期待値を直した後は流し直していないため、`cli:test-unit` の結果で確かめる。
- `bash -n` と `shellcheck` による起動スクリプトの検査は、コマンドの権限で拒否され、行っていない。macOS の bash 3.2 での動作は実機の確認で確かめる。
- 人の確認が必要: `Mac で 2 つの project のコンテナを続けて作り、両方の文書サイトを開く`（実機の Docker がこのコンテナに無いため、indie が個票の手順で確かめる）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-9TQJ` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch          | exec branch                           | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------------- | ------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-9TQJ` | `cli`      | `feature/acceptance-checks` | `feature/devcontainer-auto-host-port` | merged    | not applicable | `72bf6893adf6e8527de296963366e0c0c8ef267f` | 2027-01-02T05:54:25.166Z |
| `prj-0001:PJR-9TQJ` | `vscode`   | `develop`                   | `feature/devcontainer-auto-host-port` | unchanged | not applicable | not applicable (no changes)                | 2027-01-02T05:54:25.166Z |

<!-- markdownlint-enable MD013 -->
