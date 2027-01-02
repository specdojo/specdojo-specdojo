---
specdojo:
  id: prj-0001:xer-pjr-92jy-20270102t045239z-0546eeae
  type: exec-result
  task_id: PJR-92JY
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-92JY/20270102T045239Z-0546eeae/plan.md
  started_at: "2027-01-02T04:52:52.123Z"
  completed_at: "2027-01-02T05:25:50.506Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- コマンドリファレンス（日本語・英語）の MD038 の 2 か所を直し、英語版の `source_hash` を更新した。個票の対応結果に 1 回目の親の検証の結果と今回の修正を書き足した。実装は変えていない。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:docs/en/specdojo/references/command-reference.md`: 変更
- `cli:docs/en/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference.md`: 変更
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:src/commands/orchestrator.ts`: 変更
- `cli:src/orchestrator/message-address.ts`: 変更
- `cli:src/orchestrator/message-inbox.ts`: 変更
- `cli:src/orchestrator/messages/en.ts`: 変更
- `cli:src/orchestrator/messages/ja.ts`: 変更
- `cli:src/shared/command-stability.ts`: 変更
- `cli:tests/src/commands/agent-role-guard.test.ts`: 変更
- `cli:tests/src/shared/command-shape.snapshot.json`: 変更
- `cli:src/commands/orchestrator-message.ts`: 追加
- `cli:src/orchestrator/message-basis.ts`: 追加
- `cli:src/orchestrator/message-presence.ts`: 追加
- `cli:src/orchestrator/message-rules.ts`: 追加
- `cli:src/orchestrator/message-view.ts`: 追加
- `cli:src/orchestrator/message.ts`: 追加
- `cli:tests/src/orchestrator/message.integration.test.ts`: 追加

## 3. 申し送り

- `_ASSUMPTION_:` 「利用者に上げる」は印を別に作らず、問いが 3 つあり閉じていない件をそうみなす。3 回で片付いた件も、閉じるまで同じ `--ref` の新しい問いを止める。
- `_ASSUMPTION_:` 上限で止めるのは `ask` だけで、`tell` は止めない。設計の「期限の後の返事は `tell` で伝える」と食い違うため。
- `_ASSUMPTION_:` 統括から個別への `ask` も、相手が不在なら `--leave` なしでは送らない。`--needs-user` は 1 つの問いに 1 回だけ。個別の `reply` では `--basis` を受け付けない。`--ref` は統括から見た名前にそろえて残す。
- `_ASSUMPTION_:` 文書の根拠はリポジトリのルートからのパスで書き、統合ブランチ（無ければ HEAD）に commit 済みかを確かめる。二重の最終の返事と閉じた件への追記は終了コード 1。`--expires` の上限は 30 日。設計に無い `prune --dry-run` を足した。
- CHANGELOG は書いていない。develop へ取り込むときに 0.25.0 向けとして書く。
- `brief` の件数、オーケストレーターの本文、許可の雛形、画面の知らせ、`--user-record` は後の段の作業で、ここでは作っていない。
- 伝言を送る・読む動きは executor の環境では拒否されるため、手では動かしていない。確かめたのは結合テスト（1 回目の親の検証で通過）による。
- 空のファイル `cli:tmp/shape.ts` が残っている。commit には入らない。
- `cli:docs/en/specdojo/guides/exec-worktree-guide.md` の翻訳元の版が古いと出る。今回の変更では触れていない文書で、直していない。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-92JY` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch              | exec branch                | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------------- | -------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-92JY` | `cli`      | `feature/orchestrator-messages` | `feature/message-commands` | merged    | not applicable | `9de1496a904a261a78a4abde393ee934ff311fec` | 2027-01-02T05:26:20.644Z |
| `prj-0001:PJR-92JY` | `vscode`   | `develop`                       | `feature/message-commands` | unchanged | not applicable | not applicable (no changes)                | 2027-01-02T05:26:20.644Z |

<!-- markdownlint-enable MD013 -->
