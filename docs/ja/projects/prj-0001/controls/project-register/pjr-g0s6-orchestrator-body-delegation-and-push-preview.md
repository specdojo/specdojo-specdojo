---
specdojo:
  id: prj-0001:pjr-g0s6-orchestrator-body-delegation-and-push-preview
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-12T00:26:36Z"
  due_on: "2026-12-12"
  block_reason: "agent exited with non-zero code: agent-config-write: protected configuration changes detected; paths=cli:.claude/agents/specdojo-orchestrator.md, cli:.codex/agents/specdojo-orchestrator.toml, cli:.git…"
  derived_from:
    - PJR-YGER
---

# PJR-G0S6 オーケストレーターの本文に、push の範囲の示し方と、任された範囲で聞かずに進めることを書く

## 1. 概要

配布する設定の雛形は guarded-push を必ず聞く（ask）ため、本文の「先に --dry-run」と記帳を同じコマンドに混ぜると確認で止まる。また任されても毎回承認を求めて止まる。push の範囲の示し方と、任された範囲・引き続き聞く操作・担当と期限の決め方を本文に書く

## 2. 入力

- 利用者の指摘（2026-12-12）: register close で許可の依頼が来た。これからの対応は skill か specdojo-orchestrator.md に書いたほうがよいのでは。
- 調べた事実: cli:templates/claude/settings.orchestrator.json の ask に specdojo guarded-push が入り、--dry-run にも当たる。本文は push の前に同じ引数で --dry-run を流すよう指示している。prj-0001 の運用メモの「任せる範囲と聞く操作」（PJR-YGER）に、任された範囲の運び方を書いた。
- 決めたこと: specdojo 0.16.0 のリリースの前に入れる（リリースの準備の流れに合わせた）。

## 3. 完了条件

- `cli:.agents/specdojo-orchestrator.agent.md` の push の扱い（「基本方針」）に次を書く。
  - push の範囲（ブランチ・remote・commit の範囲と件数）を示すとき、`guarded-push --dry-run` は単独のコマンドで流し、記帳やほかの操作と同じコマンドに混ぜない。配布する設定の雛形が `guarded-push` を必ず聞くため、混ぜると別の操作の確認に見えて止まる。
  - 承認を得た後の送信の直前に、範囲が変わっていないことを読み取りだけ（`git rev-list` など）で確かめてから送る。
  - 記帳（`register ... --commit`）は、ほかの種類のコマンドと混ぜずに流す。
- 同じ本文の「基本方針」と「承認の聞き方」に、利用者が方針を任せたとき（「推奨で」「進めて」など）の運び方を書く。
  - 任された範囲では、起票と完了条件の記入・`exec run`・止まった run の再開・完了条件を実物で確かめた項目の close・手元での `--no-ff` の取り込み・自分で書く小さな直しの feature ブランチでの commit を、聞かずに続けて行い、まとめて報告する。
  - 引き続き聞く操作として、push・リリース・外部の設定・保護された設定・手順の例外・履歴の書き換え・推奨が好みに依る判断を挙げる。
  - 担当と期限は、同じ流れの直前の指示から決められるときはそれに合わせ、決めた値を報告で示す。決められないときだけ聞く（「登録簿の使い方」の起票の段落と矛盾させない）。
- 「禁止事項」と矛盾しない。`npm run orchestrator:sync` で 4 環境の薄いラッパーと `templates/` を作り直し、本文とラッパーの一致の検査が通る。
- `cli:CHANGELOG.md` の `[Unreleased]` に 1 行足す。
- 親の検証で `typecheck`・`lint-ts`・`test-unit`（cli）と文書の検査が通る。
- オーケストレーターが、取り込んだ後に prj-0001 の運用メモの「任せる範囲と聞く操作」を、本文と重なる分を除いて prj-0001 に固有の事柄だけにする。

## 4. 作業内容

| No  | 作業                                                 | 担当                  | 状態 | メモ |
| --- | ---------------------------------------------------- | --------------------- | ---- | ---- |
| 1   | 本文に push の範囲の示し方と記帳の流し方を書く       | executor              | done | -    |
| 2   | 本文に任された範囲の運び方を書き、ラッパーを作り直す | executor              | done | -    |
| 3   | CHANGELOG を足す                                     | executor              | done | -    |
| 4   | 取り込み、運用メモの重なりを除く                     | specdojo-orchestrator | open | -    |

## 5. 対応結果

- executor の run（2026-12-12）で `cli:.agents/specdojo-orchestrator.agent.md` を直した。「基本方針」の push の段落に、`--dry-run` の単独実行・送信の直前の読み取りだけの再確認・記帳を混ぜないことを足した。「基本方針」と「承認の聞き方」に、任された範囲の運び方（聞かずに進める操作・引き続き聞く操作・担当と期限の決め方）を足した。`cli:CHANGELOG.md` の `[Unreleased]` に 1 行足した。
- `npm run orchestrator:sync` が 4 環境のラッパー（保護された設定）も作り直したため、`agent-config-write` で止まった。`exec handoff apply` は差分が切れていて当てられなかったため、利用者の承認のもと、オーケストレーターが worktree の 12 ファイルを cli の `feature/orchestrator-body-delegation` へ写して commit した（`66688e3`）。本文とラッパーの一致の検査（20 対象）とそのテスト、markdownlint・prettier が通った。worktree は対応結果を写してから `exec worktree remove --force` で片づけた。
- cli の develop へ `e30c39f` で取り込み、dist を作り直して、ユニット 5,796 件・結合 847 件が通った（未 push）。運用メモの「任せる範囲と聞く操作」を、本文と重ならない prj-0001 の事情だけにした（project の develop `2908fcb5`、未 push）。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
