---
specdojo:
  id: prj-0001:pjr-cman-unreleased-code-review
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: QA
  registered_at: "2026-12-26T13:49:34Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-26T15:23:45Z"
  conclusion: 未公開の変更のコードを見直し、10 件の問題と、版の番号はマイナー（0.22.0）とする判定を得た
  commit_type: docs
  commit_scope: release
---

# PJR-CMAN 未公開の変更のコードを、公開の前に厳しく見直す

## 1. 概要

v0.21.0 の後の実装の差分を調べ、不具合と黙った動きの変化を重い順に挙げる

## 2. 入力

- indie が 2026-12-26 夜に、朝まで自律的に進めることを任せた。その範囲でオーケストレーターが起票した

## 3. 完了条件

- 対象は cli の `v0.21.0` から今の統合先の先端までの、`src`・`templates`・`tools`・検査の設定の差分である。
- 不具合、データを失う経路、既存の利用者の動きを黙って変える所、秘密の漏れ、環境ごとの違い（Windows・macOS）、直しが別の直しを打ち消す所を調べてある。
- 版の番号（パッチかマイナーか）の判定と理由がある。
- 忖度なしに評価する。問題は 1 件ずつ、重さ・場所・起きる条件・確かめ方（コードを読んだ、動かした）・直し方のお勧めを表に書く。確かめていない見込みは、そう書く。問題が無い所を無理に挙げない。
- 直しは行わない。個票のほかのファイルは変えない。起票の候補を、重い順に書く（起票はしない）。
- 動かして確かめるときは、一時のリポジトリだけを使う。push・公開・利用者の設定の変更はしない。

## 4. 作業内容

| No  | 作業                             | 担当 | 状態 | メモ                                                                                                                                      |
| --- | -------------------------------- | ---- | ---- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 差分と根拠を集める               | QA   | done | `v0.21.0..HEAD`（cli の先端 `cf87386f`）。`src` は 99 ファイル、`templates` は 2 ファイル、`tools` は 4 ファイル、検査の設定は 2 ファイル |
| 2   | 確かめて、問題を重い順にまとめる | QA   | done | 問題 10 件（高 1・中 3・低 6）。動かして確かめたのは 1 件で、残りはコードを読んだ結果と見込み                                             |
| 3   | 対応結果に書く                   | QA   | done | 直しと起票はしていない                                                                                                                    |

## 5. 対応結果

### 5.1. 実施内容

- 対象は cli の `v0.21.0` から統合先の先端（`cf87386f`）までの差分である。`src` は 99 ファイル（3,023 行の追加、305 行の削除）、`templates` は `claude/settings.edit.json` と `lefthook/tools/specdojo-evidence-scan.mjs`、`tools` は `release/publish.mjs`・`release/publish.d.mts`・`run-checks-parallel.mjs`・`check-evidence-secrets.mjs`、検査の設定は `.github/workflows/onboarding.yml` と `package.json`（`check:release` の 1 行）である。`lefthook.yml`・`eslint.config.js`・vitest の設定に差分は無い。
- `src` の差分は、公開版 0.21.0 の `dist` と、先端を `npm run build` した `dist` を比べて全行を読んだ。`tools` と検査の設定の差分は、プロジェクトの `npx specdojo git -- -C ../cli diff` で読んだ。疑いのある所は `src` の該当箇所を読んで確かめた。
- 直しは行っていない。変えたファイルはこの個票だけである。push・公開・利用者の設定の変更もしていない。
- 動かして確かめたのは No.2 の 1 件だけである。executor の権限では `node` と対象を絞った vitest を起動できず、正規表現や一時のリポジトリでの再現は行えなかった。表の「確かめ方」に、読んだだけか、見込みかを書いた。

### 5.2. 版の番号の判定

マイナー（0.22.0）とする。パッチ（0.21.1）にはできない。

- 新しいオプションと設定がある。`exec complete --allow-owner-mismatch`、`run.grade_same_agent`、評価結果の `editor_match` と `previous_findings.not_applicable`、plan の `run_state` である。
- 既存の利用者の動きを変える変更が、CHANGELOG の「移行の注意」だけで 10 件ある。agent の環境でのコマンドの拒否（PJR-0ETK）、保護対象の追加（PJR-94X6）、routine の知らないキーの拒否（PJR-GCW9）、`incomplete` の review の blocked（PJR-7TJR）、人のタスクの代行の拒否（PJR-NM1Q）、`full` からの Slidev の除外と `--slidev` の非推奨（PJR-DRY5）などである。
- 1.0 より前のため、互換を崩す変更もマイナーに入れる今までの扱い（0.20.0・0.21.0）と合う。

### 5.3. 見つけた問題

重い順に並べた。「読んだ」はコードを読んで確かめたこと、「動かした」は実際に実行したこと、「見込み」は確かめていない推測を表す。

| No  | 重さ | 問題                                                                                                                                        | 場所                                                                                               | 起きる条件                                                                                                                                                                                                                                          | 確かめ方                                                                                                                                                                                                                                       | 直し方のお勧め                                                                                                                                                                         |
| --- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 高   | global の Git 設定の比較が、agent と関係のない書き換えで走行中の run を止める（PJR-JTFM）                                                   | `cli:src/exec/agent-git-state.ts` の `globalConfigDigest` と `changedAgentGitStateFields`          | agent の 1 回の試行の間に `git config --global --list` の出力が 1 文字でも変わる。Dev Container で VS Code が再接続のたびに `credential.helper` を書き直す場合、`gh auth setup-git`、PJR-ACZD の移行の注意に従って credential helper を設定する場合 | 読んだ: 出力全体のハッシュの完全一致で、local の設定にある並行の作業の除外（`vscode-merge-base` など）に当たるものが無い。見込み: VS Code の書き直しは動かして確かめていない。tmux で夜に流した run が、朝の再接続で一斉に止まる経路になりうる | 公開の前に Dev Container で、run の間にウィンドウを再読み込みして確かめる。止まるなら、比べるキーを絞る（`credential.*`・`safe.directory` を除く）か、`global-config` を警告だけにする |
| 2   | 中   | claude の executor が、プロダクトの worktree で読み取りの Git を流す道を失う（PJR-0ETK）                                                    | `cli:src/git/git.ts` の `agentGitRefusal`（`AGENT_REFUSED_GLOBALS` に `-C`）                       | `repos` を宣言した project の task で、executor がプロダクトの履歴・差分・状態を読む。配布の `settings.edit.json` は `git log*` などを作業ディレクトリでしか通さず、`specdojo git -- -C <path>` が唯一の道だった                                    | 動かした: この run で素の `git -C ../cli log` は権限で拒まれ、導入済み 0.21.0 の `npx specdojo git -- -C ../cli log` は通った。読んだ: 先端の版は agent の環境で `-C` を一律に拒む                                                             | `-C` の先がその task のプロダクト worktree（`SPECDOJO_REPO_*` の場所）のときは、読み取りのコマンドに限って通す。または配布の claude の設定に、プロダクトの場所への読み取りの許可を足す |
| 3   | 中   | schedule に無い review の plan でも、verdict が `incomplete` だと blocked になる（PJR-7TJR）                                                | `cli:src/exec/run/in-place.ts` の `reviewBlockReason`、`cli:src/exec/finalize-gate.ts`             | `exec run --plan` で、`task_id` が schedule に無い review の plan を流し、verdict が `incomplete` になる。schedule が読めないときも同じ                                                                                                             | 読んだ: `readLaterHumanFinalizeTaskIds` は task が見つからないと空を返し、空は「後ろに確定が無い」と同じに扱われる。CHANGELOG は schedule の review だけを挙げている。動かしていない                                                           | schedule に task があるときだけ判定する。または CHANGELOG と案内の文（「review の task の claim を release」）を、schedule の外の plan にも合う形に直す                                |
| 4   | 中   | プロダクトの統合先が、統合先を取り込んだ別ブランチへ fast-forward されると、`--resume-from executor` が「統合済み」と誤って断る（PJR-AC7B） | `cli:src/exec/repo-integration.ts` の `productWasIntegrated`                                       | exec ブランチの昔の先端（作成時の統合先の先端など）が、統合先の first-parent の列から外れ、祖先には残る。統合先を取り込んだ feature ブランチを `--ff` で統合先に入れた後に起きる                                                                    | 読んだ: 判定は「reflog の昔の先端が first-parent に無く、統合先の祖先である」だけで、その先端が exec ブランチの作業かを見ていない。見込み: 一時のリポジトリで再現していない                                                                    | 昔の先端のうち、exec ブランチで作った commit（作成時の起点より後のもの）だけを見る。一時のリポジトリで再現のテストを足す                                                               |
| 5   | 低   | 確定判断の読み取りが前方一致で、`--force` でも外せない（PJR-7TJR）                                                                          | `cli:src/exec/finalize-gate.ts` の `SENT_BACK` と `finalizeJudgement`                              | 確定用の result の `- judgement:` に「差し戻し不要、承認」のように「差し戻し」で始まる文を書くと、完了を記録できない。「差戻し」と書くと差し戻しと読まれず、完了できる                                                                              | 読んだ: 正規表現は行頭の語だけを見る。動かしていない                                                                                                                                                                                           | 雛形の語（承認・差し戻し、approve・send back）と完全に一致するときだけ判定し、ほかの語は「読めない」として案内する                                                                     |
| 6   | 低   | `init` の「次の手順」（オーケストレーターだけの導入）の 3 行目に、番号の後の空白が無い                                                      | `cli:src/init/messages/ja.ts` と `en.ts` の `next.bootstrap`                                       | `init` をオーケストレーターだけの形で流すと、`3.オーケストレーターが`・`3.The orchestrator` と出る                                                                                                                                                  | 読んだ: ビルドした `dist` の文字列で確かめた                                                                                                                                                                                                   | 番号の後に空白を足す                                                                                                                                                                   |
| 7   | 低   | 人が操作しない fetch で、VS Code の askpass に頼っていた環境の認証が失敗に変わる（PJR-ACZD）                                                | `cli:src/shared/git-network.ts` の `nonInteractiveGitEnvironment`                                  | credential helper が無く、VS Code の端末の `GIT_ASKPASS` が画面なしで認証を返していた環境で、`orchestrator attach` の fetch と端末の無い同期を流す                                                                                                  | 読んだ: `GIT_ASKPASS` を空にして、後ろの `core.askPass` と `SSH_ASKPASS` も読ませない。移行の注意はある。見込み: 該当する環境では動かしていない                                                                                                | 移行の注意に、VS Code の端末（Remote-SSH・Linux）が当たることを例として足す                                                                                                            |
| 8   | 低   | 裏の処理があるときの claude の「処理中」の型が広く、通知と再起動が止まったままになりうる（PJR-A7JR）                                        | `cli:src/orchestrator/attach-idle.ts` の `CLAUDE_SPINNER_BACKGROUND`、`attach.ts` の `restartHeld` | 最下行が `↓ to manage` の間、画面に `*` か `·` で始まり `…` で終わる行があると処理中とみなす。裏の shell が終わらない（開発サーバーなど）と、`--restart-on-update` の再起動は待ち続ける                                                             | 読んだ: コード自身が `_ASSUMPTION_` として、画面の録りが無いことを書いている。見込み: 実際の画面では確かめていない                                                                                                                             | 裏の処理がある画面を録って型を合わせる。再起動の待ちに上限か、待っていることの通知を足す                                                                                               |
| 9   | 低   | `token` への代入の検査が、コードや文書の普通の文も当てる（PJR-7FAS）                                                                        | `cli:src/shared/text.ts` の `token-assignment`、配布の `specdojo-evidence-scan.mjs`                | 実行記録に、`token` の後に `:` か `=` が続き、8 文字以上の値（`lease.token` のような式を含む）が来る文がある。人が書いた記録は伏せ字にならないため、commit のときの検査で止まる                                                                     | 読んだ: 値の条件は長さと、呼び出し・環境変数・URL の除外だけである。見込み: 既存の記録に流していない                                                                                                                                           | 公開の前に、新しい検査を prj-0001 と prj-0002 の既存の実行記録に流し、当たる件数を見る。多ければ、値に英数字と記号が混ざることを条件に足す                                             |
| 10  | 低   | 起動前後の比較が `node_modules/@specdojo` の配下をすべて読み、採点のたびに全 run の `evidence.json` を読む（PJR-94X6・PJR-K609）            | `cli:src/exec/agent-protected-config.ts` の `addTreeFiles`、`cli:src/grade/editor.ts`              | 利用者のリポジトリでは `node_modules/@specdojo/*` が実体のディレクトリで、入れ子の `node_modules` も辿る。run の記録が数千件ある project で `grade run` を流す                                                                                      | 読んだ: どちらも件数の上限や打ち切りが無い。見込み: 時間は測っていない                                                                                                                                                                         | 時間を測り、目立つなら `node_modules/@specdojo` は `bin` と `package.json` に絞り、`evidence.json` は対象の文書の run だけに絞る                                                       |

### 5.4. 調べて、問題としなかった所

- データを失う経路は見つからなかった。routine の状態は書く直前に読み直して 1 件ずつ書き、`package-lock.json` は既存の項目が変わると元に戻し、「残す」記録は前の版のハッシュも有効とする。
- 秘密の漏れは見つからなかった。global の設定は値を保たずハッシュだけを比べ、hook はファイル名だけを出す。同期の案内は remote の名前だけを出す。
- Windows と macOS の違いは、短い名前のパスの比較（`comparable-path.ts`）が Windows だけで働き、ほかの環境の結果を変えないことを読んで確かめた。routine のロックの heartbeat は親の PID を直接確かめるため、Windows でも親の終了を見分ける。「残す」記録の固定の描画は POSIX のパスで組むため、OS で変わらない。実機では動かしていない。
- 直しが別の直しを打ち消す所は、No.1（PJR-ACZD の移行の注意に従う操作が PJR-JTFM の比較で run を止める）と No.2（PJR-0ETK の拒否が、プロダクトを扱う task の読み取りを塞ぐ）の 2 件である。
- runner 自身のブランチの移動（`update-ref`）は、どれも `exec:`・`specdojo:` の印を付けており、PJR-JTFM の比較に当たらない。
- 採点の鮮度の判定（PJR-S7X7）は、記録と比較が同じ関数（`gradeSourceHashes`）で同じ観点の読み方を使うため、採点し直しても古いままになる経路は見つからなかった。
- リリースの道具（`tools/release/publish.mjs`）の、統合ブランチの検査の関門と文書サイトの URL の確かめは、止まった後に同じコマンドで再開できる。配布物には入らない。

### 5.5. 起票の候補

重い順である。起票はしていない。

1. No.1: global の Git 設定の比較を、Dev Container の再接続と credential helper の設定で止まらない形にする。公開の前に実測する。
2. No.2: プロダクトの worktree での読み取りの Git を、agent の環境でも通す。
3. No.3: schedule に無い review の plan の `incomplete` の扱いを決め、CHANGELOG と案内の文を合わせる。
4. No.4: `productWasIntegrated` が exec ブランチの作業だけを見るようにし、再現のテストを足す。
5. No.9: 新しい認証情報の検査を既存の実行記録に流し、誤って当たる件数を確かめる。
6. No.5・No.6・No.7・No.8・No.10: 文言と判定の細かい直し、移行の注意の例、時間の計測。1 件にまとめてよい。

### 5.6. 残課題

- No.1・No.4・No.7・No.8・No.9・No.10 は見込みで、動かして確かめていない。公開の判断の前に、少なくとも No.1 を Dev Container で確かめる必要がある。
- executor の権限では `node` と対象を絞ったテストを起動できないため、一時のリポジトリでの再現は行っていない。親の検証（単体・結合のテスト）の結果は runner の記録を正とする。
- 比較のために cli の worktree で `npm run build` を流し、`dist`（Git の管理外）を作った。作業用の差分は `tmp/pjr-cman/` に置いた。どちらも commit の対象にならない。

## 6. 関連ドキュメント

- [[prj-0001:pjr-index|プロジェクト登録簿]]: この項目と、対象の変更の項目（PJR-JTFM・PJR-0ETK・PJR-7TJR・PJR-AC7B・PJR-ACZD・PJR-A7JR・PJR-7FAS・PJR-94X6・PJR-K609 など）の追跡先。
- `cli:CHANGELOG.md` の Unreleased: 対象の変更の一覧と移行の注意。
