---
specdojo:
  id: prj-0001:xer-pjr-mcvq-20261230t142941z-ecf0b11d
  type: exec-result
  task_id: PJR-MCVQ
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-MCVQ/20261230T142941Z-ecf0b11d/plan.md
  started_at: "2026-12-30T14:29:48.685Z"
  completed_at: "2026-12-30T14:47:49.673Z"
  agent: sonnet-executor
  block_reason: "parent validation failed: cli:lint-ts"
---

# Edit Result

## 1. 実施内容

- ホスト側ポートを固定の 5173 から、指定値、既存の `devcontainer.json` の番号、5173 から 5199 の空き番号の順に選ぶようにした。
- `init --devcontainer-port` と `devcontainer scaffold --host-port` でホスト側ポートを指定できるようにし、選択した番号と理由を表示するようにした。
- コンテナ内は 5173、公開先は 127.0.0.1 のままとし、5173 を使う場合の出力や既存の `devcontainer.json` の番号は変わらない扱いにした。
- ホスト側ポート選択の自動テスト、日英のガイドとコマンドリファレンス、`CHANGELOG.md` を更新した。

## 2. 変更ファイル

- `cli:CHANGELOG.md`: Unreleased に不具合修正として、ホストの 5173 番固定公開の問題、空き番号の選択と `--devcontainer-port` / `--host-port` による指定、既存の `devcontainer.json` の番号が変わらないことを記載した。
- `cli:docs/en/specdojo/guides/environment-setup-guide.md`: 英語の環境準備ガイドで、ホスト側ポートの選択と指定方法を説明するよう更新した。
- `cli:docs/en/specdojo/references/command-reference-setup.md`: 英語のコマンドリファレンスで `init` の `--devcontainer-port` と `devcontainer scaffold` の `--host-port` を追記した。
- `cli:docs/ja/specdojo/guides/environment-setup-guide.md`: 日本語の環境準備ガイドで、ホスト側ポートの選択と指定方法を説明するよう更新した。
- `cli:docs/ja/specdojo/references/command-reference-setup.md`: 日本語のコマンドリファレンスで `init` の `--devcontainer-port` と `devcontainer scaffold` の `--host-port` を追記した。
- `cli:src/commands/init.ts`: `init` コマンドに `--devcontainer-port` でホスト側ポートを指定できるようにした。
- `cli:src/devcontainer/command.ts`: `devcontainer scaffold` コマンドに `--host-port` でホスト側ポートを指定できるようにした。
- `cli:src/devcontainer/messages/en.ts`: ホスト側ポートの選択結果と理由を表示する英語メッセージを追加・更新した。
- `cli:src/devcontainer/messages/ja.ts`: ホスト側ポートの選択結果と理由を表示する日本語メッセージを追加・更新した。
- `cli:src/devcontainer/scaffold.ts`: 固定の 5173 公開から、指定値、既存の `devcontainer.json` の番号、5173 から 5199 の空き番号の順でホスト側ポートを選ぶ生成に変更した。コンテナ内は 5173、公開先は 127.0.0.1 のままで、`portsAttributes` のキーはコンテナ内の番号のままにし、表示名にホスト側番号を足した。
- `cli:src/init/init.ts`: `init` 実行時に指定されたホスト側ポートを Dev Container の生成へ渡すよう接続した。
- `cli:src/update/generated-drift.ts`: ホスト側ポートの扱い変更に伴い、生成物のドリフト判定に合わせた更新を行った。
- `cli:tests/src/devcontainer/scaffold.integration.test.ts`: ホスト側ポートの選択と生成結果を検証する統合テストを追加・更新した。
- `cli:tests/src/devcontainer/scaffold.test.ts`: ホスト側ポートの選択を検証する単体テストを追加・更新した。
- `cli:tests/src/shared/command-shape.snapshot.json`: 新しいコマンドオプションを反映してコマンド形状のスナップショットを更新した。
- `cli:src/devcontainer/host-port.ts`: 指定、既存設定、5173 から 5199 の空き番号の順にホスト側ポートを選ぶ処理を新しく実装した。空き判定には待ち受け中のポートと停止中を含む他のコンテナの割り当てを調べる。
- `cli:tests/src/devcontainer/host-port.test.ts`: 新しいホスト側ポート選択の処理を検証するテストを新しく追加した。

## 3. 申し送り

- 親検証の `lint-ts` で `cli:tests/src/devcontainer/host-port.test.ts` の未使用の `writeFileSync` インポートがエラーになったため、該当インポートの除去が必要である。
- CHANGELOG に書く事項: 区分は不具合修正。文案は `cli:CHANGELOG.md` の Unreleased と個票の対応結果に記載済み。
- 完了条件の「portsAttributes が選んだ番号に合う」の解釈: キーはコンテナの中の番号を指すため 5173 のままにし、表示名に `(host port &lt;port&gt;)` を足した。レビューで確認してほしい。
- 実機の Docker で、1 つ目のコンテナがある状態（稼働中と停止中）から 2 つ目のリポジトリの Dev Container が起動することは未確認。ホストでの確認が必要。
- 手で `appPort` の番号を変えた既存の設定には、`update` が表示名と SSH 設定サンプルの差分を示すことがある。
- `remote-host-development-guide` の `LocalForward 5173` の例は、既定の番号の例として変えていない。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に `validate:history-links` script が無い）

## 4. 進め方

指定があればそれを使い、次に既存の `devcontainer.json` の番号、次に 5173 から 5199 の範囲で待ち受けと他のコンテナ（停止中を含む）の割り当てを確認して空き番号を選んだ。選んだ番号と理由を表示し、コンテナ内 5173 と公開先 127.0.0.1 は維持した。`portsAttributes` のキーはコンテナ内の番号のため変えず、表示名にホスト側番号を入れた。あわせてオプション、メッセージ、テスト、ドキュメント、`CHANGELOG.md` を更新した。
