---
specdojo:
  id: prj-0001:pjr-0fsb-remove-config-command-compat
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  owner: DEV
  registered_at: "2026-12-17T21:25:27Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-17T23:39:19Z"
  conclusion: register_sync・旧設定の置き場・exec scaffold を外して案内付きのエラーにし、移行のお知らせ 2 件を足して cli の develop へ取り込んだ（87917a4）。指示の本文からも外した（3c8544b）。
  derived_from:
    - PJR-XFVY
---

# PJR-0FSB 設定とコマンドの互換の名前を外し、案内付きのエラーにする

## 1. 概要

register_sync・旧設定の置き場・exec scaffold を 0.19.0 で外す。記録を読む互換は残す

## 2. 入力

- 利用者の決定（indie、2026-12-18）: 設定とコマンドの互換は 0.19.0 で外し、記録を読む互換は残す

## 3. 完了条件

PJR-XFVY の決定 2 に従う。外すのは設定とコマンドの互換だけで、記録を読む互換は残す。

- `register_sync` が設定にあると、共有の設定・手元の設定のどちらでも、読み込みがエラーで止まる。文言に、`sync` への書き換え方と移行の手順の場所がある。`sync` の動きは変えない。
- 0.19.0 へ上げた後でも、利用者が案内だけで `register_sync` から `sync` へ移れる。未送信・未取り込みの記帳を失わない手順であることを、使い捨てのリポジトリを使うテストか手順の照合で確かめる。0.19.0 だけでは移せない段があれば、上げる前に済ませる手順として文書とお知らせに書く。
- 旧設定の置き場（`legacyAgentConfigPath`・`loadLegacyRateLimitPolicy` が読むもの）は読まない。旧の置き場にファイルがあれば、黙って既定値で動かず、移す先を示してエラーで止まる。
- `exec scaffold` は動かず、代わりの `config scaffold` のコマンドを示してエラーで止まる。
- 残す互換（旧 result の見出し、旧 event、旧 run 名、小文字の `pjr-` の run ID、旧 task ID、旧の記録の移行の道具）は、今のテストのまま通る。`register_sync` を使っていた時期の記録も読める。
- 移行のお知らせ（`templates/notices/`）に、当てはまる利用者だけに出る項目がある。`doctor` か `notice list` が、設定がエラーの状態でも原因と直し方を示せる。
- schema・設定リファレンス・コマンドリファレンス・ガイド・標準・hook の雛形（`cli:templates/lefthook/`）・テストから、外した互換の説明と分岐を除いている。`register-operation-guide` の移し替えの手順は、移行の道として残す。
- オーケストレーターの指示の本文（`cli:.agents/`・写し）と配布する skill の `register_sync` の記述は、executor が変えず、直す文案を対応結果に書く。
- 区分は「破壊的変更」とし、移行の手順を CHANGELOG の文案に含める。
- `CHANGELOG.md`・依存・`package.json`・保護された設定は変えない。対応結果の「CHANGELOG に書く事項」に区分と文案を書く。
- 型検査・テスト・lint は親の検証で確かめる。executor は、流していないコマンドを検証の欄に書かない。採点と実際の実行での確かめはオーケストレーターが行う。

## 4. 作業内容

| No  | 作業                                                                                   | 担当               | 状態 | メモ                                                                         |
| --- | -------------------------------------------------------------------------------------- | ------------------ | ---- | ---------------------------------------------------------------------------- |
| 1   | `register_sync` を共有の設定・手元の設定の両方で案内付きのエラーにする                 | DEV                | done | `sync` への書き換えとガイドの章を文言に含める                                |
| 2   | `register_sync` の分岐（legacy の種類）を同期・hook・workflow 雛形・移行の道具から外す | DEV                | done | `sync` の動きは変えていない                                                  |
| 3   | 旧設定の置き場を読まず、ファイル・キーがあれば移す先を示して止める                     | DEV                | done | `exec-agent.yaml` と strategy の `rate_limit_policy`                         |
| 4   | `exec scaffold` を何もせず止め、代わりの `config scaffold` を示す                      | DEV                | done | help からは隠す                                                              |
| 5   | 移行のお知らせ 2 件を足し、`doctor`・`notice list` が設定エラーでも示すようにする      | DEV                | done | `register-sync-removal-0-19`・`legacy-agent-settings-0-19`                   |
| 6   | schema・リファレンス・ガイド・標準・テストを直す                                       | DEV                | done | 移し替えの手順は 0.18.x で済ませる形に書き直して残す                         |
| 7   | 移し替えで記帳を失わないことの確かめ                                                   | DEV                | done | 手順とコードの照合で確かめた。使い捨てのリポジトリでの通しの実行はしていない |
| 8   | オーケストレーターの指示・skill の文案、CHANGELOG の文案                               | DEV                | done | 対応結果に書いた。本文は変えていない                                         |
| 9   | 型検査・テスト・lint                                                                   | 親の検証           | open | executor は流していない。親の検証で確かめる                                  |
| 10  | 採点と実際の実行での確かめ                                                             | オーケストレーター | open | executor の範囲の外                                                          |

## 5. 対応結果

PJR-XFVY の決定 2 に従い、設定とコマンドの互換を 0.19.0 で外した。記録を読む互換（旧 result の見出し、旧 event、旧 run 名、小文字の `pjr-` の run ID、旧 task ID、旧の記録の移行の道具）のコードとテストには手を入れていない。`register_sync` の時期に書いた個票・イベントは置き場が同じため、そのまま読める。

### 5.1. 実施内容

- `register_sync`: `loadConfig` と手元の設定の検査が、`register_sync` を見つけると止まる。文言は `projects.<id>.register_sync was removed in specdojo 0.19.0. Replace it with "sync": {...}.` の形で、`enabled`・`remote` を写した `sync` の値、独自の `branch` を使っていた場合の `sync.branches` の書き方、上げる前に古いブランチの記帳を取り込むこと、ガイドの章（「専用ブランチを register_sync から sync へ移し替える」と URL）を示す。文言は `cli:src/shared/register-sync-removal.ts` にまとめた。`external_projects` の相手が `register_sync` のままの場合も同じエラーで止まる。
- 同期の分岐: `cli:src/shared/register-branch.ts` から legacy の種類を外し、`branch-push`・`branch-refresh`・`branch-merge`・`push-check`・`ref-snapshot`・`local-projects`・`migrate-records`・lefthook の pre-commit 雛形・GitHub Actions の workflow 雛形を `sync` だけで動くようにした。workflow 雛形は `!project/*/register` の行を出さなくなる。
- 旧設定の置き場: `cli:src/exec/agent-config.ts` の旧読み込みを外し、`legacyExecConfigProblems` が `.specdojo/exec-agent.yaml` と、`execution_path` の下の `exec-strategy-*.yaml` の `rate_limit_policy` を見つけると、`loadExecDefaultsConfig` が移す先（`.specdojo/exec-defaults.yaml`）を示して止まる。
- `exec scaffold`: 何も書かず、`specdojo config scaffold --provider <name>` か `--viewpoints [--project <id>]`（`--force`・`--dry-run` を引き継ぐ）を示して終了コード 1 で止まる。help には出さない。
- お知らせ: `cli:templates/notices/register-sync-removal-0-19.yaml`（`config_key_present: register_sync`）と `cli:templates/notices/legacy-agent-settings-0-19.yaml`（`path_exists: .specdojo/exec-agent.yaml`）を足した。どちらも `versions.min` は 0.19.0。`notice list` は設定が検査で止まっても検証前の設定でお知らせを判定し、その後に読み込みのエラーを出して終了コード 1 で終わる。`doctor` は `config` の行（原因と直し方）と `agent settings` の行を出す。
- schema の `register_sync` は「0.19.0 で廃止、`sync` を使う」の説明と `not: {}` にした。
- 文書: 設定リファレンス（`register_sync` の行と「`register_sync` の廃止」の節）、コマンドリファレンス（`register_sync` の説明、`exec scaffold` の行、お知らせの表と設定エラー時の動き）、exec 設定ガイド（`exec scaffold` と旧置き場）、登録簿運用ガイド、exec 運用ガイド、exec worktree ガイド、plan・result ライフサイクルガイド、記録とイベントの版のガイド、project 移動ガイド、Git ブランチ運用標準、`clis-exec-commands` を直した。
- テスト: `register_sync` を前提にしていた結合テストを `sync`（register と exec-events の 2 本）へ書き換え、廃止のエラー、手元の設定のエラー、外部 project のエラー、`exec scaffold` の停止、お知らせと `doctor` の表示のテストを足した。

### 5.2. 移し替えで記帳を失わないことの確かめ

手順とコードの照合で確かめた（使い捨てのリポジトリでの通しの実行はしていない）。

- 0.19.0 は `register_sync` のある設定をどのコマンドでも読めず、hook も入っている CLI を呼ぶ。古いブランチも読まない。そのため移し替えは 0.19.0 だけではできない。登録簿運用ガイドの手順とお知らせを、0.18.x で上げる前に済ませる形（上げた後なら `npm install -D specdojo@0.18.0` で一度戻す）に書き直した。
- 手元にだけある記帳（未 commit・未 push）は、`register branch-merge` がリモートの先端しか取り込まないため、先に各 clone で `register branch-push --dry-run` → 公開を流す段をガイドとお知らせの最初に置いた。`branch-push` は未 commit の変更があると止まり commit を求めるため、黙って落ちない。
- 古いブランチの範囲は register と exec-events の両方で、`branch-merge` で統合ブランチへ入れた後、統合ブランチの先端から `sync` の 2 本を作るため、どちらの記帳も新しいブランチに引き継がれる。取り込み済みの確かめとして `git branch -r --contains origin/project/<id>/register` に統合ブランチが出ることを手順に加えた。
- 移し替えの後に古い設定の利用者が古いブランチへ書いた記帳は、範囲ごとに cherry-pick して `branch-push --sync <種類>` で送る段を残した。

### 5.3. 申し送り

- 親の検証で確かめること: `sync` へ書き換えた結合テスト（`register-branch-refresh`・`register-branch-push`・`register-branch`・`register-branch-merge`・`register-wait-index`・`register-pipeline-e2e`・`register-resume-register-sync`）は手元で流していない。とくに refresh のテストの標準エラー出力が空である想定と、`notice list --all` のテストの表示の行は、ずれていれば合わせる必要がある。
- `cli:lefthook.yml` の 11 行目のコメントに `register_sync` が残る。保護された hook の設定のため変えていない。今のコメント「register_sync を有効にしたため、develop などで個票・イベントを直接変える commit を止める。」を直す文案:「sync を有効にしたため、develop などで個票・イベントを直接変える commit を止める。」。
- オーケストレーターの指示の本文と skill は変えていない。次の文案で直す。
  - 対象: `cli:templates/claude/agents/specdojo-orchestrator.md`・`cli:templates/codex/orchestrator.md`・`cli:templates/codex/agents/specdojo-orchestrator.toml`・`cli:templates/opencode/agents/specdojo-orchestrator.md`・`cli:templates/antigravity/orchestrator.md` と、その写し（`cli:.agents/specdojo-orchestrator.agent.md`・`cli:.github/agents/specdojo-orchestrator.md`・`cli:.claude/agents/specdojo-orchestrator.md`・`cli:.codex/agents/specdojo-orchestrator.toml`・`cli:.opencode/agents/` の orchestrator）。
  - 安全の節:「`sync`（または互換の `register_sync`）を有効にした project」→「`sync` を有効にした project」。
  - 別の project への起票の段落: 同じく「`sync`（または互換の `register_sync`）を有効にした project では」→「`sync` を有効にした project では」とし、末尾に「設定に `register_sync` が残っていると読み込みが止まるので、登録簿運用ガイドの移し替えの手順を案内する」を足す。
  - skill（`cli:templates/agent-skills/specdojo-onboarding/SKILL.md` 28 行目と `cli:.agents/skills/specdojo-onboarding/SKILL.md`）:「（`current_project`・`projects`・`repos`・`catalog_path`・`external_projects`・`sync`・`register_sync`）」→「（`current_project`・`projects`・`repos`・`catalog_path`・`external_projects`・`sync`）」。読み込みが `register_sync` で止まるときは、エラーの文言と `notice list` の案内に従う一文を足す。
- 採点と実際の実行での確かめは、オーケストレーターが行う。

### 5.4. CHANGELOG に書く事項

区分: 破壊的変更（0.19.0）。

文案:

- `register_sync` を廃止した。共有の設定・手元の設定のどちらにあっても、設定の読み込みが `sync` への書き換え方と移行の手順の場所を示すエラーで止まる。0.19.0 は古いブランチ `project/<project-id>/register` を読まない。移行: 0.19.0 へ上げる前に、0.18.x のまま (1) 実行中の run を止め、古いブランチへ記帳した各 clone で `specdojo register branch-push --project <project-id> --dry-run` を流して未公開の記帳を公開する、(2) 統合ブランチで `specdojo register branch-merge --project <project-id>` を流す、(3) 統合ブランチの先端から `project/<project-id>/sync/register` と `project/<project-id>/sync/exec-events` を作って push する、(4) 設定の `register_sync` を `sync` に置き換える、(5) `register branch-push` で `sync/routine-reports` を作る。そのうえで 0.19.0 に上げる。上げた後に気づいたときは `npm install -D specdojo@0.18.0` で一度戻して同じ手順を流す。詳しくは登録簿運用ガイドの「専用ブランチを register_sync から sync へ移し替える」。
- 旧設定の置き場（`.specdojo/exec-agent.yaml`、`exec-strategy-*.yaml` の `rate_limit_policy`）を読まなくなった。残っていると exec は既定値で動かずに移す先を示して止まる。移行: 値を `.specdojo/exec-defaults.yaml` へ移し、古いファイルまたはキーを消す。
- `exec scaffold` を廃止した。何も書かず、代わりの `specdojo config scaffold --provider <name>` または `specdojo config scaffold --viewpoints` を示して終了コード 1 で止まる。
- `doctor` と `notice list` は、設定が読み込みで止まるときも、当てはまる移行のお知らせと読み込みのエラー（原因と直し方）を示す。移行のお知らせ `register-sync-removal-0-19`・`legacy-agent-settings-0-19` を足した。
- `config scaffold --github-actions` が作る workflow は、`project/*/register` を同期ブランチとして push の検査から外さなくなった。

## 6. 関連ドキュメント

- [[prj-0001:pjr-xfvy-stable-contracts-before-v020]]（根拠: 決定 2）
- [[specdojo:register-operation-guide]]（移し替えの手順）
- [[specdojo:specdojo-config-reference]]
- [[specdojo:command-reference]]
- [[specdojo:exec-config-guide]]
- [[specdojo:git-branching-standard]]
