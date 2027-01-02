---
specdojo:
  id: prj-0001:xer-pjr-92jy-20270102t045239z-0546eeae
  type: exec-result
  task_id: PJR-92JY
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-92JY/20270102T045239Z-0546eeae/plan.md
  started_at: "2027-01-02T04:52:52.123Z"
  completed_at: "2027-01-02T05:14:11.771Z"
  agent: opus-executor
  block_reason: "parent validation failed: cli:lint-md-changed"
---

# Edit Result

## 1. 実施内容

- cli に `orchestrator message` の 7 コマンド（tell・ask・reply・read・list・close・prune）、結合テスト、日本語と英語のリファレンスを足した。試験的な機能で、`coordinator.messages.enabled` が true のときだけ使える。
- 問いは 1 つの件で両側を合わせて 3 回までとした。期限を過ぎた問いへの返事、2 つ目の最終の返事、動いていない相手への問いは断る。上限・期限・不在で送らなかったときは終了コード 3 で区別する。
- 統括の返事には、根拠（決定済みか完了の項目、または commit 済みの文書）か、利用者に聞くと伝えることを求める。`read` は本文に引用の印を付け、制御文字を除き、承認ではないことを添える。executor・reporter の環境ではどのコマンドも拒否する。
- 親の検証では、cli の `typecheck`・`lint:ts`（エラー 0、警告 69）・`test:unit`・`test:integration`・`test:docs`・`validate:schema` などが通った。一方、cli の `lint:md:changed` は、日英のオーケストレーターのコマンドリファレンスの MD038 エラー 2 件で失敗した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference-orchestrator.md`: 英語版のオーケストレーター向けコマンドリファレンスを、`orchestrator message` の追加に合わせて直した。親の `lint:md:changed` が 454 行目の MD038（インラインコード内の空白）を検出している。
- `cli:docs/en/specdojo/references/command-reference.md`: 英語版のコマンドリファレンスを、`orchestrator message` の追加に合わせて直した。
- `cli:docs/en/specdojo/references/specdojo-config-reference.md`: 英語版の設定リファレンスを、伝言の機能の追加に合わせて直した。
- `cli:docs/ja/specdojo/references/command-reference-orchestrator.md`: 日本語版のオーケストレーター向けコマンドリファレンスを、`orchestrator message` の追加に合わせて直した。親の `lint:md:changed` が 452 行目の MD038（インラインコード内の空白）を検出している。
- `cli:docs/ja/specdojo/references/command-reference.md`: 日本語版のコマンドリファレンスを、`orchestrator message` の追加に合わせて直した。
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: 日本語版の設定リファレンスを、伝言の機能の追加に合わせて直した。
- `cli:src/commands/orchestrator.ts`: `orchestrator message` を足す変更の一部として、`orchestrator` のコマンド定義を直した。
- `cli:src/orchestrator/message-address.ts`: 伝言のコマンドの追加に合わせて、伝言の宛先を扱うモジュールを直した。
- `cli:src/orchestrator/message-inbox.ts`: 伝言のコマンドの追加に合わせて、受信箱を扱うモジュールを直した。
- `cli:src/orchestrator/messages/en.ts`: 伝言のコマンドの追加に合わせて、英語の表示文言のファイルを直した。
- `cli:src/orchestrator/messages/ja.ts`: 伝言のコマンドの追加に合わせて、日本語の表示文言のファイルを直した。
- `cli:src/shared/command-stability.ts`: 伝言のコマンドの追加に合わせて、コマンドの安定度の定義を直した。
- `cli:tests/src/commands/agent-role-guard.test.ts`: 伝言のコマンドの追加に合わせて、agent の役割による拒否のテストを直した。
- `cli:tests/src/shared/command-shape.snapshot.json`: コマンドの形のスナップショットに、生成のコマンドを使わず手で追記した。
- `cli:src/commands/orchestrator-message.ts`: 新規。`orchestrator message` のコマンドのモジュールを足した。
- `cli:src/orchestrator/message-basis.ts`: 新規。返事の根拠を扱うモジュールを足した。
- `cli:src/orchestrator/message-presence.ts`: 新規。相手の状態（在・不在）を扱うモジュールを足した。
- `cli:src/orchestrator/message-rules.ts`: 新規。伝言の規則を扱うモジュールを足した。
- `cli:src/orchestrator/message-view.ts`: 新規。伝言の表示を扱うモジュールを足した。
- `cli:src/orchestrator/message.ts`: 新規。伝言の本体のモジュールを足した。
- `cli:tests/src/orchestrator/message.integration.test.ts`: 新規。伝言のコマンドの結合テストを足した。

## 3. 申し送り

- cli の `lint:md:changed` の失敗が残っている。`command-reference-orchestrator.md` の日本語版 452 行目と英語版 454 行目の、インラインコード内の空白（MD038）を直して再検査する。
- executor が流していないと申し送ったテスト・型検査・`lint:ts` は、その後の親の検証で全件実行され、通った。
- テスト・型検査・lint:ts は executor で流していない。新しい結合テスト `cli:tests/src/orchestrator/message.integration.test.ts` は書いただけで、親の検証が最初の実行になる。executor の環境では伝言のコマンドが拒否され、一時のスクリプトの実行も許可されなかったため、送る・読む動きも動かしていない。
- `cli:tests/src/shared/command-shape.snapshot.json` は生成のコマンドを使わず手で足した。差が出たら `npx vitest run --config vitest.unit.config.ts tests/src/shared/command-shape.test.ts -u` で作り直す。
- `_ASSUMPTION_:` 「利用者に上げる」は印を別に作らず、問いが 3 つあり閉じていない件をそうみなす。3 回で片付いた件も、閉じるまで同じ `--ref` の新しい問いを止める。
- `_ASSUMPTION_:` 上限で止めるのは `ask` だけで、`tell` は止めない。設計の「期限の後の返事は `tell` で伝える」と食い違うため。
- `_ASSUMPTION_:` 統括から個別への `ask` も、相手が不在なら `--leave` なしでは送らない。`--needs-user` は 1 つの問いに 1 回だけ。個別の `reply` では `--basis` を受け付けない。
- `_ASSUMPTION_:` 文書の根拠はリポジトリのルートからのパスで書き、統合ブランチ（無ければ HEAD）に commit 済みかを確かめる。二重の最終の返事と閉じた件への追記は終了コード 1。`--expires` の上限は 30 日。設計に無い `prune --dry-run` を足した。
- CHANGELOG は書いていない。develop へ取り込むときに 0.25.0 向けとして書く。
- `brief` の件数、オーケストレーターの本文、許可の雛形、画面の知らせ、`--user-record` は後の段の作業で、ここでは作っていない。
- 削除が許可されなかったため、空のファイル `cli:tmp/shape.ts` が残っている。Git の対象外で commit には入らない。
- `cli:docs/en/specdojo/guides/exec-worktree-guide.md` の翻訳元の版が古いと出る。今回の変更では触れていない文書で、直していない。

## 4. 進め方

個票の入力にある設計（PJR-EYM2 の 5.1〜5.13）と決定（PJR-7T8H、PJR-69MN の 7）を前提に、対象を cli に限って 7 コマンド、結合テスト、日英のリファレンスを足した。CHANGELOG は書いていない。上限に達したかどうかは別の印を持たず、受信箱にある問いの数から決めることで、印と伝言の食い違いを避けた。
