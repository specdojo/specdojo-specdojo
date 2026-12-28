---
specdojo:
  id: prj-0001:pjr-9kay-exec-audit-minor-findings-0230
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-28T17:36:30Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-28T19:08:33Z"
  conclusion: 0.23.0 の監査の低い指摘 4 件（列の状態・git integrate の統合先・調べるだけの項目の指示・並列の列の待ち方の説明）を直した。0.23.0 に入る。
  derived_from:
    - PJR-KCT1
---

# PJR-9KAY 0.23.0 の監査の低い指摘 4 件（列の状態・統合先の決め方・調べるだけの項目の案内・並列の列の待ち方）を直す

## 1. 概要

PJR-KCT1 の指摘 3・4・7・9。止まり方や表示の食い違いで、データの消失は無い

## 2. 入力

- 場所・再現の筋道・直し方の案は PJR-KCT1 の「指摘」の表の 3・4・7・9

## 3. 完了条件

- 指摘 3: 続ける設定の列では、走る段が残る間は `exec queue status` が走行中を示す
- 指摘 4: `git integrate --repo` の統合先の決め方が `exec run` と同じになる。`main`・`master`・`exec/`・同期用の枝を拒む守りは弱めない
- 指摘 7: 調べるだけの項目の指示が食い違わない。変更の検査は弱めない
- 指摘 9: 並列の列に schedule の段を混ぜたときの待ち方を、リファレンス（日英）に書いてある。翻訳元のハッシュを更新してある
- 3・4・7 の場合分けのテストがある
- 対応結果に「CHANGELOG に書く事項」がある。全件のテストと lint は親の検証で確かめる

## 4. 作業内容

| No  | 作業                           | 担当 | 状態 | メモ                                     |
| --- | ------------------------------ | ---- | ---- | ---------------------------------------- |
| 1   | 4 件を直し、テストと説明を足す | DEV  | done | テストと lint の全件は親の検証で確かめる |

## 5. 対応結果

### 5.1. 実施内容

| 指摘 | 直したこと                                                                                                                                                                                                                                    | 主なファイル（`cli`）                                                                  |
| ---- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| 3    | `on_lane_failure: continue` では、走る段が残る間は `state` を `running` のままにして `stopped_step` と `reason` を先に記録し、走る段が無くなったときに `stopped` にする                                                                       | `src/exec/queue.ts`、`tests/src/exec/queue-lanes.test.ts`                              |
| 4    | `git integrate --repo` の統合先を `exec run` と同じ関数（`repos[].integration_branch`、無ければ今のブランチ）で決める。`main`・`master` に加えて `exec/*`・同期用の枝も統合先として拒み、`integration_branch` が無い detached HEAD では止まる | `src/git/integrate.ts`、`tests/src/git/integrate.integration.test.ts`                  |
| 7    | 調べるだけの項目では、段の指示から `tmp/` へ置く文を外してリポジトリの外だけを示し、後ろの節にも `tmp/` も使わないと書いた。変更の検査は変えていない                                                                                          | `src/exec/run/agent.ts`・`agent-pipeline.ts`・`read-only-item.ts`、同テスト 2 ファイル |
| 9    | 並列の列に schedule の段や `post-integration build-dist` を混ぜたときの待ち方と避け方を、リファレンス（日英）に書き、翻訳元のハッシュを更新した。待ちの上限は付けていない                                                                     | `docs/{ja,en}/specdojo/references/command-reference-exec.md`                           |

指摘 3 の列の状態と指摘 4 の統合先の説明も、リファレンス（日英。`command-reference-exec.md`・`command-reference-orchestrator.md`）に反映した。

### 5.2. CHANGELOG に書く事項

`git integrate` と列を持つ `exec queue` を未公開の機能として載せる場合は、次の挙動を機能の説明に含める。調べるだけの項目の指示は、不具合修正として載せる。

- `exec queue`: `--on-lane-failure continue` で列が失敗しても、ほかの段が走る間は `exec queue status` が `running` を示し、走る段が無くなると `stopped` になる。
- `git integrate --repo`: `repos[].integration_branch` を省くと、`exec run` と同じくそのリポジトリの今のブランチへ取り込む。`main`・`master`・`exec/*`・同期用の枝へは取り込まない。
- 調べるだけの項目: executor への指示の作業用ファイルの置き場を、リポジトリの外にそろえた。
- `exec queue` の並列の予約: schedule の段は排他のロックを上限なく待つことがある（避け方はリファレンスに記載）。

### 5.3. 残課題

- 全件のテストと lint は親の検証で確かめる。

## 6. 関連ドキュメント

- [[prj-0001:pjr-kct1-v0230-audit-exec-and-git|PJR-KCT1]]（指摘の根拠）
