---
specdojo:
  id: prj-0001:pjr-yger-orchestrator-fewer-approval-stops
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-12T00:06:46Z"
  due_on: "2026-12-12"
  completed_at: "2026-12-12T00:13:34Z"
  conclusion: auto モードの前提を今の構成に直し、古い許可を消し、任せる範囲を運用メモ 12 章に書いた
---

# PJR-YGER オーケストレーターが許可を求める場面を減らす（auto モードの前提・古い許可・任せる範囲）

## 1. 概要

夜間などにセッションが権限の確認と判断待ちで止まる。auto モードの信頼するリポジトリが旧構成のまま、allow に古い 38 件、運用メモに任せる範囲が無い。前提を今の構成に直し、古い許可を消し、任せる範囲を運用メモに書く

## 2. 入力

- 利用者の指摘（2026-12-12）: 夜間の実行などでも許可が必要な場面で止まる。必要以上に許可を求めている。
- 利用者の決定（2026-12-12）: 提案の 3 つ（autoMode.environment の更新、古い allow の削除、運用メモへの任せる範囲の追記）を起票して進める。実装はオーケストレーターが行う。
- 調べた事実: sync の 3 本のブランチは自動で push 済み（未 push 0）。cron で有効な routine は dashboard・watch-scan・夜の結合テスト・trace stale の 4 つで、agent を使う routine は 11/28 から止めている。

## 3. 完了条件

- `~/.claude/settings.json` の `autoMode.environment` の信頼するリポジトリと作業場所を今の構成（`/workspaces/specdojo-workspace` の `specdojo-specdojo`・`specdojo-cli`・`specdojo-vscode`・`specdojo-lp`・`specdojo-prj-0002` と、それぞれの `origin`）に直す。`sync` のブランチへの push を specdojo のコマンドが行うこと、`guarded-push` の範囲を書く。直す前の写しを残す。
- `~/.claude/settings.json` の `permissions.allow` から、旧パス・一度きりのコマンドの項目を消す。プロジェクトの `.claude/settings.json`（保護された設定）は変えない。
- 運用メモ（`pm-orchestrator-playbook`）に、利用者が「推奨で」と任せたときに聞かずに進める範囲と、引き続き聞く操作（push・リリース・保護された設定・運用の例外）を書く。担当・期限の決め方も書く。`npm run lint:md` が通る。

## 4. 作業内容

| No  | 作業                                    | 担当                  | 状態 | メモ                                                                                                                                                                      |
| --- | --------------------------------------- | --------------------- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | `autoMode.environment` を今の構成に直す | specdojo-orchestrator | done | autoMode.environment の信頼するリポジトリ・作業場所・sync の自動 push・guarded-push の範囲を今の構成に直した（直す前の写しは tmp/orchestrator/perm/settings.before.json） |
| 2   | 古い allow を消す                       | specdojo-orchestrator | done | ~/.claude/settings.json の allow を 38 件から 1 件（npx vitest）にした。プロジェクトの .claude/settings.json は変えていない                                               |
| 3   | 運用メモに任せる範囲を書く              | specdojo-orchestrator | done | 運用メモに「任せる範囲と聞く操作」の章を足し、project の develop へ 54904ccd で取り込んだ（markdownlint・prettier が通った、未 push）                                     |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
