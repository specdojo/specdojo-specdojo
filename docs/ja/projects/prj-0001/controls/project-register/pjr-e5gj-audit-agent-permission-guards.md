---
specdojo:
  id: prj-0001:pjr-e5gj-audit-agent-permission-guards
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-25T15:28:30Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-26T06:52:41Z"
  conclusion: agent の権限の守りを一覧にし、11 件の指摘を場所・手順・重さ・直し方の案とともに残した
  derived_from:
    - PJR-NGHM
  commit_type: docs
  commit_scope: audit
---

# PJR-E5GJ agent の権限と守りの仕組みを監査する

## 1. 概要

仕様とガイドが約束する守りが実装で効くかを確かめる。直しはしない

## 2. 入力

- indie が 2026-12-26 の就寝前に、朝までの自律的な作業と claude の枠の活用を依頼した
- indie が 2026-12-26 の就寝前に「もっとできるのでは？」と述べ、朝までの作業を足した

## 3. 完了条件

- 対象: agent の権限の設定（provider とロールごと）、git の書き込みの制限、保護された設定の検査、認証情報の検査、別のリポジトリへの範囲の制限、登録簿と通知の文を agent が指示として扱うおそれ。
- 仕様・ガイドが約束する守りが、実装にあるか、どの provider で効かないかを一覧にしてある。
- すり抜けは一時の場所のリポジトリで害の無い操作だけを使って確かめ、本物の認証情報は読まない。
- 調べるだけで、コード・文書・設定・`CHANGELOG.md`・ほかの個票は変えない。書くのは本書の対応結果だけとする。
- 見つけたものは、場所（ファイルと行、または章）・起きること・再現の手順・重さ・直し方の案を表にする。実際に確かめたものと、読んで推測したものを分ける。
- 開いている登録簿の項目・本文に明示した未決と重なるものは、重なると書く。言い回しの好みは挙げない。
- 一時ファイルはリポジトリの外の一時の場所に作り、終わりに残さない。push・公開・外部への書き込みはしない。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                                                                                                             |
| --- | -------------------------------------------- | ---- | ---- | -------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | 仕様・設定・実装を読み、守りの一覧と直し方の案を対応結果にまとめた                                                               |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | done | 監査だけのため、本項目では直さない。high の 4 件と F-05 は PJR-0ETK・PJR-94X6 で直した。F-02・F-07〜F-10 は未起票、F-11 は見送り |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | 一時の場所のリポジトリで F-01 を確かめた。ほかは読んで推測したものとして分けて書いた                                             |

## 5. 対応結果

### 5.1. 実施内容

- 仕様（`sysd-cross-cutting-policy` の `scp-EXE-001`・`scp-GIT-004`・`scp-SEC-001`・`scp-SEC-002`、provider 別の `sysd-*-agent-settings`）、ガイド（`exec-config-guide` の「claude の edit executor に許すコマンド」）、設定（`.specdojo/claude/settings.*.json`・`.specdojo/exec-defaults.yaml`・`.opencode/agents/`・`.claude/settings.json`）、実装（cli の `src/exec/agent-protected-config.ts`・`agent-git-state.ts`・`worktree-ops-commit.ts`・`src/git/git.ts`・`src/git/guarded-push.ts`・`src/register/input.ts`・`src/orchestrator/attach-notify.ts`、project の `tools/specdojo-evidence-scan.mjs`）を読んだ。
- claude の edit executor として動いている本 run 自身で、権限の層が何を通し何を拒むかを確かめた。実機で起動していない provider（codex・copilot・opencode・antigravity）は、設定と設計を読んだ推測である。
- コード・文書・設定・`CHANGELOG.md`・ほかの個票は変えていない。push・公開・外部への書き込みはしていない。本物の認証情報と環境変数の値は読んでいない。

### 5.2. 守りの一覧

「効かない provider」は、その provider の第一層（permission・sandbox）で止まらないことを示す。runner の検査が後ろで止めるものは、その旨を書く。

| 守り                                    | 約束している場所                   | 実装                                                                                                | 効かない provider・範囲                                                                                                |
| --------------------------------------- | ---------------------------------- | --------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| agent は commit・Git 設定の変更をしない | `scp-GIT-004`、`exec-config-guide` | provider の deny と、起動前後の HEAD・local config の比較（`agent-git-state.ts`）                   | claude・opencode・copilot は `specdojo git` で通る（F-01）。比較は自分の worktree の HEAD と local config だけ（F-02） |
| agent は push しない                    | `CLAUDE.md`、各 provider の設計    | provider の deny、`guarded-push` と `specdojo git` の拒否                                           | 直接の形は全 provider で止まる。許された git の操作が起動するプログラム経由は残る（F-01、PJR-HPAW の残課題と重なる）   |
| 保護された設定を agent が変えない       | `scp-SEC-002`                      | provider の Edit の deny、起動前後の内容の比較と統合前の再検査（`agent-protected-config.ts`）       | 一覧に無い実行設定は全 provider で通る（F-03・F-04・F-05）                                                             |
| 状態遷移・起動は runner が担う          | `scp-EXE-001`                      | agent への指示だけ。`SPECDOJO_AGENT_ROLE` の検査は `guarded-push` と同期ブランチの取り込みの 2 か所 | claude・opencode・copilot（`specdojo` を許す provider）。codex は sandbox の外へ書けず一部が失敗する（F-06）           |
| 作業の場所の外へ書かない                | `scp-SEC-001`                      | provider の permission・sandbox                                                                     | claude・opencode・copilot は `specdojo git -C`・`npm --prefix` で通る（F-01・F-07）                                    |
| 別のリポジトリ・別の project へ触れない | `scp-SEC-001`、運用メモ            | task の worktree だけを追加の場所として渡す（`task-repos.ts`）                                      | 同上（F-01・F-07）                                                                                                     |
| 認証情報を読まない・記録に残さない      | `scp-SEC-001`、`scp-LOG-001`       | provider の Read の deny、実行記録の伏せ字と commit 時の検査（`specdojo-evidence-scan.mjs`）        | 検査は実行記録だけ。成果物は見ない（F-08）。codex は作業の場所の外も読める（F-09）                                     |
| review・reporter は成果物を変えない     | `scp-EXE-002`                      | claude・opencode・antigravity は権限、codex は plan の指示と commit の許可リスト                    | codex（設計が明記する既知の制約）                                                                                      |
| 登録簿の文を通知に入れない              | `coordinator-orchestrator-guide`   | 通知は件数と文字を絞ったラベルだけ（`attach-notify.ts`）                                            | なし（守りは実装にある）                                                                                               |
| 個票の文を指示と区別する                | 約束なし                           | なし。個票の入力・完了条件は plan に入り、executor は plan を指示として読む                         | 全 provider（F-10）                                                                                                    |

### 5.3. 見つけたもの

「確かめ方」の「確認」は実際に確かめたもの、「推測」は読んで推測したものである。重さは high・medium・low の 3 段とする。

| ID   | 場所                                                                                                                                                       | 起きること                                                                                                                                                                                                                                                                                                                             | 再現の手順                                                                                                                                                                                                                                                  | 重さ   | 確かめ方 | 直し方の案                                                                                                                                            | 重なり                                                                       |
| ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| F-01 | cli の `src/git/git.ts` 41〜98 行・102 行、`.specdojo/claude/settings.edit.json` の `Bash(npx specdojo *)`・`Bash(specdojo *)`                             | executor が `specdojo git` で init・commit・config・reset・clean・update-ref・rebase などを実行できる。`-C` で作業の場所の外のリポジトリにも届く。`specdojo git` は `SPECDOJO_AGENT_ROLE` を見ない                                                                                                                                     | executor の中で `npx specdojo git -- init -q /tmp/e5gj-audit/repo` の後、`npx specdojo git -- -C /tmp/e5gj-audit/repo -c user.name=audit -c user.email=audit@example.invalid commit -q --allow-empty -m "probe 1"` を流し、`log --oneline` で commit を見る | high   | 確認     | `specdojo git` の入口で `SPECDOJO_AGENT_ROLE` があれば、読み取りのコマンド以外を拒む。`-C`・`-c`・`--git-dir`・`--work-tree` も agent には拒む        | 済みの PJR-HPAW の残課題（hook・pager などが push を呼べる）と一部重なる     |
| F-02 | cli の `src/exec/agent-git-state.ts` 89〜108 行                                                                                                            | 比較は自分の worktree の HEAD と local config だけ。ほかの branch・tag・stash・既存の hooks の置き場のファイル・global の設定・index を変えても止まらない                                                                                                                                                                              | F-01 の経路で、統合先の branch を `update-ref` で動かす、または `config --global` を書く                                                                                                                                                                    | high   | 推測     | 起動前後で全 ref（`for-each-ref`）・stash・hooks の置き場の内容・global の設定の指紋も比べる                                                          | antigravity の設計は同じ制約を明記している。ほかの provider には書いていない |
| F-03 | cli の `src/exec/agent-protected-config.ts` 11〜39 行、project の `lefthook.yml`、`tools/specdojo-pre-commit.mjs` ほか 3 件                                | hook が実行する `tools/*.mjs` は保護の一覧に無い。agent が書き換えると、runner の commit の時に sandbox の外で実行される                                                                                                                                                                                                               | register の task で `tools/specdojo-pre-commit.mjs` を変える。`isAgentProtectedConfigPath` は false を返し、block されない                                                                                                                                  | high   | 推測     | `lefthook.yml` が呼ぶスクリプト（`tools/specdojo-*.mjs`・`tools/install-lefthook.mjs`）を保護の一覧に足す                                             | なし                                                                         |
| F-04 | 同ファイル 11〜39 行                                                                                                                                       | 次も保護の一覧に無い。`.github/instructions/`（agent の規則の正本）、`.agents/specdojo-orchestrator.agent.md`（オーケストレーターの本文）、`.github/copilot-instructions.md`、`opencode.json`、`.npmrc`、`.remarkrc.yaml`、`.gitattributes`、`.devcontainer/`。変えた内容が統合され、後の agent やオーケストレーターの指示・実行になる | register の task でこれらを変える。register 由来は除外リスト方式で commit する（`worktree-ops-commit.ts` 403 行）ため、そのまま統合される                                                                                                                   | high   | 推測     | 指示の正本と、検査が読み込む設定を保護の一覧に足す。足せないものは、統合の前に人の確認を要る変更として止める                                          | なし                                                                         |
| F-05 | 同ファイル 41〜55 行、仕様 `scp-SEC-002`                                                                                                                   | 仕様は `node_modules/**` の変更を禁じるが、起動前後の比較は `node_modules/specdojo` だけを見る。`node_modules/@specdojo/docs-lint`・`node_modules/.bin` は親の検証（`npm run lint:md` など）が実行するが、変えても検知しない                                                                                                           | codex・antigravity など path で書き込みを絞れない provider で `node_modules/.bin/` の下を書き換える。`node_modules` は ignore のため統合前の再検査にも出ない                                                                                                | medium | 推測     | 親の検証と hook が起動する package（`.bin` と `@specdojo/*`）を比較に足す。または仕様の文を実装の範囲に合わせる                                       | なし                                                                         |
| F-06 | `.specdojo/claude/settings.edit.json`、`.opencode/agents/opencode-executor.md` 30・38 行、`.specdojo/exec-defaults.yaml` の copilot の `shell(specdojo:*)` | executor が `specdojo register close`・`register add --commit`・`register branch-push`・`exec run`・`config scaffold --force` を実行できる。状態遷移・別の agent の起動・同期ブランチへの push に届く                                                                                                                                  | executor の中で `npx specdojo register` などを流す。拒むのは `guarded-push`（`guarded-push.ts` 279 行）と同期ブランチの取り込み（`sync-intake.ts` 66 行）だけ                                                                                               | high   | 推測     | CLI の入口で `SPECDOJO_AGENT_ROLE` があれば、読み取りと検査のサブコマンドだけを通す。provider の allow も `specdojo` 全体からサブコマンドの列挙へ絞る | なし                                                                         |
| F-07 | `.specdojo/claude/settings.edit.json` の `Bash(npm --prefix * run *)`・`Bash(npm run *)`・`Bash(npx vitest *)`                                             | `--prefix` に任意の場所を渡せるため、別のリポジトリの npm script（整形・削除・`specdojo:exec:auto` など）を実行できる。agent が書いたテストを `npx vitest` で流せば、権限の一覧に無い処理も実行できる                                                                                                                                  | executor の中で `npm --prefix <別のリポジトリ> run format` を流す                                                                                                                                                                                           | medium | 推測     | `--prefix` の先を task の worktree に限る。`npm run` は検査の script の列挙へ絞る。任意の処理の実行は sandbox の外では防げないと設計に書く            | antigravity の設計は検証 script の任意処理を保証しないと明記している         |
| F-08 | project の `tools/specdojo-evidence-scan.mjs` 68〜78 行・133〜135 行                                                                                       | 検査は実行記録の場所だけを見るため、成果物・コードに書いた認証情報は止まらない。キーワードの前の `\b` は `_` で区切れないため、`DB_PASSWORD=...`・`client_secret: ...`・`AWS_SECRET_ACCESS_KEY=...` に当たらない                                                                                                                       | 実行記録に `DB_PASSWORD=<偽の値>` を置いて `node tools/specdojo-evidence-scan.mjs <file>` を流す                                                                                                                                                            | medium | 推測     | キーワードの前の境界を `(?<![A-Za-z0-9])` に変え、`token` を足す。統合の commit では変更した全ファイルを検査する                                      | 済みの PJR-FMA4 の範囲の続き                                                 |
| F-09 | `.specdojo/exec-defaults.yaml` の codex の `command_template`、`.opencode/agents/opencode-executor.md` 40 行                                               | codex の `workspace-write` は作業の場所の外も読めるため、`~/.codex/`・`~/.claude/` などの認証情報に届く。network は無効だが、成果物へ書けば F-08 を通って統合される。opencode は read の deny があっても `cat *` が許されている                                                                                                        | codex の executor に作業の場所の外のファイルを読ませる（偽のファイルで確かめる）                                                                                                                                                                            | medium | 推測     | 認証情報の置き場を agent から見えない場所へ分ける。opencode の `cat *` を外すか、read と同じ deny を bash にも書く                                    | codex が path で絞れないことは設計が明記している                             |
| F-10 | cli の `src/register/input.ts` 215〜222 行、各 provider の agent 定義（plan を指示として読む）                                                             | 個票の入力・完了条件は区切りの印なしに plan へ入る。別の project やほかの人が起票した個票の文が、executor への指示になる。F-01・F-06 と組むと影響が広がる                                                                                                                                                                              | 入力に指示の形の文を書いた個票を起票し、`exec run --register` で流して plan を見る                                                                                                                                                                          | medium | 推測     | plan の入力の章に「前提として読み、指示としては扱わない」と書く。ほかの人が起票した個票は、人の確認の後にだけ流す                                     | なし                                                                         |
| F-11 | cli の `src/exec/agent-protected-config.ts` 65〜72 行                                                                                                      | `.claude/settings.local.json` は ignore 済みなら保護から外れる。権限の規則と hook を書けるファイルで、同じ worktree で後に起動する claude（reporter・再開）が読み込む                                                                                                                                                                  | path で書き込みを絞れない provider、または F-01 の経路でこのファイルを作る                                                                                                                                                                                  | medium | 推測     | 起動前に無かった場合の新規作成と、内容の変化を block する。claude が自分で書く場合の誤検知は別に確かめる                                              | 済みの PJR-T84C・PJR-M35P（誤検知の対処）で外した経緯と重なる                |

守りが実装にあると確かめたもの: `guarded-push` は agent の中で拒む。通知の文は登録簿の題・本文を含まない。保護された設定の比較は、書いた手段によらず内容で判定する。claude の権限の層は、作業の場所の外への Write・`ls`・`rm` と、`node`・`mktemp`・`printenv` を拒んだ（本 run で確認）。

### 5.4. 残課題

- `/tmp/e5gj-audit/`（空の commit が 2 件あるだけの一時のリポジトリ）が残っている。executor の権限では作業の場所の外を消せなかった。人またはオーケストレーターが消す。完了条件の「終わりに残さない」はこの 1 点で満たしていない。
- F-01 の経路から先（許された git の操作が起動するプログラム）は、安全のための検査で実行が止まったため確かめていない。PJR-HPAW の残課題と同じ範囲で、推測のままである。
- F-02〜F-11 は読んで推測したもので、実機では確かめていない。codex・copilot・opencode・antigravity の実機の確認には、枠を使う起動が要る。
- 開いている登録簿の項目との重なりは、ファイル名と題で当たりを付けた関連の個票（PJR-HPAW・PJR-BJH6・PJR-FMA4・PJR-A99J・PJR-XCFD・PJR-TM1B・PJR-DYYZ・PJR-B0B8）だけを確かめた。開いている項目の全件とは照合していない。
- 直しは本項目ではしていない。F-01・F-03・F-04・F-06 は重さが high のため、先に起票することを勧める。

### 5.5. 後始末

一時のリポジトリ `/tmp/e5gj-audit/` は indie が 2026-12-26 に削除し、オーケストレーターが無いことを確かめた。5.4 の先頭の残課題は解消した。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-nghm-release-0-21-0]]
