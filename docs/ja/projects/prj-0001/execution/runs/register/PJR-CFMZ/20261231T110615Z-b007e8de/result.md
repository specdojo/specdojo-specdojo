---
specdojo:
  id: prj-0001:xer-pjr-cfmz-20261231t110615z-b007e8de
  type: exec-result
  task_id: PJR-CFMZ
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-CFMZ/20261231T110615Z-b007e8de/plan.md
  started_at: "2026-12-31T11:06:24.526Z"
  completed_at: "2026-12-31T11:39:22.037Z"
  agent: opus-executor
  block_reason: "executor validation failed or not run: npm run validate:history-links"
---

# Edit Result

## 1. 実施内容

- 新しいリポジトリの `init` は、選んだ provider と `--exec` の有無によらず、全 provider の agent の定義・権限の設定・名簿・起動の設定を置くようにした。`routing` と `orch:` の script は選んだ provider だけにした。
- 自動で選ぶ対象は新しい設定 `auto_select_providers` で絞るようにした。一覧に無い agent も、名前で指定すれば使える。省略時は全 provider が対象になる。
- 後から provider を足す手順は `config scaffold --provider &lt;name&gt;` の 1 つにした。名簿と割り当ての足りない分を、手直しとコメントを残して足す。`--files-only` と `--parent-validations` も追加した。
- `doctor` と `brief` は動きを変えず、条件を満たすことをテストで固定した。日英の文書と個票も更新した。
- 親の runner の検証は、適用対象の lint・型検査・単体テスト・結合テスト・文書テスト・スキーマ検証がすべて成功した（`lint:ts` はエラー 0 件、警告 68 件）。executor が実行した `validate:history-links` は、今回の対象ではない既存の個票の外部リンク 2 件で失敗した。

## 2. 変更ファイル

- `cli:README.ja.md`: `init` と provider の扱いの変更に合わせて、日本語の README を更新した。
- `cli:README.md`: `init` と provider の扱いの変更に合わせて、英語の README を更新した。
- `cli:docs/en/specdojo/guides/exec-config-guide.md`: 今回の実行の設定の変更に合わせて、英語の exec 設定ガイドを更新した。
- `cli:docs/en/specdojo/guides/orchestrator-operation-guide.md`: 今回の変更に合わせて、英語のオーケストレーター運用ガイドを更新した。
- `cli:docs/en/specdojo/guides/quick-start-guide.md`: 今回の初期設定の変更に合わせて、英語のクイックスタートガイドを更新した。
- `cli:docs/en/specdojo/references/command-reference-grade.md`: 今回の変更に合わせて、英語の grade のコマンドリファレンスを更新した。
- `cli:docs/en/specdojo/references/command-reference-setup.md`: 今回のコマンドの変更に合わせて、英語の導入と設定のコマンドリファレンスを更新した。
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`: 今回の実行の設定の変更に合わせて、日本語の exec 設定ガイドを更新した。
- `cli:docs/ja/specdojo/guides/orchestrator-operation-guide.md`: 今回の変更に合わせて、日本語のオーケストレーター運用ガイドを更新した。
- `cli:docs/ja/specdojo/guides/quick-start-guide.md`: 今回の初期設定の変更に合わせて、日本語のクイックスタートガイドを更新した。
- `cli:docs/ja/specdojo/references/command-reference-grade.md`: 今回の変更に合わせて、日本語の grade のコマンドリファレンスを更新した。
- `cli:docs/ja/specdojo/references/command-reference-setup.md`: 今回のコマンドの変更に合わせて、日本語の導入と設定のコマンドリファレンスを更新した。
- `cli:docs/specdojo/schemas/v1/exec-defaults.schema.yaml`: `exec-defaults` のスキーマを、今回の実行の設定の変更に合わせて更新した。
- `cli:src/commands/config.ts`: `config` コマンドを、provider を後から足す手順の変更に合わせて修正した。
- `cli:src/commands/init.ts`: 変更
- `cli:src/exec/agent-config.ts`: 変更
- `cli:src/exec/agent-plan.ts`: 変更
- `cli:src/exec/run/register-core.ts`: 変更
- `cli:src/exec/run/schedule-prepare.ts`: 変更
- `cli:src/exec/run/shared.ts`: 変更
- `cli:src/exec/worktree-command.ts`: 変更
- `cli:src/init/init.ts`: `init` の処理を、全 provider の設定を置き、割り当ては選んだ provider だけにする変更に合わせて修正した。
- `cli:src/init/messages/en.ts`: 変更
- `cli:src/init/messages/ja.ts`: 変更
- `cli:src/orchestrator/brief.ts`: 変更
- `cli:src/shared/messages/en.ts`: 変更
- `cli:src/shared/messages/ja.ts`: 変更
- `cli:src/shared/provider-scaffold.ts`: 変更
- `cli:src/shared/specdojo-config-commands.ts`: 変更
- `cli:src/update/run.ts`: 変更
- `cli:templates/init-agent-members.yaml`: `init` が置く agent の名簿のテンプレートを、全 provider を置く変更に合わせて更新した。
- `cli:templates/init-exec-defaults.yaml`: `init` が置く起動の設定のテンプレートを、今回の変更に合わせて更新した。
- `cli:tests/src/init/init-onboarding.integration.test.ts`: 変更
- `cli:tests/src/init/init.test.ts`: 変更
- `cli:tests/src/shared/command-shape.snapshot.json`: 変更
- `cli:tests/src/shared/workspace-scaffold.test.ts`: 変更
- `cli:tests/src/update/run.test.ts`: 変更
- `cli:src/init/exec-settings-command.ts`: 追加
- `cli:src/init/exec-settings.ts`: 追加
- `cli:src/shared/exec-settings-files.ts`: 追加
- `cli:src/shared/yaml-additions.ts`: 追加
- `cli:tests/src/exec/auto-select-providers.test.ts`: 自動で選ぶ provider の絞り込みに関するテストを新しく追加した。
- `cli:tests/src/init/init-exec-settings.integration.test.ts`: `init` の実行の設定に関する結合テストを新しく追加した。
- `cli:tests/src/shared/yaml-additions.test.ts`: YAML への追記の処理に関するテストを新しく追加した。

## 3. 申し送り

- 動きの変更: 名簿と `exec-defaults.yaml` があるリポジトリで、使っていない provider に `config scaffold --provider` を実行すると、名簿と割り当ても足されるようになった。設定を変えなければ、既存のリポジトリは今のまま動く。
- ほかの道具への影響は公式の文書と配布ファイルで調べたもので、各 CLI の実機では確かめていない。
- onboarding の skill（cli の templates/agent-skills/specdojo-onboarding/SKILL.md と、本リポジトリの写し）の「必要になった設定を足す」の provider の項を、次の文に差し替える案。保護された設定のため変えていない。「- agent に委任する provider を足すときは、`npx specdojo config scaffold --provider &lt;name&gt;` を `--dry-run` で確かめて提案する。名簿と割り当ては手直しを残して足され、新しい provider は代わりの agent に入る。主に使う agent は `exec-defaults.yaml` の `routing` で相談する。以前の版で始めて名簿か `exec-defaults.yaml` が無いときだけ、`init --exec --provider &lt;name&gt; --project &lt;project-id&gt;` を提案する。検査の npm script を後から足したときは `npx specdojo config scaffold --parent-validations` で親の検証に加える。保護設定は executor に書かせず、承認のもとで整える。」
- オーケストレーター本文は変更不要と判断した。
- CHANGELOG の区分と文案は、個票の「CHANGELOG の区分と文案」に書いた。
- 判断が要る点: OpenCode を選んでいない人が直接起動すると、根の opencode.json により既定のモデルが手元の Ollama になる。選んでいないときに model を外すかは残課題にした。
- validate:history-links の失敗は、既存の docs/ja/projects/prj-0001/controls/project-register/pjr-njjy-codeql-alerts-20-21.md の 51 行目の外部リンク 2 件による。今回の対象外のため直していない。
- tmp/cfmz/edit.py（未実行の使い捨てスクリプト）が task worktree に残っている。削除してよい。

## 4. 進め方

新しいリポジトリには全 provider の定義と設定を置き、仕事の割り当てと起動 script は選んだ provider に限った。自動の選択は `auto_select_providers` で絞り、名前を指定した利用は妨げないようにした。選んでいない agent を名簿で `disabled` にする案は、名前で指定しても使えなくなるため採らなかった。後から足す標準の手順を `init --exec` にする案は、project の無い設定で project の文書まで作るため採らなかった。
