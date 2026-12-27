---
specdojo:
  id: prj-0001:pjr-aczd-unattended-git-askpass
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
  registered_at: "2026-12-26T13:48:19Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-27T01:40:25Z"
  conclusion: 人が操作しない同期で認証の入力の画面を出さず、Windows で specdojo が先に終わっても Git が残らないようにした
  derived_from:
    - PJR-XDGK
  commit_type: fix
  commit_scope: sync
---

# PJR-ACZD 人が操作しない同期で、認証の入力の画面を出さない

## 1. 概要

GIT_TERMINAL_PROMPT だけでは askpass の画面が止まらない見込みと、Windows で監視役が残る見込みを確かめて直す

## 2. 入力

- indie が 2026-12-26 夜に、朝まで自律的に進めることを任せた。その範囲でオーケストレーターが起票した
- PJR-XDGK の対応結果「気づいた点」の 2 件。どちらもコードを読んだ見立てで、動かして確かめていない

## 3. 完了条件

- 人が操作しない実行（端末が無い、または背面）の同期の通信で、`GIT_ASKPASS`・`core.askPass`・`SSH_ASKPASS` が設定されていても、入力の画面を出さずに失敗し、認証が必要と案内する。まず今の版で画面が出うることを、偽の askpass で再現して確かめる。再現しなければ直さず、そのことを書く。
- 人が端末で操作しているときの認証の入力と、設定済みの認証情報の自動の利用（credential helper）は、今までどおり使える。
- Windows で、呼び出し元が先に終わっても監視役が気づかない見込みについて、コードと Node の公式の文書で確かめ、直せるなら直す。Linux で試せない部分は未確認と書く。動きの確かめは GitHub の Windows の検査で行う。
- 上の場合分けのテストがある。Linux で今あるテストは減らさない。
- 変更履歴のファイル・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 保護された設定の変更が要るときは、案を対応結果に書き、報告の `handoff` にも書く。
- 日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

- （2 回目の直し）GitHub の Windows の検査（cli の `6b76fb0`、Onboarding の `windows-git-bash`）で、`stops Git when the caller ends first (PJR-ACZD)` が失敗した。呼び出し元を止めた後、15 秒待っても Git が起動した子（remote helper）が残る。原因を調べて直してある。見込みは、Node（libuv）が子を job object に入れ、呼び出し元が終わると監視役も止まるため、監視役が子孫を片づけられないことである。libuv の `detached` の扱いなど、根拠を対応結果に書く。
- （2 回目の直し）Windows の直しで、時間の上限・出力の受け渡し・窓を出さないこと・呼び出し元が正常に終わる場合の動きを変えない。Linux と macOS の動きも変えない。手元では Windows を試せないため、確かめていないことは、そう書く。
- （2 回目の直し）同じ版の macOS の検査で、`reads the terminal only in the foreground (foreground)` が `typed= batch=no` で失敗した。入力が届く前か、パイプが閉じた後に読む競合の見込みである。テストの入力の渡し方を、待ち時間に頼りすぎずに安定させる。実装の問題なら実装を直す。確かめる中身（前面では入力でき、背面では読まない）は弱めない。

## 4. 作業内容

| No  | 作業                                    | 担当 | 状態 | メモ                                                                     |
| --- | --------------------------------------- | ---- | ---- | ------------------------------------------------------------------------ |
| 1   | 今の動きを確かめ、直し方を決める        | DEV  | done | 偽の askpass が 3 つの設定のどれでも呼ばれることを再現した               |
| 2   | 直して、テストと文書（日英）をそろえる  | DEV  | done | `src` 1 件、テスト 8 件を追加、文書は日 3 件・英 2 件                    |
| 3   | 検証し、対応結果にまとめる              | DEV  | done | Linux で確かめた。Windows と macOS は未確認                              |
| 4   | 2 回目の直し（Windows と macOS の検査） | DEV  | done | `src` 1 件とテスト 1 件。Linux で 22 件通った。Windows と macOS は未確認 |

## 5. 対応結果

### 5.1. 再現

直す前の `cli:src/shared/git-network.ts` で、401 を返す HTTP のリモートと、呼ばれたことを書き残す偽の askpass を使い、端末なしの扱い（`interactive: false`）で `ls-remote` を流した。`GIT_ASKPASS`・`core.askPass`・`SSH_ASKPASS` のどれに設定しても、偽の askpass が呼ばれた（追加したテスト 3 件が失敗）。`GIT_TERMINAL_PROMPT=0` は端末の入力だけを止め、見立てのとおりだった。

SSH の通信で ssh 自身が askpass を出す場合は、再現していない。今の版も `BatchMode=yes` と `SSH_ASKPASS_REQUIRE=never` を渡しており、実際の ssh を使う確かめは行っていない。

### 5.2. 直した内容

`cli:src/shared/git-network.ts` の 2 か所を直した。

- 端末なしの環境（`nonInteractiveGitEnvironment`）で、`GIT_ASKPASS` を空にし、`SSH_ASKPASS` を外す。Git は `GIT_ASKPASS`、`core.askPass`、`SSH_ASKPASS` の順に最初に設定のあるものを使い、空なら起動しない。そのため、空の `GIT_ASKPASS` だけで後ろの 2 つも読まれない。`SSH_ASKPASS` を外すのは、`BatchMode` を足せない SSH のコマンド（ラッパーなど）と古い ssh のため。
- この環境は、専用ブランチの取り込み・記帳と、attach の fetch の両方が使うため、どちらにも効く。
- 監視役が呼び出し元の終了を確かめるときに、`process.ppid` の変化に加え、親のプロセスがあるかを `process.kill(pid, 0)` で見る。無い（`ESRCH`）ときだけ止める。

変えていないこと:

- 端末で前面に動かすとき（`interactive: true`）の環境。askpass も端末の入力も今までどおり。
- credential helper。端末なしでも呼ばれることをテストで確かめた。

### 5.3. Windows の監視役

- Node の公式の文書（`process.ppid`）は「親の PID を返す」とだけ書き、親が終わった後の値は書いていない。Windows で変わらないことは、文書では確かめられなかった。
- libuv の実装（`src/win/util.c` の `uv_os_getppid`）は、プロセスの作成時に記録された `InheritedFromUniqueProcessId` を返す。親が終わっても変わらない値のため、見立ては実装の上では正しい。
- `process.kill(pid, 0)` は、Node の公式の文書が「OS によらずプロセスがあるかを確かめる方法」として挙げている。これを足した。
- **Windows での動きは未確認**。追加したテスト「stops Git when the caller ends first」は Linux では直す前から通る（`ppid` が変わるため）。Windows の検査ではこの直しだけでは失敗した。続きは「2 回目の直し」に書く。
- 残る限界: 親の PID がすぐ別のプロセスに使い回されると気づかず、時間の上限まで残る。

### 5.4. テスト

`cli:tests/src/shared/git-network.integration.test.ts` に 8 件を足した（14 件 → 22 件）。今あるテストは減らしていない。どれも「on every platform」の組にあり、Windows でも飛ばさない。

| 場合                                                                    | 件数 |
| ----------------------------------------------------------------------- | ---- |
| 端末なしで、3 つの設定のどれでも askpass を呼ばず、認証が必要と案内する | 3    |
| 端末ありの扱いで、3 つの設定のどれでも askpass を呼ぶ                   | 3    |
| 端末なしで、credential helper は呼び、askpass は呼ばない                | 1    |
| 呼び出し元を強制終了すると、Git が起動したプロセスが残らない            | 1    |

既存の「`ssh.exe` のパスにも `BatchMode` を足す」に、`GIT_ASKPASS` が空で `SSH_ASKPASS` が無いことの確かめを足した。既存の HTTP のテストは、利用者の Git の設定を空のファイルに差し替える形にした（`core.askPass` を空に設定すると `SSH_ASKPASS` の場合を試せないため）。

### 5.5. 文書

- `cli:docs/ja/specdojo/references/specdojo-config-reference.md` と英語版: 端末の無い実行で、入力の画面にも求めないことを足した。
- `cli:docs/ja/specdojo/references/command-reference-orchestrator.md` と英語版: attach の fetch について同じことを足した。
- `cli:docs/ja/product/020-external-interface-specs/ifx-cmd-git-cli.yaml`: `secret_source` の説明を合わせた。英語版は無い。`generated/` の写しは直していない。
- 英語版 2 件の `source_hash` を、直した日本語版の SHA-256 に更新した。

### 5.6. 検証

- 直す前: 追加した端末なしの 3 件が失敗（再現）。
- 直した後: 対象のファイル 22 件すべて通った（Linux、約 27 秒）。`nonInteractiveGitEnvironment` を使うほかの結合テスト 3 ファイル（attach の fetch、取り込み、記帳）と合わせて 43 件通った。
- 変えたファイルに Prettier をかけ、差分は出なかった。`ifx-cmd-git-cli.yaml` の schema 検査は通った。
- 再開後: 親の検証の `cli:test-unit` で `tests/tools/check-japanese-literals.test.ts` が落ちた。監視役の文字列の中に置いた日本語のコメントを、文字列の外の説明へ移した（動きとテストは変えず、検査の除外も増やしていない）。このテストと対象の結合テストを流し、2 ファイル 28 件が通った。
- 型検査・lint・全件のテストは親の検証で確かめる。
- **未確認**: Windows と macOS での合否。Git for Windows が空の `GIT_ASKPASS` を「設定あり」と読むこと、`#!/bin/sh` の偽の askpass が Windows で起動することも、Linux では試せない。

### 5.7. 迷った点

- askpass を止める方法は、環境変数だけにした。`-c core.askPass=` を引数に足す案は、attach の fetch が環境だけを受け取るため採らなかった。Windows で空の環境変数が読まれないと分かったときは、`GIT_CONFIG_COUNT` で `core.askPass` を空にする方法を足す。
- VS Code の端末などは、`GIT_ASKPASS` に画面を出さずに認証情報を返すプログラムを設定することがある。端末なしの実行では、これも使わなくなる。完了条件が askpass の設定があっても画面を出さないことを求め、画面を出すかどうかを外から見分けられないため、一律に止めた。その環境では credential helper の設定が要る。
- 親があるかの確かめは Windows だけに絞らず、どの OS でも行う。分岐を増やさず、Linux のテストでも同じ経路を通すため。権限が無くて確かめられないとき（`EPERM`）は、あるものとして扱う。

### 5.8. 保護された設定

変更の案は無い。Windows と macOS でこのテストを流す段は、PJR-XDGK の対応結果の案（`cli:.github/workflows/onboarding.yml`）がそのまま使える。追加したテストは同じファイルにあるため、案の変更は要らない。

### 5.9. CHANGELOG に書く事項

- 区分: 修正（Fixed）
- 文案: cron・CI・バックグラウンドなど端末の無い実行と attach の fetch で、`GIT_ASKPASS`・`core.askPass`・`SSH_ASKPASS` が設定されていると、認証の入力の画面が出て止まることがあったのを直しました。入力を求めず、認証が要ることを示して失敗します。画面を出さない askpass に認証を任せていた環境では、credential helper を設定してください（PJR-ACZD）。
- 区分: 修正（Fixed）
- 文案: Windows で、specdojo が先に終わると、同期の通信の Git が時間の上限まで残ることがあったのを直しました（PJR-ACZD）。Windows の検査で確かめてから載せる。

### 5.10. 2 回目の直し

#### 5.10.1. Windows で Git の子が残る原因と直し

見込みのとおりだった。根拠は libuv の `src/win/process.c`（`v1.x`）と Node の `src/spawn_sync.cc`（`v24.x`）である。

- libuv の `uv_spawn` は、`UV_PROCESS_DETACHED` でない子を job に入れる。job は `JOB_OBJECT_LIMIT_KILL_ON_JOB_CLOSE` を持ち、ハンドルを持つのは親だけのため、親が終わると子も止まる。
- 同じ job は `JOB_OBJECT_LIMIT_SILENT_BREAKAWAY_OK` も持ち、子が起動したプロセス（孫）には及ばない。
- そのため、呼び出し元が終わると監視役が止まり、監視役の子の git も同じ仕組みで止まる。git が起動した remote helper は job の外にあり、片づける監視役がもう無いため残る。1 回目に足した `process.kill(pid, 0)` は、監視役が先に止まるため働かなかった。
- 直し: `cli:src/shared/git-network.ts` の `runSyncRemoteGit` で、Windows のときだけ監視役を `detached: true` で起動する。監視役は job に入らず、呼び出し元の終了に 1 秒以内に気づき、今までどおり `taskkill /T /F` で git と子孫を止める。`spawnSync` の `detached` は Node の公式の文書の一覧に無いが、`spawn_sync.cc` が読んで `UV_PROCESS_DETACHED` を立てる。`@types/node` の `spawnSync` のオプションの型にも無い（`spawn` の型にだけある）。
- 監視役の中身（時間の上限、git の `stdio`、`windowsHide`、終了コード）は変えていない。呼び出し元は今までどおり監視役の終了と出力の終わりを待つ。`detached` は Windows 以外では `false` のままで、Linux と macOS の動きは変わらない。
- 窓: `detached` の監視役は端末を持たない（`DETACHED_PROCESS`）。git は `windowsHide` で起動するため、libuv が `wShowWindow = SW_HIDE` を渡し、git の端末は隠れて作られる見込みである。
- **未確認**: Windows での動きすべて（テストが通ること、窓が出ないこと、時間の上限と出力が今までどおりであること）。手元は Linux だけのため、GitHub の Windows の検査と、Windows の実機で窓が出ないことの確かめが要る。

#### 5.10.2. macOS のテストの競合

原因は実機で確かめていない。テストは、入力を先に書いてすぐ閉じていた。考えられる競合は 2 つで、どちらも実装ではなくテストの入力の渡し方にある。

- 入力が、疑似端末の用意（子のセッションの設定）より先に届いて捨てられる。
- 入力が閉じると、macOS の `script` は端末へ入力の終わり（`VEOF`）を送る。読む側が遅いと、これと前後する。

直し（`cli:tests/src/shared/git-network.integration.test.ts`）: 偽の ssh が読む直前に `ready` のファイルを作り、テストはそれを見てから `secret` を打つ。結果を書き終えた印の `done` ができるまで入力を閉じない。Linux も同じ渡し方にそろえた。確かめる中身（前面は `typed=secret batch=no`、背面は `typed= batch=yes`）は変えていない。待ちには 20 秒の上限があり、届かなければ今までどおり失敗する。

#### 5.10.3. 検証

- 変えた 2 ファイルに Prettier をかけた。対象の結合テストのファイルを 2 回流し、どちらも 22 件通った（Linux）。
- 再開後: 親の検証の `cli:typecheck` が TS2769 で落ちた。`spawnSync` のオプションを、`SpawnSyncOptionsWithStringEncoding` に `detached` を足した型の変数にした（`any` と検査の抑止は使わず、動きとテストは変えていない）。`spawnSync` が実行時に `detached` を受け取ることは、オーケストレーターが手元の Node で確かめている。
- **未確認**: Windows と macOS での合否。

### 5.11. 残課題

- GitHub の Windows と macOS の検査での合否の確かめ（オーケストレーター）。Windows で `stops Git when the caller ends first`、macOS で `reads the terminal only in the foreground` を見る。
- Windows の実機で、端末の無い実行の同期のときに窓が出ないことの確かめ（人）。
- `cli:tmp/detached-check.cjs` は確かめ用に作ったファイルで、sandbox で消せなかった。commit の対象外だが、消してよい。

## 6. 関連ドキュメント

- [[prj-0001:pjr-xdgk-git-network-cross-platform-tests|PJR-XDGK]]: 起票の元の「気づいた点」と、Windows・macOS の検査の案
- [[prj-0001:pjr-aptb-sync-fetch-noninteractive-auth|PJR-APTB]]、[[prj-0001:pjr-9s0t-sync-write-noninteractive-auth|PJR-9S0T]]: 通信の監視を入れた項目
