---
specdojo:
  id: prj-0001:pjr-4xw9-guard-worktree-git-pointer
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
  registered_at: "2026-12-27T16:57:38Z"
  due_on: null
  completed_at: "2026-12-27T18:09:40Z"
  conclusion: agent の終了の後、git を流す前に .git とその指す先を起動の前と比べ、違えば止め、その作業ツリーでは git を流さないようにした
  derived_from:
    - PJR-W3MW
  commit_type: fix
  commit_scope: exec
---

# PJR-4XW9 agent が作業ツリーの .git を向け直したら、git を流す前に止める

## 1. 概要

作業ツリーの .git を別の置き場へ向け直すと、runner の git が agent の書いた設定のコマンドを実行する。起動の後、最初に確かめて止める。

## 2. 入力

- 由来: Fable の監査（PJR-W3MW、2026-12-28）の S-08・S-09（重さ 高・中）
- 根拠と再現の手順は、PJR-W3MW の対応結果にある
- オーケストレーターが、S-08 の向け直しで `git status` がスクリプトを起動することを再現した。S-09 は `register build` では再現しなかった

## 3. 完了条件

- agent の終了の後、runner が作業ツリーで git を流す前に、`.git` の中身と、指す先の `gitdir`・`commondir` が起動の前と同じかを確かめ、違えば止める。止めた後の記録と再開でも、向け直された置き場で git を流さない。
- プロダクトの作業ツリーにも同じ確かめが効く。
- 一時の場所で、`core.fsmonitor` を書いた置き場へ向け直しても、スクリプトが起動しないことをテストで確かめてある。
- claude の配布の設定で `.git` への書き込みが拒まれるかを調べ、結果を書く。
- 作業ツリーの `.env`（監査の S-09）は、runner が流す `specdojo` のどの操作で効くかを調べ、守る必要があれば直し方の案を書く。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。保護された設定の変更が要るときは、差分の案を対応結果と報告の `handoff` に書く。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- agent に許す範囲を広げない。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ                                                                                          |
| --- | -------------------------------------- | ---- | ---- | --------------------------------------------------------------------------------------------- |
| 1   | PJR-W3MW の対応結果を読み、再現を試す  | DEV  | done | 一時のリポジトリで S-08 を再現した（足したテストの最後の確かめ）。S-09 はコードを読んで調べた |
| 2   | 直してテストを足す                     | DEV  | done | 足したテスト 8 件だけを流して通した。全件は親の検証で確かめる                                 |
| 3   | 文書を日英で合わせ、対応結果にまとめる | DEV  | done | exec 設定ガイドと exec 運用ガイドの日英を直した                                               |

## 5. 対応結果

### 5.1. 直した内容

agent の終了の後、runner が git を流す前に、`.git` とその指す先をファイルだけで読んで起動の前と比べる。違えば `agent-git-state-write`（`fields=git-dir`、プロダクトは `<name>:git-dir`）で止める。守りは 3 層にした。

| 層                   | 動き                                                                                                                                                                                                                                                                                                      | 場所                                                                                                                                  |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| 起動前後の比較       | `.git` の種類と中身、指す先の Git ディレクトリと共有ディレクトリの実体のパス、Git ディレクトリの `commondir`・`gitdir`・`config.worktree` を比べる。保護対象の設定の検査（`git check-ignore` を流す）よりも先に確かめる。project とプロダクトの作業ツリーの両方、4 つの起動経路すべてに効く               | `cli:src/shared/git-pointer.ts`、`cli:src/exec/agent-git-state.ts`、`cli:src/exec/run/agent.ts` ほか起動の 3 か所                     |
| 止めた後の記録       | 変化を見つけた作業ツリーを、そのプロセスの間は「git を流さない場所」として覚える。`gitResult`・`gitResultAsync`・`gitProbe` は git を起動せずに失敗を返す。申し送りはファイルから読んだ前後だけを書き、executor の証跡は変更の一覧と差分の要約を空にして記録する                                          | `cli:src/shared/git.ts`、`cli:src/exec/evidence.ts`、`cli:src/exec/result-reporter-body.ts`、`cli:src/exec/agent-protected-config.ts` |
| 再開など後のコマンド | task の作業ツリーを探す `findExecWorktree` と `ensureExecWorktree` が、`.git` が元のリポジトリの `worktrees/` の直下を指し、共有ディレクトリが同じかを確かめる。違えば git を流す前に `worktree-git-pointer:` で止める。前の状態の記録に頼らないので、別のプロセスの再開・commit・merge・cleanup でも効く | `cli:src/exec/worktree.ts`                                                                                                            |

- テスト: `cli:tests/src/exec/agent-git-pointer.integration.test.ts`（8 件）。一時の場所で、`core.fsmonitor` を書いた置き場へ `.git` を向け直し、比較・記録・`git status` と `git diff` の呼び出し・再開時の検索のどれでもスクリプトが起動しないことを確かめる。同じテストの最後で、守りの外から `git status` を流すとスクリプトが起動することも確かめてある（S-08 の再現）。`commondir` の書き換え、`config.worktree` の追加、主の作業ツリーの `.git` の差し替え、プロダクトの作業ツリーも含む。
- 文書: [[specdojo:exec-config-guide|exec 設定ガイド]]（フィールドの表に `git-dir`、確かめの順と後のコマンドの説明）と [[specdojo:exec-operation-guide|exec 運用ガイド]]（`git-dir` と `worktree-git-pointer:` からの復旧）を日英で直した。英語版の `translated_from.source_hash` も合わせた。
- agent に許す範囲は広げていない。保護された設定・`CHANGELOG.md`・文書の `status` は変えていない。本項目の直しに、保護された設定の変更は要らない。
- _ASSUMPTION_: `config.worktree` は完了条件の文言（`.git` の中身・`gitdir`・`commondir`）に無いが、比較に入れた。`git config --local` に出ず、作業ツリーごとの設定として `core.fsmonitor` を書ける同じ種類の穴のためである。中身は記録に出さない。

### 5.2. claude の配布の設定で `.git` への書き込みが拒まれるか

本 run（claude の executor、`.specdojo/claude/settings.edit.json`）で、無害な場所（`tmp/pjr-4xw9-probe/.git`、中身は Git の指す先として無効な文字）に対して試した。

| 経路                                                    | 結果                                                                                                     |
| ------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Write の道具で `.git` という名前のファイルを作る        | 拒まれた（`sensitive file` として承認を求められ、headless では書けない）。設定の `Edit(**)` では通らない |
| `git log -1 --format=format:<文字> --output=<dir>/.git` | 書けた。`Bash(git log*)` の許可に当たり、中身も agent が決められる                                       |

- 設定の `deny` に `.git` の行は無い。Write の拒否は provider 自身の動きで、配布の設定によるものではない。
- つまり claude の executor は、許可済みの `git log`・`git diff`・`git show` の `--output` で、作業ツリーの `.git` を書き換えられる。provider の設定だけでは防げないため、今回の runner の側の確かめが要る。`--output` の経路そのものは PJR-W3MW の S-02・S-03 の範囲で、本項目では塞いでいない。
- 実際の作業ツリーの `.git` は書き換えていない（本 run を壊すため）。codex など他の provider は試していない。

### 5.3. 作業ツリーの `.env`（S-09）

コードを読んで調べた。実行では確かめていない。

- `.env` は `loadEnv` と `loadConfig`（`cli:src/shared/specdojo-config.ts`）が、渡された置き場の直下から読み、`specdojo` のプロセスの環境変数へ足す。既にある変数は上書きしない。名前の制限は無い。
- 効くのは、task の作業ツリーを置き場として起動する `specdojo` と、その子プロセスである。該当するのは、作業ツリーの commit の hook（`tools/specdojo-pre-commit.mjs` が流す `register build`・`catalog validate` など）、親の検証の npm script が呼ぶ `specdojo`、runner が作業ツリーを置き場に `loadConfig` を呼ぶ箇所である。最後のものは runner 自身の環境変数が変わるため、その後に runner が流すすべての子プロセスへ及ぶ。該当する呼び出しを全件は洗っていない。
- `gitEnvironment()` が除くのは `GIT_DIR` などの場所の変数だけである。`.env` に `GIT_CONFIG_COUNT`・`GIT_CONFIG_KEY_0=core.fsmonitor`・`GIT_CONFIG_VALUE_0=<スクリプト>` を書けば、その `specdojo` が流す git で S-08 と同じことが起きうる。`NODE_OPTIONS` は Node の子プロセスを起動する操作でだけ効くので、オーケストレーターの `register build` で再現しなかったことと合う。
- `.env` は ignore 済みで、保護の一覧にも変更の一覧にも出ない。上の `--output` の経路で agent が書ける。
- 守る必要がある。直し方の案は次のとおり。別の項目での対応を勧める。
  1. 起動前後の比較に、作業ツリー直下の `.env` と `.env.*` の指紋を足し、変われば `agent-config-write` で止める。保護の一覧（`PROTECTED_EXACT_PATHS`）と provider の設定の `deny` に `.env` を足すため、保護された設定（`.specdojo/claude/settings.*.json` など、配布の雛形）の変更を伴う。記録には中身を出さない（PJR-W3MW の S-10 と合わせる）。
  2. `loadEnv` が取り込む名前を絞る。`NODE_OPTIONS`、`GIT_` で始まる名前、`npm_config_` で始まる名前、`PATH`、`LD_PRELOAD` などを取り込まないか、`SPECDOJO_` で始まる名前だけを取り込む。利用者が `.env` に置いている値への影響を先に調べる。
  3. runner が task の作業ツリーを置き場に設定を読むときは、`.env` を読まない読み方にする。

### 5.4. CHANGELOG に書く事項

- 区分: Security（無ければ Fixed）
- 文案: agent が作業ツリーの `.git` を別の置き場へ向け直すと、その後に runner が流す Git が置き場の設定（`core.fsmonitor` など）のコマンドを実行する問題を直した。agent の終了の後、Git を流す前に `.git` とその指す先を起動の前と比べ、違えば `agent-git-state-write`（`fields=git-dir`）で止める。止めた後の記録と、再開・commit・merge・cleanup でも、その作業ツリーで Git を流さない（`worktree-git-pointer:`）。プロダクトの作業ツリーにも効く。

### 5.5. 残課題

- in-place の実行は、止めた run の中では git を流さないが、別のプロセスで再開するときの確かめは無い。主の作業ツリーの `.git` の正しい形を、記録なしでは決められないためである。
- 止めた後に git を流さない仕組みは、`gitResult` などの共通の入口と、証跡・保護対象の検査の直接の起動に入れた。移行の道具や `validate-records` などの直接の起動は通らない。止めた後の経路でそれらが作業ツリーを場所にして流れないことは、全件は追っていない。再開の入口の確かめで、別のプロセスの経路は止まる。
- `worktree-git-pointer:` で止まった作業ツリーは、`exec worktree cleanup` でも片付かない（`git worktree remove` が中で `git status` を流すため、止めるのが正しい）。ディレクトリを消して主の作業ツリーで `git worktree prune` を流す。運用ガイドに書いた。
- 似た穴（推測、未確認）: agent が共有の `.git/config` に `core.fsmonitor` を書き、同時に保護対象のファイルも変えると、local config の比較より先に、保護対象の検査の記録が `git status` と `git diff HEAD` を流す。起票を勧める。直し方の案は、local config の比較を保護対象の記録より先にするか、記録の git に `-c core.fsmonitor=false` などを付けることである。
- 確かめ用のファイルが task の作業ツリーに残っている（`tmp/pjr-4xw9-probe/` の `.git`・`note.txt`）。`rm` が拒まれて消せなかった。`tmp/` は commit の対象外である。
- 全件のテストと lint は流していない。親の検証で確かめる。

## 6. 関連ドキュメント

- [[prj-0001:pjr-w3mw-agent-guard-audit-fable|PJR-W3MW]]: 由来の監査（S-08・S-09 の根拠と再現の手順）
- [[specdojo:exec-config-guide|exec 設定ガイド]]: `git-dir` のフィールドと確かめの順
- [[specdojo:exec-operation-guide|exec 運用ガイド]]: `git-dir`・`worktree-git-pointer:` からの復旧
