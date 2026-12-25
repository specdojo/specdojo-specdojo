---
specdojo:
  id: prj-0001:pjr-cqjm-fix-load-sensitive-tests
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
  registered_at: "2026-12-25T15:30:03Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-25T19:51:52Z"
  conclusion: 負荷や時刻に左右されるテスト 4 件を直した（cli の feature/night-1226-code）。統合テスト全件を 3 本同時に流すと 1 件が時間切れになる点は、worker の数の上限の判断として残した
  derived_from:
    - PJR-NGHM
  commit_type: test
  commit_scope: ci
---

# PJR-CQJM 負荷や順番に左右されるテストを直す

## 1. 概要

全件のテストが、並行の負荷で時々落ちる原因を直す

## 2. 入力

- indie が 2026-12-26 の就寝前に、朝までの自律的な作業と claude の枠の活用を依頼した
- indie が 2026-12-26 の就寝前に「もっとできるのでは？」と述べ、朝までの作業を足した

## 3. 完了条件

- 負荷が高いときに落ちたことのあるテスト（`tests/src/register/sync-branches.integration.test.ts` の branch-check など）と、時刻・順番・残った状態に左右されるテストを探し、原因を書いてある。
- 待ち時間の延長や再試行で隠さず、原因を直す。製品の不具合が原因のときは、`src` を直さずに再現の手順を対応結果に書く。
- 直したテストは、ほかのテストと同時に流しても 5 回続けて通る。確かめている内容を弱めない。
- 特に遅いテストの上位と、短くする案を対応結果に書く（変更はしない）。
- `CHANGELOG.md` と保護された設定は変えない。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                                                                                                  |
| --- | -------------------------------------------- | ---- | ---- | --------------------------------------------------------------------------------------------------------------------- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | 親の検証のログ（`execution/runs/**/parent-validation-*.log`）の失敗を集計し、負荷をかけた再現と順番の入れ替えで調べた |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | done | `cli` のテスト 4 件を直し、補助と単体テストを足した。直したテストに触れる文書の記述はなく、文書の変更は不要           |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | 統合テスト全件を並べて 5 回流し、すべて通った。`lint:ts`・`typecheck` は親の検証に任せる                              |

## 5. 対応結果

### 5.1. 調べ方

- 親の検証のログ（`execution/runs/**/parent-validation-*.log`）の `FAIL` を集計し、12 月の失敗を「その項目自身の作業中の失敗」と「変更と関係のない失敗」に分けた。
- `cli` の統合テスト全件（143 ファイル・1202 件）を 2 本・3 本同時に流し、負荷（load average 60〜70、16 コア）をかけた。
- 単体・統合の全件を、ファイル内のテストの順番を入れ替えて流した（`--sequence.shuffle.tests --sequence.seed=20261226`）。どちらも全件通り、順番に左右されるテストは見つからなかった。
- テストのコードから、実時計の上限の検証・「今日」の日付・固定の一時パス・stderr の回数の検証を検索した。

### 5.2. 見つけた原因と対応

| No  | テスト                                                                                                              | 落ち方                                                                                                                                                                                | 原因                                                                                                                                                                                                                                                          | 対応                                                                                                                                                                                           |
| --- | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | `tests/src/register/sync-branches.integration.test.ts` の branch-check                                              | `expected "Mock" to be called 1 times, but got 2 times`（PJR-D78F の親の検証、2026-12-23）                                                                                            | stderr への書き込みの総数を 1 回と決めていた。同じ経路の git は、一時的な失敗のやり直しの告知（`gitRetryNotice`）を stderr に出す                                                                                                                             | 直した。やり直しの告知を除いた残りが、外部 project の警告 1 件だけであることを中身で比べる                                                                                                     |
| 2   | `tests/src/coordinator/` の `grant`・`move`・`plan` の統合テスト                                                    | 記録なし（コードの読みで見つけた）                                                                                                                                                    | 計画の日付を実時計の UTC の今日にし、fixture の `register_date_timezone` も UTC だった。計画は題の日付の終わりまで有効で、1 日の上限も同じ日で数えるため、起票から付与までに UTC の 0 時（日本時間の 9 時）をまたぐと `expired` になるか、11 件目の付与が通る | 直した。いまが 12 時台になる固定オフセットのタイムゾーン（`Etc/GMT` の系列）を fixture に使い、暦日の境目を 11 時間以上遠ざけた。相手の CLI が子プロセスで実時計を読むため、時計は止めていない |
| 3   | `tests/src/register/register-branch-refresh.integration.test.ts` の「merges back into develop with branch-merge …」 | `Test timed out in 30000ms`（今回の再現）                                                                                                                                             | 既定の 30 秒の上限で流れるテストのうち最も重い（単独で約 2.5 秒）。統合テスト全件を 3 本同時に流すと 30 秒を超える。2 本同時では 16 秒で通る                                                                                                                  | 直していない。上限の延長は完了条件に反し、テストの側に削れる手順がない。もとの原因は「遅いテストの上位と、短くする案」の案 1                                                                   |
| 4   | `tests/src/register/register-branch.integration.test.ts`                                                            | 1 件が 30 秒で時間切れの後、同じファイルの 4 件が時間切れか `expected 1 to be undefined` で落ち、`not a git repository` のやり直しの告知（2・5・10 秒）が出る（PJR-FSSB、2026-12-16） | 推定: 時間切れになったテストの処理は止まらず、`afterEach` が fixture を消した後も git を呼び続ける。やり直しの待ちがイベントループを止め、`process.exitCode` も書き換えるため、後続のテストが巻き込まれる                                                     | 直していない。始まりは No 3 と同じ負荷による時間切れ                                                                                                                                           |
| 5   | 統合テスト 15 ファイル・60 件                                                                                       | 30〜180 秒の時間切れ（PJR-8B9E、2026-12-24、82 ファイルで 575 秒）                                                                                                                    | No 3 と同じ負荷による時間切れ。何と重なったかは記録にない                                                                                                                                                                                                     | 直していない                                                                                                                                                                                   |

- No 1 の 2 回目の出力の文は記録に残っていない。直す前の検証（総数が 1 回）のまま、負荷 70 で 240 回流しても再現しなかった。原因は、この経路で負荷に左右される stderr の出力がやり直しの告知だけであることからの推定である。再発したときは、直した検証が余分な出力の文を失敗の内容に出す。
- 12 月のほかの失敗（`kill-stale-vscode`・`pipeline-e2e`・`grade/run-stop` など）は、その項目自身の作業中の失敗で、負荷や順番によるものではなかった。
- 製品の不具合が原因のものはなかった。`src` は変えていない。

### 5.3. 直していない、時刻に左右されうるテスト

実時計の上限を検証しているテスト。記録にも今回の負荷（統合テスト全件 9 回）にも失敗はなく、変えていない。

| テスト                                                                                                                    | 検証                                                                                                  | 左右されるもの                                       |
| ------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| `tests/src/exec/worktree-process.integration.test.ts`                                                                     | `detection_lag_ms`・`event_loop_delay_max_ms` が 1 秒未満、2 秒の子が終わる前に検証の終わりを検知する | 子プロセスの起動と検知の遅れ                         |
| `tests/src/exec/parent-validation-output.integration.test.ts`                                                             | `duration_ms` が 2.5 秒未満、検知の遅れが 1 秒未満                                                    | 同上                                                 |
| `tests/src/exec/parent-validation-timeout.integration.test.ts`                                                            | 停止まで 8 秒未満・5 秒未満                                                                           | 停止の合図から終了までの時間                         |
| `tests/src/orchestrator/attach.test.ts`                                                                                   | イベントループの最長の間隔が 1 秒未満、終了まで 5 秒未満                                              | worker の割り当ての遅れ                              |
| `tests/src/exec/scheduler-lock-owner.test.ts`・`tests/src/exec/run/change-scope.test.ts`                                  | 2 秒未満で終わる（待たないこと・正規表現が暴走しないこと）                                            | 同上                                                 |
| `tests/src/register/fetch-sync-unattended.integration.test.ts`・`tests/src/orchestrator/attach-fetch.integration.test.ts` | 15〜30 秒未満で止まる                                                                                 | 子プロセスの停止の時間                               |
| `tests/src/grade/yaml.integration.test.ts`                                                                                | CLI の子プロセス 1 回ごとに 20 秒の上限                                                               | `tsx` での CLI の起動時間（負荷 70 で 1 件に 45 秒） |

### 5.4. 検証

- 直した 4 つのテストファイルを含む統合テスト全件を、2 本同時・3 本同時・単独で計 9 回流した。直したテストは 9 回続けて通った。3 本同時の 6 回のうち 4 回は、「見つけた原因と対応」の No 3 のテスト 1 件だけが時間切れで落ちた（ほかの 1201 件は通過）。
- 足した単体テスト `tests/helpers/midday-time-zone.test.ts`（26 件）は通った。UTC の 24 の時刻すべてで、選んだタイムゾーンの現地時刻が 12 時台になり、暦日が `Intl` の日付と一致することを確かめる。
- 変更したファイルは `prettier --check` を通った。`lint:ts`・`typecheck` は親の検証に任せた（executor の作業場所からは `cli` の設定で ESLint を流せない）。
- 「見つけた原因と対応」の No 3 の再現の手順: `cli` で `npm run test:integration` を 3 本同時に流す（16 コア）。3 本とも同じテストが 30 秒で時間切れになる。

### 5.5. 遅いテストの上位と、短くする案

計測は、統合テストを worker 6・単体テストと同時に流した回（統合 211 秒・単体 112 秒）。統合テストだけを単独で流すと 126 秒、2 本同時で約 250 秒、3 本同時で約 400 秒かかる。変更はしていない。

| 秒         | テスト                                                                                  |
| ---------- | --------------------------------------------------------------------------------------- |
| 16.6       | `tests/src/grade/yaml.integration.test.ts`（YAML grade CLI）                            |
| 15.6       | `tests/docs/specdojo/translations.test.ts`（単体で最も遅い。2 番目は 4.1 秒）           |
| 12.8・12.5 | `tests/tools/local-project-hooks.integration.test.ts`（2 件）                           |
| 11.0・9.2  | `tests/src/exec/register-wait-records.integration.test.ts`（2 件）                      |
| 8.3〜11.0  | `tests/src/exec/register-resume-register-sync.integration.test.ts`（8 件、計 約 77 秒） |
| 10.6       | `tests/src/exec/register-pipeline-e2e-two-repos.integration.test.ts`                    |
| 7.3〜10.3  | `tests/src/exec/register-pipeline-e2e*.integration.test.ts`（上位 32 件のうち 7 件）    |
| 10.2       | `tests/src/coordinator/move.integration.test.ts`                                        |
| 9.4・8.7   | `tests/src/exec/register-post-review-superseded.integration.test.ts`（2 件）            |

1. `vitest.integration.config.ts` に worker の上限がなく、`npm run test:integration` は 1 本で CPU の数（16）の worker を使う（`npm test` と単体は 2）。同時に流れた本数だけ worker が増え、「見つけた原因と対応」の No 3〜5 の時間切れのもとになる。上限を足す（`VITEST_MAX_WORKERS` で変えられる既定値）。単独の所要時間は延びるため、値は親の検証の所要時間と合わせて決める。`tests/repo/vitest-config.test.ts` の期待も合わせる。
2. `register-resume-register-sync`・`register-pipeline-e2e*` は、1 件ごとにリポジトリの fixture を作り直している。ファイルごとに 1 回作った fixture を複製して使う。
3. `yaml.integration`・`local-project-hooks` は、CLI を `tsx` の子プロセスで何度も起動する。同じプロセスの中でコマンドを呼ぶか、起動の回数を減らす。
4. `translations.test.ts` は 1 件で全文書を読む。読み込みを 1 回にまとめるか、ディレクトリごとに分ける。

案 2〜4 はコードの読みによる案で、効果は測っていない。

### 5.6. 成果物

- `cli:tests/src/register/sync-branches.integration.test.ts`
- `cli:tests/src/coordinator/grant.integration.test.ts`・`cli:tests/src/coordinator/move.integration.test.ts`・`cli:tests/src/coordinator/plan.integration.test.ts`
- `cli:tests/helpers/midday-time-zone.ts`・`cli:tests/helpers/midday-time-zone.test.ts`（新規）
- `CHANGELOG.md`・保護された設定・`src`・文書は変えていない。

### 5.7. 残課題と申し送り

- _ASSUMPTION_: 統合テストを 3 本以上同時に流したときの時間切れ（「見つけた原因と対応」の No 3〜5）は、テストの側では直さず、「遅いテストの上位と、短くする案」の案 1（worker の上限）の判断を人に委ねた。親の検証は `parent_validation_concurrency: 1` で 1 本ずつ流れるため、起きるのは親の検証のほかに全件のテストが流れたときと考えた。
- 「見つけた原因と対応」の No 1 の原因は推定で、再現できていない。
- 「遅いテストの上位と、短くする案」の案を進めるときは、別の項目として起票する。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-nghm-release-0-21-0]]
