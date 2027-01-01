---
specdojo:
  id: prj-0001:xer-pjr-q29s-20270101t141719z-3dafa725
  type: exec-result
  task_id: PJR-Q29S
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-Q29S/20270101T141719Z-3dafa725/plan.md
  started_at: "2027-01-01T14:17:31.646Z"
  completed_at: "2027-01-01T14:32:08.791Z"
  agent: opus-executor
  block_reason: "parent validation failed: cli:test-integration"
---

# Edit Result

## 1. 実施内容

- `register add` で `todo` を起票したとき、agent の名簿か `exec-defaults.yaml` が無ければ、足りないファイルと `init --exec` のコマンドを標準エラー出力の 1 行で案内するようにした。
- `orchestrator brief` は、sync が有効で手元に項目が無いとき、登録簿の専用ブランチの項目も数えて段階を判定するようにした。
- 親 runner の `npm run test:integration` は失敗した（1788 件中 1 件）。失敗したのは `tests/src/register/sync-branches.integration.test.ts` の「passes register branch-check with an unrelated external project missing」で、期待していた警告 1 件に加えて、agent の実行の設定が無いことの案内が標準エラー出力に出た。
- 親 runner の `lint:ts`（警告のみ）、`lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`test:docs`、`validate:schema`、`typecheck`、`test:unit` は成功した。

## 2. 変更ファイル

- `cli:CHANGELOG.md`: 今回の動きの変更に合わせて変更履歴を更新した。
- `cli:docs/en/specdojo/references/command-reference-orchestrator.md`: `orchestrator brief` の動きの変更に合わせて、英語版のコマンドリファレンスを更新した。
- `cli:docs/en/specdojo/references/command-reference-register.md`: `register add` の案内の追加に合わせて、英語版のコマンドリファレンスを更新した。
- `cli:docs/ja/specdojo/references/command-reference-orchestrator.md`: `orchestrator brief` の動きの変更に合わせて、日本語版のコマンドリファレンスを更新した。
- `cli:docs/ja/specdojo/references/command-reference-register.md`: `register add` の案内の追加に合わせて、日本語版のコマンドリファレンスを更新した。
- `cli:src/orchestrator/brief.ts`: sync が有効で手元に項目が無いとき、登録簿の専用ブランチの項目も数えて段階を判定するようにした。
- `cli:src/register/create-commands.ts`: `todo` の起票の後、agent の実行の設定が足りなければ標準エラー出力の 1 行で案内するようにした。別のリポジトリからの起票では案内しない。
- `cli:src/register/messages/en.ts`: `register add` の案内の追加に伴い、英語のメッセージ定義を変更した。
- `cli:src/register/messages/ja.ts`: `register add` の案内の追加に伴い、日本語のメッセージ定義を変更した。
- `cli:src/shared/exec-settings-files.ts`: 足りないファイルの判定を、`register add` と `orchestrator brief` が共有する関数にまとめた。
- `cli:tests/src/orchestrator/brief.integration.test.ts`: `brief` の段階の判定の変更に対応するテストを更新した。
- `cli:tests/src/register/inbox.test.ts`: `register add` の動きの変更に合わせてテストを更新した。
- `cli:tests/src/register/missing-exec-settings.test.ts`: agent の実行の設定が足りないときの案内を確かめるテストを新規に追加した。

## 3. 申し送り

- 親 runner の `test:integration` の失敗は未解消。`cli:tests/src/register/sync-branches.integration.test.ts` の 326 行目付近で、`todo` の起票の案内が標準エラー出力に増え、警告の期待値と合わない。テストの期待値か案内の出し方を直して、再度確かめる必要がある。
- `_ASSUMPTION_:` 別のリポジトリからの起票（`--origin-repository` があるとき）では、`todo` でも案内を出さない。起票した人が直す設定ではなく、示したコマンドを起票元で流す誤りを招くため。出す必要があれば `cli:src/register/create-commands.ts` の `noticeAfterAdd` の条件を外す。
- 保護された設定のため未反映: `cli:.agents/skills/specdojo-onboarding/SKILL.md` の「最初の項目を起票する」にある「取り込む前の `brief` は段階 2 のままなので、同じ項目を重ねて起票しない。」が実装と合わなくなる。案: 「取り込む前でも `brief` は段階 3 になるが、注意は取り込んだ項目だけを数えるため、先に取り込む。」。正本を直すと、写しの `cli:templates/agent-skills/specdojo-onboarding/SKILL.md` は commit の hook が作り直す。
- `brief` の注意 `open-handoff`・`inbox`・`review`・`waiting` は、今までどおり取り込んだ項目だけを数える。完了条件が段階の判定に限られるため。
- 足りないファイルの判定を共通の関数にまとめたため、`brief` も `exec_defaults` の古い名前 `agent_config` で指定したファイルを見るようになった。
- 作業用の `tmp/q29s-edit.py`・`tmp/q29s-docs.py`・`tmp/q29s-tests.py` が project の worktree に残っている（削除が権限で拒否された。実行しておらず、`tmp/` は commit の対象外）。worktree の片付けで消してよい。
- 今回の変更と関係なく、`cli:docs/en/specdojo/guides/exec-worktree-guide.md` の翻訳が正本より古い（`index stale-translations` で stale が 1 件）。

## 4. 進め方

足りないファイルの判定を共通の関数にまとめ、`register add` の起票後の案内と `orchestrator brief` で共有した。案内は標準エラー出力に出す。`brief` は、手元に項目が無く sync が有効な場合に限り、専用ブランチの項目を通信せずに数える。
