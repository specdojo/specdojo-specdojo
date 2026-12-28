---
specdojo:
  id: prj-0001:pjr-kct1-v0230-audit-exec-and-git
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: ARC
  registered_at: "2026-12-28T12:12:27Z"
  due_on: "2026-12-29"
  completed_at: "2026-12-28T17:35:49Z"
  conclusion: 実行・Git まわりの監査を終えた。公開を止める指摘は無い。中 2 件と低 4 件は直しを起票し、残りは変更履歴で扱うか見送る。
  derived_from:
    - PJR-YWP2
---

# PJR-KCT1 0.23.0 の実装を監査する（agent の実行・Git・push）

## 1. 概要

0.22.3 から 0.23.0 の統合ブランチまでの差分のうち、agent の実行・Git・push・共有の処理を読み、公開の前に直すことを挙げる。

## 2. 入力

- 対象は specdojo-cli の `v0.22.3` から `feature/next-0230` までの差分のうち、`src/exec/`・`src/git/`・`src/shared/`・`templates/` と、そのテスト
- 0.22.3 の直し（PJR-Q1TN・PJR-VSDW）は、まだ `feature/next-0230` に入っていない。入れていないことによる差は指摘に数えず、取り込むときに衝突や打ち消しが起きる箇所を挙げる
- 各項目の目的は、差分の commit の `Refs:` にある登録簿の個票で確かめる

## 3. 完了条件

- 差分を読み、誤動作・データの消失・守りの後退・後方互換の崩れ・複数の変更の組み合わせで起きる問題を、重さ・場所・再現の筋道・直し方の案の表で書いてある。読まなかった範囲を書いてある
- 指摘ごとに、該当のコードを読み直して実際に起きるかを確かめてある。確かめられないものは、確かめていないと書いてある
- 0.22.3 を取り込むときに気をつける箇所を挙げてある
- 直しは行わず、変えるのはこの個票だけ。検査は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                                                                                                | 担当 | 状態 | メモ                                                                           |
| --- | --------------------------------------------------------------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------ |
| 1   | `v0.22.3...feature/next-0230` の `src/exec/`・`src/git/`・`src/shared/`・`templates/` の差分を読む  | ARC  | done | 60 ファイル、追加 3861 行・削除 461 行。基点は `08e8005a`（v0.22.2 の merge）  |
| 2   | 指摘の候補ごとに、該当のコードを読み直して起きるかを確かめる                                        | ARC  | done | 実行はしていない。確かめ方は指摘の表の列に書いた                               |
| 3   | 0.22.3（`08e8005a..v0.22.3`）と重なるファイルの hunk の位置を比べ、取り込みで気をつける箇所を挙げる | ARC  | done | agent は `git merge-tree` を流せないため、衝突の有無は hunk の位置からの見立て |
| 4   | 指摘・読まなかった範囲・取り込みの注意をこの個票に書く                                              | ARC  | done | 直しは行っていない                                                             |

## 5. 対応結果

### 5.1. 実施内容

- specdojo-cli の `v0.22.3...HEAD`（`HEAD` は `feature/next-0230` の `80fd8fda`）の差分を、`src/exec/`・`src/git/`・`src/shared/`・`templates/` について全部読んだ。目的は commit の `Refs:` の項目（PJR-YWP2・PJR-3CQY・PJR-2FQZ・PJR-KCDX・PJR-FF88・PJR-65DF・PJR-J834・PJR-7F1M・PJR-67HY・PJR-0RYK・PJR-T9D1・PJR-VKDS・PJR-QTPK・PJR-1QP2）の題名で確かめた。個票の本文は読んでいない。
- 公開を止める重さの誤動作・データの消失・守りの後退は見つからなかった。指摘は中 2 件・低 7 件で、どれも直しは行っていない。
- 変えたのはこの個票だけである。

### 5.2. 指摘

確かめ方の「読み直し」は、該当のコードを読み直して筋道が成り立つことを確かめた、という意味である。どの指摘も実行しての再現はしていない。

| No  | 重さ | 場所                                                                                | 再現の筋道                                                                                                                                                                                                                                                              | 直し方の案                                                                                                                      | 確かめ方                                                                                |
| --- | ---- | ----------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 1   | 中   | `src/git/github-checks.ts` の `gh` と待機のループ                                   | `wait-checks`・`guarded-push --wait-checks` の待機中に、`gh api` が 1 回だけ 0 以外で終わる（通信の瞬断・502 など）。ループが続けるのは 30 秒の打ち切り（`RequestTimeout`）だけなので、待機は終了コード 8 で終わる。既定で最長 30 分待つ処理が、1 回の失敗で終わる      | 認証・`gh` なし・引数の非対応を除く要求の失敗は、連続の回数に上限を置いて次の周回へ回す                                         | 読み直し                                                                                |
| 2   | 中   | `src/git/github-checks.ts` の `PASSED` と `actions/runs?head_sha=` の取得           | 同じ commit に `push` と `pull_request` の両方で workflow が起き、`concurrency` の `cancel-in-progress` で片方が `cancelled` になる。`cancelled` は失敗に数えるので、残りが全部通っても終了コード 7 になる。ほかのブランチで前に失敗した同じ commit の run も数える     | 同じ workflow の新しい run が通っている `cancelled` を失敗から外す。または、数える範囲（commit の全 run）をコマンドの説明に書く | 読み直し。GitHub の応答は確かめていない                                                 |
| 3   | 低   | `src/exec/queue.ts` の `runQueue` の `stopAt`                                       | `--on-lane-failure continue` の queue で、ある列の `stop` の段が失敗する。ほかの列は走り続けるが、記録の `state` はその時点で `stopped` になり、`exec queue status` は走っている間も `stopped` と `current=step` を並べて出す                                           | `on_lane_failure` が `continue` のときは、`state` を止まった形にするのを、走る段が無くなった確定の時にする                      | 読み直し                                                                                |
| 4   | 低   | `src/git/integrate.ts` の `resolveTarget`                                           | `repos[].integration_branch` を書いていないプロダクトで `git integrate --repo` を流す。統合先は `develop` に決まる。`exec run` は同じ設定で今のブランチを統合先にする（`src/exec/task-repos.ts`）ので、`develop` 以外で運用している場合は「`develop` にいない」で止まる | 統合先の解決を `exec run` と同じ関数にそろえる。そろえないなら、止めるときの文に `integration_branch` を書くよう足す            | 読み直し。止まる側に倒れるので、誤った統合は起きない                                    |
| 5   | 低   | `src/exec/core.ts` の `resolveClaimOwner`（既定の引数の `loadProjectRolesForOpts`） | `pm-roles.yaml` に形の合わないコードや重複がある project で `exec claim`・`exec complete` を流すと、`Invalid role definition` で止まる。0.22.3 までは schema の検査で出るだけで、claim と complete は通っていた                                                         | 変更履歴に「`pm-roles.yaml` の誤りで claim と complete が止まる」と書く。`doctor` で前もって知らせる                            | 読み直し。0.22.3 の schema は 8 コードの列挙なので、schema に合う既存の定義は止まらない |
| 6   | 低   | `src/exec/run/register-mode.ts` の `flushDeferredIntake` と `register-finalize.ts`  | sync の project で複数の項目を流し、統合が済んだ後、run の終わりの取り込みの前にプロセスが強制終了する。review への遷移は sync ブランチにあるが、統合先の個票と一覧は `start` のまま残る。次の `exec run` の開始時の取り込みか `register branch-merge` で入る           | 中断した run の後に `exec status` か次の run の冒頭で、取り込み待ちの項目を知らせる                                             | 読み直し。`exec stop` や signal の経路で `finally` が走るかは確かめていない             |
| 7   | 低   | `src/exec/run/read-only-item.ts` の案内と検査                                       | 調べるだけの項目の executor へは、段の指示が「作業用のファイルは worktree の `tmp/`」と言い、後ろの節が「リポジトリの外」と言う。`tmp/` を ignore していないリポジトリで前者に従うと、変更の検査（`worktreeStatusPaths`）に当たって run が止まる                        | 調べるだけの項目では、段の指示から `tmp/` の文を外す。または、検査で `tmp/` を数えない                                          | 文言は読み直し。`worktreeStatusPaths` が `tmp/` を落とすかは確かめていない              |
| 8   | 低   | `src/shared/agent-read-deny.ts` の `claudeMatches`                                  | `.claude/settings.json` の拒否が `Read(./name)` の形のとき、先頭の `./` を落とした後に `/` が残らなければ、どの階層の同じ名前にも当たると判定する。同じ名前の個票があると、読めるはずの個票で `exec run` を始めない                                                     | `./` で始まる型は、最上位からの型として扱う                                                                                     | 読み直し。Claude Code が `./` をどう解釈するかは確かめていない。止まる側に倒れる        |
| 9   | 低   | `src/exec/queue-command.ts` の `executeQueueStep`                                   | `--parallel` が 2 以上の queue では、段の種類を問わず `--if-busy wait` を足す。`exec run --auto` などの schedule の段は共有できない lock を待つので、register の段が入れ替わりで主の lock を持ち続ける間、始まらない                                                    | 並列の queue に schedule の段を混ぜたときの待ち方を説明に書く。待ちに上限を付ける                                               | lock の取り方（`src/exec/run/lock.ts`）は読み直し。待ち続ける長さは確かめていない       |

### 5.3. 読んで問題が無かった箇所

次は疑って読み直し、問題が無いと確かめた箇所である。

- 線形の統合の判定（`linearIntegrationCommit`）は、trailer に exec ブランチの先端の SHA を持つ。reopen の後に同じ名前の exec ブランチへ commit が増えると一致しなくなるので、`saveExecBranchWork` の `integrated` で未統合の commit の退避を飛ばすことはない。
- 翻訳元の版の注記（`withTranslationSourceNote`）は trailer の段落の前に入り、`Integrated-Exec-Commit` と `Refs:` が最後の 2 行という線形の統合の証明を崩さない。
- `git integrate` は、signal を受けても Git の子プロセスの終了を待ってから元へ戻す。`main`・`master`・`exec/`・sync ブランチは対象にならず、agent の役割の環境では拒む。
- 並列の queue が足す `--if-busy wait` は、`grade run`・`exec run`・`exec resume` のどれも受け付ける。`--join` の段が主の run より先に lock を取っても、主の run は共有できる lock として後から取れる。
- 調べるだけの項目は、executor の段の後・in-place の終わり・統合の直前の 3 か所で変更を検査する。reporter の段がプロダクトを変えても統合の前に止まる。
- `finalize.require_approval` の判定は `exec complete` の 1 か所だけが呼び、既定（false）では止める条件が 0.22.3 と変わらない。
- `.gitignore` へ足す秘密情報の行は既存の行の前に入り、利用者の後ろの行が勝つ。

### 5.4. 読まなかった範囲

- テスト（`tests/` の 72 ファイル、追加 7887 行）は、変わったファイルの一覧と、0.22.3 と重なる `tests/src/git/agent-file-survey.integration.test.ts` の該当箇所だけを見た。中身の妥当さは読んでいない。
- 対象のディレクトリの外は読んでいない。`wait-checks`・`git integrate`・`exec queue` の引数を受ける側、`register review --response-file`・`--skip-if-review`・`mergeRegisterBranch` の `needs` の実装、`src/register/`・`src/catalog/`・`src/init/`・`src/grade/` の変更が当たる。
- `src/exec/` のうち、差分に出ない既存の関数は、指摘の確かめに要った所だけを読んだ（`worktree-ops-merge.ts`・`run/lock.ts`・`run/sync-intake.ts`・`register-worktree.ts` の一部）。
- 個票（`Refs:` の先）の本文と完了条件は読んでいない。題名から目的を読んだ。
- どのコマンドも実行していない。GitHub・`gh`・並列の queue の動きは、コードからの見立てである。

### 5.5. 0.22.3 を取り込むときに気をつける箇所

0.22.3 の側（`08e8005a..v0.22.3`、52 ファイル）と 0.23.0 の側の両方が変えたファイルを、hunk の位置で比べた。`git merge-tree` は agent から流せないため、衝突の有無は見立てである。

| No  | 場所                                                                                                     | 起きること                                                                                                                                                                                                                                         | 取り込むときにすること                                                                                                   |
| --- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| 1   | `CHANGELOG.md`                                                                                           | 両側が先頭の同じ位置に節を足していて、衝突する                                                                                                                                                                                                     | 0.23.0 の節を上、0.22.3 の節を下に並べる                                                                                 |
| 2   | `tests/src/git/agent-file-survey.integration.test.ts`                                                    | 0.22.3 は `outputWith` に blame の時刻をそろえる置き換えを足した。0.23.0 の側はこの関数を `runGit` へ書き直し、同じ置き換えをすでに持つ。同じ行で衝突する                                                                                          | 0.23.0 の側を採る。0.22.3 の行を足し直すと、消した `outputWith` が戻る                                                   |
| 3   | `docs/en/specdojo/guides/exec-config-guide.md`・`docs/en/specdojo/references/command-reference-setup.md` | 両側が原文（ja）を別の箇所で直し、英訳の frontmatter の翻訳元の版の行が衝突する。本文と ja の原文は離れた箇所で、合わさる見込み                                                                                                                    | 片方の値を採らず、合わさった ja の原文から計算し直す。英訳の本文が両方の直しを含むことを確かめる                         |
| 4   | `src/catalog/catalog.ts` の import                                                                       | 0.23.0 の側は `getProjectRolesPath` を足し、0.22.3 は 2 行下の `loadEnv` を消す。間は 1 行で、衝突するかは確かめていない                                                                                                                           | 結果に `getProjectRolesPath` が残り、`loadEnv` が無いことを確かめる                                                      |
| 5   | `loadEnv` と `dotenv` の削除                                                                             | 0.22.3 は `loadEnv` と依存の `dotenv` を消す。0.23.0 の側で `loadEnv` を呼ぶのは 0.22.3 が直すファイルだけで、新しい呼び出しは足していない（検索で確かめた）。`package.json` は 0.23.0 の側が変えていない                                          | 取り込みの後に `loadEnv`・`env-file` を検索し、0.22.3 と同じ残り方かを確かめる。型の検査は親の検証で確かめる             |
| 6   | `.env` を読まなくなることと `wait-checks`                                                                | `wait-checks` は `gh` を今の環境変数で起動する。`.env` に `GH_TOKEN` を置いていた利用者は、取り込みの後は `not_authenticated`（終了コード 5）になる。0.22.3 の `doctor` は `.env` に残る `GH_TOKEN` を知らせる                                     | 0.23.0 の変更履歴か `wait-checks` の説明に、`gh` の認証は起動する側の環境で行うと書く                                    |
| 7   | 共有の Git の設定の検査（0.22.3）と、並列の queue・`--join`・`git integrate`（0.23.0）                   | 0.22.3 は、agent の実行の前後で共有の `.git/config` が変わると、ほかの検査の前に止め、その process で Git を流さない。0.23.0 は、agent の実行中に別の process が worktree とブランチを作る場面を増やす。並行する作業の変化を除く処理は読んでいない | 取り込みの後に、並列の queue と `--join` の統合テストを 0.22.3 の検査と合わせて流し、誤って止まらないことを確かめる      |
| 8   | `src/exec/messages/`・`src/shared/messages/`・`src/git/git.ts`・`src/shared/specdojo-config.ts`          | 両側が変えているが、離れた行で、衝突しない見込み。`src/dashboard/dashboard.ts`・`src/register/core.ts` も同じ                                                                                                                                      | 取り込みの後に、0.22.3 が足した文言の鍵（`protection.sharedConfig`・`doctor.envFile.*`）が en と ja の両方にあるかを見る |
| 9   | `.env` を置くテスト                                                                                      | 0.23.0 の側で足したテストが `.env` の読み込みに頼っていないかは確かめていない                                                                                                                                                                      | 取り込みの後の親の検証（単体・統合のテスト）で確かめる                                                                   |

0.22.3 が変えた `src/exec/agent-git-state.ts`・`src/exec/agent-protected-config.ts`・`src/shared/env-file.ts`・`src/shared/git-pointer.ts`・`templates/*/settings.edit.json` は、0.23.0 の側が変えていないので、そのまま入る。0.23.0 の `agent-read-deny.ts` が読むのは `Read(...)` の拒否だけで、0.22.3 が雛形へ足した `Edit(...)` の拒否は、個票の読み取りの判定に当たらない。

### 5.6. 残課題

- 指摘 1・2 は、公開の前に直すか、制約として説明に書くかを決める。
- 指摘 3〜9 は、0.23.0 の後でもよい。指摘 5 は変更履歴へ書く。
- 取り込みの注意 7 と 9 は、0.22.3 を取り込んだ後の検証で確かめる。

## 6. 関連ドキュメント

- [[prj-0001:pjr-ywp2-git-integrate-command|PJR-YWP2]]
- [[prj-0001:pjr-3cqy-guarded-push-wait-checks|PJR-3CQY]]
- [[prj-0001:pjr-2fqz-exec-queue-defaults-and-lanes|PJR-2FQZ]]
- [[prj-0001:pjr-kcdx-fewer-sync-merge-commits|PJR-KCDX]]
- [[prj-0001:pjr-65df-register-read-only-items|PJR-65DF]]
- [[prj-0001:pjr-j834-integrate-source-hash-conflict|PJR-J834]]
- [[prj-0001:pjr-q1tn-guard-red-team-fixes|PJR-Q1TN]]
- [[prj-0001:pjr-vsdw-stop-loading-dotenv|PJR-VSDW]]
