---
specdojo:
  id: prj-0001:pjr-4srv-docs-round2-reference-register
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-17T14:54:39Z"
  completed_at: "2026-12-17T16:18:15Z"
  conclusion: コマンドリファレンスと登録簿運用ガイドの 2 回目の手直しを cli の develop へ取り込んだ（919d19e）。判断が要る指摘は対応結果に残した。
  derived_from:
    - PJR-C5HG
  commit_type: docs
  commit_scope: references
---

# PJR-4SRV コマンドリファレンスと登録簿運用ガイドの 2 回目の手直し

## 1. 概要

削除したコマンドの記載や実装と逆の説明を直し、抜けた上限の説明を戻す

## 2. 入力

- 利用者の承認（indie、2026-12-16・2026-12-17）: 採点の指摘の手直しと、手元の develop への取り込み。0.19.0 に含める
- 1 回目の手直しは track doc-grade-1216 で済んだ。タスクの開き直しは人の操作が要るため、2 回目は todo で流す

## 3. 完了条件

対象: `cli:docs/ja/specdojo/references/command-reference.md` と `cli:docs/ja/specdojo/guides/register-operation-guide.md`。

- 指摘の正本は `docs/ja/projects/prj-0001/execution/grade/results/cli/` の対象文書の記録（`specdojo.<文書名>.yaml`）と、同じ記録が指す `criteria/` の完了条件の詳細である。blocker と major をすべて直し、minor は同じ箇所か、誤りが明らかなものを直す。
- 直す前に、実装・schema・ほかの正本に照らす。誤った指摘は直さず、理由を対応結果に書く。決まりの意味を変えないと解けない指摘、文書の分割や追加が要る指摘は直さず、「判断が要る指摘」として選択肢を対応結果に書く。
- 分量を増やして解かない。同じ説明は 1 か所にまとめ、ほかは章タイトルで参照する。外した説明は、参照先に同じ情報があることを確かめる。
- ID・ファイル名・status・見出しの名前と、対象以外の文書は変えない。`CHANGELOG.md`・`package.json`・保護された設定は変えない。対応結果の「CHANGELOG に書く事項」に文案を書く。
- 文書の検査は親の検証で確かめる。採点はオーケストレーターが流すため、流せないことを理由に未完了としない。
- `command-reference`: 0.10.0 で削除した `exec link`・`exec estimate`・`exec note`・`register migrate` の記載がない。`commit_type`・`commit_scope` の説明が今の実装（`src/exec/register-product-message.ts`・`src/exec/product-branches.ts`）と設定リファレンスに合う。job の章の `--worktree` の併用、grade の章の評価対象（YAML を含む）、安定度の表のコマンドの名前が実装と合う。安定度の表の名前の誤りが `src/shared/command-stability.ts` にもあれば、テストと合わせて直す。
- 専用ブランチへの push が競合したときの再 push の上限（最大 3 回）が、どちらか 1 つの文書に書かれ、もう一方はそこを参照している。
- `register-operation-guide`: 専用ブランチの一覧に `sync/routine-reports` がある。`register_sync` から `sync` への移し替えの手順が、保護した `develop` では Pull Request で入れることに触れている。見張りの朝報告の公開の説明が、`routine-operation-guide` と `command-reference`、実装に合う。
- 「止まった実行を見張る」などの実行監視の節の分割と、`tools/grade/run-per-document.sh` の節の置き場は変えない。判断が要る指摘として残す。

- `cli:docs/ja/specdojo/guides/exec-operation-guide.md` の「完了済みタスクをtodoに戻す」の、次の `exec plan` で新しい run を作るという説明を、実装に合わせて直している（`exec plan --task` は `fixed` の plan を上書きし、新しい run は `exec run` が作る）。この文書のほかの箇所は変えない。

## 4. 作業内容

| No  | 作業                                                        | 担当 | 状態 | メモ                                               |
| --- | ----------------------------------------------------------- | ---- | ---- | -------------------------------------------------- |
| 1   | 採点の指摘を実装・設定リファレンス・関係するガイドと照らす  | DEV  | done | 誤った指摘 1 件、判断が要る指摘 2 件               |
| 2   | `command-reference` を直す                                  | DEV  | done | -                                                  |
| 3   | `command-stability.ts` の実在しない名前を除き、テストを足す | DEV  | done | テストの実行は親の検証で確かめる                   |
| 4   | `register-operation-guide` を直す                           | DEV  | done | -                                                  |
| 5   | `exec-operation-guide` の `reopen` の後の run の説明を直す  | DEV  | done | 変更は「完了済みタスクをtodoに戻す」の 1 段落だけ  |
| 6   | 直した文書を採点し直す                                      | DEV  | open | 採点はオーケストレーターが流すため、ここでは未実施 |

## 5. 対応結果

### 5.1. 実施内容

`command-reference`:

- 削除済みの `exec link`・`exec estimate`・`exec note`・`register migrate` の記載を除いた。
- `commit_type`・`commit_scope` は、プロダクトリポジトリの作業ブランチ名と commit・merge のメッセージに使うと直した。既定対応の再掲は、設定リファレンスの「`repos`のキー」への参照にした。
- job の章に `--worktree` と `task.review` による隔離実行を書いた。grade の章の評価対象を Markdown と YAML に直し、小見出しを 4 つ足した。
- `register` の基本のオプション 7 つと、`exec` の `--reset-worktree`・`--all-blocked`・`--take-over` を表に足した。
- `exec trial`・`exec resume --resume-from executor`・記録の移行の手順の重複を、ガイドへの参照にした。設計の経緯と、開発元の project だけにある routine の説明を除いた。
- `exec stop` の `grade run` の止まり方、`kata` の旧い置き場の扱い、type ごとの説明の形、例の ID、文体を直した。

`register-operation-guide`:

- 見張りの朝報告は手元だけの報告で、`routine publish` で公開しないと直した。
- 専用ブランチの一覧に `sync/routine-reports` を足した。`register_sync` から `sync` への移し替えに、保護した `develop` では Pull Request で入れることと、3 本目のブランチの作成を書いた。
- push し直しの上限（最初の 1 回を含めて最大 3 回）は「同期の失敗から復旧する」だけに書き、`command-reference` はそこを参照する。
- 見張りと統合テストの routine は配布物に含まれないと断り、定義の要点と参照先を書いた。
- 「先行項目を設定する」の節を分け、`register update --topic` の説明を「個票の作成」へ移した。診断の記録は状態ごとの表にした。
- `defer` の完了日時、PR 承認と採番の重複、`build --only register` の表記、本体の登録番号による版の説明、文体を直した。

`src/shared/command-stability.ts` から、コマンドとして存在しない `night-orchestrator` を除いた（実在するのは `orchestrator night`）。表の名前がすべて CLI に実在することを確かめるテストを足した。

### 5.2. 直さなかった指摘

- `command-reference` の F019（未解決の `_TODO_` が残る）: 誤った指摘。該当箇所は、運用メモの雛形で利用者が埋める目印の説明で、インラインコードの中にある。今の `grade` の検査はインラインコードの中の目印を数えない。
- `command-reference` の F017 のうち `grade` のオプション表: 小見出しだけを足した。表は本文の説明と重なり、分量を増やすため足していない。
- `command-reference` の F003: 本書の記述は実装と合う。誤りは対象外の `exec-operation-guide` にあるため「対象外で見つけた誤り」に書いた。

### 5.3. 判断が要る指摘

- `register-operation-guide` の F006（major）。「止まった実行を見張る」から「判断が要る止まりの診断案」までの 4 節は、登録簿の使い方の主題から外れる。
  - 案 A: 「実行の見張りガイド」へ分ける。カタログへの文書の追加と、`command-reference`・`routine-operation-guide`・`exec-config-guide` の参照の更新が要る。
  - 案 B: 今の置き場を保つ。文書は増えないが、指摘は残る。
- `command-reference` の F007（minor）。`tools/grade/run-per-document.sh` の節は、公開物の利用者が実行できない道具を扱う。
  - 案 A: 本体の開発者向けの文書へ分ける。カタログへの文書の追加が要る。
  - 案 B: 今の置き場を保つ。節の冒頭で開発者向けと断っている。

### 5.4. 対象外で見つけた誤り

この項目では直していない。

- `exec-operation-guide` の「走っている自動実行を区切りで止める」は、`grade run` が評価中の文書を終えてから抜けると書く。実装は評価中の agent を中断する。
- `plan-result-lifecycle-guide` にも、`reopen` の後に次の `exec plan` が新しい run を作るという記述がある。

### 5.5. CHANGELOG に書く事項

- コマンドリファレンスから削除済みのコマンドの記載を除き、`commit_type`・`commit_scope`、Job の `--worktree`、`grade` が評価する文書の種類の説明を実装に合わせた。
- 登録簿運用ガイドの、見張りの朝報告の公開、報告の専用ブランチ、`register_sync` から `sync` への移し替え、push し直しの上限の説明を直した。
- コマンドの安定度の一覧から、存在しない `night-orchestrator` を除いた。コマンドの動作は変わらない。

## 6. 関連ドキュメント

- [[specdojo:command-reference|CLIコマンドリファレンス]]
- [[specdojo:register-operation-guide|登録簿運用ガイド]]
- [[specdojo:exec-operation-guide|exec運用ガイド]]
- [[specdojo:specdojo-config-reference|設定リファレンス]]
- [[specdojo:routine-operation-guide|routine運用ガイド]]
- [[specdojo:plan-result-lifecycle-guide|plan/resultライフサイクルガイド]]
