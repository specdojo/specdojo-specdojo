---
specdojo:
  id: prj-0001:pjr-0etk-agent-cli-role-guard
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
  registered_at: "2026-12-25T21:58:24Z"
  due_on: "2026-12-28"
  completed_at: "2026-12-25T23:36:37Z"
  conclusion: agent の環境では、CLI が読み取りと検査のコマンドだけを通し、commit・状態遷移・実行・設定の書き出し・push を入口で拒むようにした
  derived_from:
    - PJR-E5GJ
  commit_type: fix
  commit_scope: exec
---

# PJR-0ETK agent が specdojo のコマンドから commit や状態遷移をできないようにする

## 1. 概要

executor などの agent が specdojo git・register・exec run を通じて、許されない commit・別リポジトリの操作・状態遷移をできる穴を、CLI の入口で塞ぐ

## 2. 入力

- 2026-12-26 の監査で見つかり、indie が同じ日に起票と対応を承認した
- E5GJ の F-01（確認済み）: `src/git/git.ts` は `SPECDOJO_AGENT_ROLE` を見ない。agent が commit・reset・config などと、`-C` で作業の場所の外のリポジトリの操作をできる
- E5GJ の F-06（推測）: agent が register close・register add --commit・register branch-push・exec run・config scaffold --force などを実行できる。拒むのは `guarded-push` と同期ブランチの取り込みだけ
- `specdojo git` は worktree で並行して動く run と同じロックに並べるための入口で、オーケストレーターは使い続ける

## 3. 完了条件

- `SPECDOJO_AGENT_ROLE` がある環境では、`specdojo git` は読み取りのコマンドだけを通し、書き込みのコマンドと、`-C`・`-c`・`--git-dir`・`--work-tree` による別の場所・設定の指定を拒む。拒む文に理由と、runner が commit することを書く。
- 同じ環境で、登録簿の状態遷移・起票・push、exec の実行と記帳、設定の書き出しなど、runner が担う操作を CLI の入口で拒む。読み取りと検査（`exec validate`・`index`・`kata show`・`trace` の読み取りなど）は通す。
- 先に、agent の環境で今使われている書き込みのコマンドを plan・agent の定義・skill・Job・hook・runner の子プロセスから洗い出して対応結果に一覧にし、正しい使い方（個票の本文の記入、runner が agent の環境を引き継いで起動する処理など）を壊さない。
- 新しいコマンドが増えたときに既定で拒む形にするか、一覧に足す形にするかを選び、理由を書く。
- 拒む場合と通す場合のテストがある。`SPECDOJO_AGENT_ROLE` が無い人とオーケストレーターの操作は変わらない。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 保護された設定の変更が要るときは、案を対応結果に書き、報告の `handoff` にも書く。
- 日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                                                             |
| --- | -------------------------------------------- | ---- | ---- | -------------------------------------------------------------------------------- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | agent の環境で使われているコマンドを洗い出し、既定で拒む形に決めた               |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | done | cli の入口と `specdojo git` を直し、テストとコマンドリファレンス（日英）を足した |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | 変えた範囲の単体テストは通過。整形と全件の検査は親の検証に任せた                 |

## 5. 対応結果

### 5.1. 実施内容

- CLI の入口（`cli:src/commands/cli-program.ts`）に、すべてのコマンドの action の前に動くガードを付けた。`SPECDOJO_AGENT_ROLE` がある環境では、通す一覧（`cli:src/shared/agent-role.ts` の `agentAllowedCommands`）にあるコマンドだけを通し、ほかは処理を始める前に終了コード 1 で拒む。
- `specdojo git`（`cli:src/git/git.ts`）は、同じ環境では読み取りのコマンドだけを通す。書き込みができるコマンド、`-C`・`-c`・`--config-env`・`--git-dir`・`--work-tree`・`--namespace`・`--bare`、`--output`、`grep -O` は、設定とロックの解決より前、Git を起動する前に拒む。
- 拒む文は、agent の環境であること（理由）と、commit・状態遷移・push は agent の終了後に runner が行うことを書く。
- `SPECDOJO_AGENT_ROLE` が無い人とオーケストレーターの経路には手を入れていない。全コマンドが拒まれないことをテストで確かめた。
- コマンドリファレンス（`specdojo:command-reference-orchestrator`）の「git」に agent の環境での扱いを足し、「executor・reporter の環境で通すコマンド」の節を新設した。英語版も同じ内容に直し、翻訳元のハッシュと日付を更新した。

### 5.2. agent の環境で使われているコマンドの洗い出し

| 出どころ                                                                        | 使われているコマンド                                                                                                                                                                   | 扱い                                                                                                                             |
| ------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| plan の共通規約（`xp-common-conventions-template` の検査表）                    | `catalog validate`・`catalog build`・`register build`・`exec refresh`・`index build`                                                                                                   | 通す（生成物の作り直しと検査で、commit・状態遷移を伴わない）                                                                     |
| exec の指示（`.github/instructions/specdojo-exec-workflow.instructions.md`）    | `exec validate`                                                                                                                                                                        | 通す（`--commit` だけ拒む）                                                                                                      |
| review の共通規約（`xrp-common-conventions-template`）                          | `grade list`                                                                                                                                                                           | 通す                                                                                                                             |
| provider の起動（`exec-defaults.yaml` の `command_template`）                   | `agent launch`（runner が agent の環境を付けて起動する）                                                                                                                               | 通す                                                                                                                             |
| hook（cli の `lefthook.yml`、project の `tools/specdojo-pre-commit.mjs`）       | `git --warn-unlocked`・`register branch-guard`・`register build`・`catalog validate`・`catalog build`・`exec refresh`・`index build`・`trace touched`                                  | 通す（commit は runner が agent の環境の外で行うが、agent の環境で動いても止まらないようにした）                                 |
| `build` の子プロセス                                                            | `exec refresh`・`catalog build`・`register build`・`yaml-pages build`・`dashboard build`・`index build`                                                                                | 通す（親の `build` も通す）                                                                                                      |
| runner の子プロセス（`exec queue run`・`job`・`routine`・`watch` の自己再起動） | `exec run` など                                                                                                                                                                        | 変わらない（runner は agent の環境を持たず、子も引き継がない。agent が runner を起動する経路は入口で拒む）                       |
| agent の定義・skill・Job                                                        | executor・reporter 向けの定義に書き込みのコマンドの指示は無い。skill と `orchestrator.md` の `register add`・`register close`・`exec run`・`guarded-push` などはオーケストレーター向け | 拒む（agent の環境で使う正しい経路が無い）                                                                                       |
| cli のテスト                                                                    | fixture の中で CLI を runner・人として起動する                                                                                                                                         | `tests/setup/git-environment.ts` で目印を消し、executor がテストを流しても拒まれないようにした。目印を使うテストは自分で設定する |

個票の本文の記入はファイルの編集で、CLI を通らないため影響しない。既存の `exec plan` の取り込みの抑止（`sync-intake`）と `guarded-push` の拒否は、入口を通らない呼び出しに備えて残した。

### 5.3. 選んだ形と理由

- 新しいコマンドは既定で拒む。通す一覧に足し忘れても、agent が commit・状態遷移・push をできる穴にならないため。足し忘れの害は「読み取りのコマンドが agent から使えない」だけで、拒む文で気づける。一覧の経路が実在することと、一覧に無いコマンドがすべて拒まれることをテストで確かめる。
- 拒むコマンドは `--dry-run` を付けても拒む。オプションごとの例外を増やすと一覧の見通しが悪くなり、agent が dry-run を使う場面も無いため。
- `exec plan` は拒む側にした。plan は runner が作って agent へ渡すもので、agent が作る経路が無いため。
- `specdojo git` の `branch`・`tag`・`remote`・`config`・`stash`・`worktree`・`reflog` は、読み取りの使い方もあるが同じ名前で書き込めるため拒む。読み取りは `for-each-ref`・`show-ref`・`log` などで足りる。
- `index build` は通す。共通規約と hook が使い、`.specdojo/doc-index.json` の変更は runner の保護された設定の検査が別に見ているため。

### 5.4. 成果物

- `cli:src/shared/agent-role.ts`（通す一覧・判定・入口のガード）
- `cli:src/commands/cli-program.ts`（ガードの取り付け）
- `cli:src/git/git.ts`（`agentGitRefusal` と呼び出し）
- `cli:tests/src/commands/agent-role-guard.test.ts`（新規）、`cli:tests/src/git/git.test.ts`、`cli:tests/setup/git-environment.ts`
- `cli:docs/ja/specdojo/references/command-reference-orchestrator.md`、`cli:docs/en/specdojo/references/command-reference-orchestrator.md`

### 5.5. 検証

- `npm --prefix <cli> run test:unit -- tests/src/commands/agent-role-guard.test.ts tests/src/git tests/src/shared/command-stability.test.ts tests/src/shared/command-shape.test.ts` は 229 件通過。文書を直した後の `tests/src/commands/agent-role-guard.test.ts`・`tests/src/git/git.test.ts`・`tests/src/docs` は 316 件通過。
- 変えた 8 ファイルとこの個票に `npx prettier --write` を流した。cli の 8 ファイルは変更なし（整形済み）で、日本語版の内容は英語版に記録した翻訳元のハッシュと一致したままである。
- 実物の CLI を `SPECDOJO_AGENT_ROLE` 付きで起動する確かめは、sandbox で起動できなかった（承認が要るコマンドとして止まる）。同じ経路は `createProgram()` を通すテスト（`guards the real program`）で確かめた。
- 型検査・lint・全件のテストは親の検証で確かめる。

### 5.6. CHANGELOG に書く事項

- 区分: Changed（experimental の `git` と、agent の環境での CLI 全体の動き）
- 文案: executor・reporter の環境（`SPECDOJO_AGENT_ROLE` がある環境）では、CLI は読み取りと検査のコマンドだけを通し、登録簿の起票と状態遷移、exec の実行と記帳、設定の書き出し、push などを入口で拒むようにした。`specdojo git` は同じ環境で読み取りだけを通し、書き込みのコマンドと `-C`・`-c`・`--git-dir`・`--work-tree` などの指定を拒む。人とオーケストレーターの操作は変わらない。

### 5.7. 保護された設定の変更

要らない。executor の権限設定（`.specdojo/claude/settings.edit.json` の `Bash(specdojo *)` の許可）はそのままで、拒否は CLI が行う。

### 5.8. 残課題

- この入口は誤った呼び出しを止めるもので、認証ではない。`env -u SPECDOJO_AGENT_ROLE` で目印を消す呼び出し、`specdojo` を通さない `git commit` は止めない。後者は runner の Git の状態の検査が検知する。目印を消す呼び出しを権限設定で拒むかは、元の監査（PJR-E5GJ）の残りとして判断が要る。
- `cli/tmp/` に作業用のファイル（`dump-tree.ts`・`tree.txt`）が残った。sandbox で削除を実行できなかったため。commit の対象外で、消してよい。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-e5gj-audit-agent-permission-guards]]
