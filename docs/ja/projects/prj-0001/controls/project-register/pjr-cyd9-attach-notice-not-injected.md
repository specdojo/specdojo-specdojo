---
specdojo:
  id: prj-0001:pjr-cyd9-attach-notice-not-injected
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: medium
  owner: DEV
  registered_at: "2026-12-20T00:03:43Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-20T07:07:47Z"
  conclusion: attach の診断の状態のファイルを足し、prj-0002 から prj-0001 への起票で通知が入ることを実際に確かめた。元の件の原因は未特定で、再発時は状態のファイルで切り分ける。
---

# PJR-CYD9 orchestrator attach が受信箱の項目（PJR-DYYZ）を検知しても通知を入れなかった

## 1. 課題内容

2026-12-20 08:43 に prj-0002 から起票された PJR-DYYZ（受信箱）について、prj-0001 のオーケストレーターの会話に orchestrator attach の [specdojo] の通知が 1 時間以上入らなかった。検知までは動いていると見られ、差し込みの段で止まっている疑いがある。原因を調べて直す。

## 2. 入力

- 事実: attach は 2026-12-18 22:16 に開発版の specdojo（cli の作業ツリーの dist）から --provider claude・--notify の既定（requests）で起動した。子の claude は 2.1.349。監視の子プロセス（attach-watch-process）は同じ PID のまま動き続け、CPU を使っている（確認が回っていると見られる）。
- 事実: 起動の時点に近い cli（4165f50）をビルドし、register changes --project prj-0001 --only requests --no-ack を流すと PJR-DYYZ を受信箱 1 件と数えた。検知は正しい。
- 事実: 監視が失敗すると attach は子プロセスを止めて通知を打ち切るが、子は生きている。前回の通知（2026-12-19 14:40、PJR-01H2 の受信箱）は裏のタスクの実行中にも届いていた。
- 原因の候補（推測）: (1) 待ち受けの見分けの型は claude 2.1.348 の録りで確かめたもので、2.1.349 の画面と合わず待ち受けと見なされない。(2) 入力欄に打ちかけの文字があり、差し込みを控えた。(3) 動いている attach は PJR-30PQ（版の変化で監視を起動し直す）より前のコード。
- attach は誤りを端末の標準エラーにだけ出すため、オーケストレーターからは見えない。端末に register watch failed などの行が出ていないか、待ち受けの最下行に shift+tab to cycle があるかは indie に見てもらう。
- 通知から develop への取り込みは仕様の外（attach は sync のリモート追跡の ref だけを更新し、develop へは register branch-merge か exec の自動の取り込みで入る）。この issue の範囲は通知が入らないことだけ。

## 3. 影響範囲

| 観点         | 影響                                                                                       |
| ------------ | ------------------------------------------------------------------------------------------ |
| スコープ     | `orchestrator attach` の通知の注入の段だけ。検知・取り込み・develop への取り込みは変えない |
| スケジュール | 受信箱の依頼に気づくのが、オーケストレーターの区切りの確認（`doctor` など）まで遅れる      |
| コスト       | 小さい。状態のファイルの書き込みは 30 秒ごとと変化のときだけ                               |
| 品質         | 通知が届かないまま続いても、端末を見ないと気づけなかった                                   |
| 関係者       | indie（端末の確認と録り）、prj-0001 のオーケストレーター                                   |

## 4. 対応方針

- 原因を確かめる: 通知の差し込みのどの段（監視の結果・まとめる時間・待ち受けの見分け・入力の追跡）で止まったかを特定する。claude 2.1.349 以降の待ち受けの画面を `node-pty` で録り、待ち受けの見分けの型と照らす。録りは executor が claude を起動できない場合、オーケストレーターか indie が取って渡す。
- 原因が見分けの型なら、型を直し、録りを `tests/fixtures/orchestrator-attach/` に足して、待ち受け・処理中・確認の各画面の判定をテストで確かめる。既存の録り（2.1.341・2.1.348）の判定は変えない。
- 原因が別の段なら、その段を直してテストを足す。原因が特定できない場合は直さず、調べた内容と次に要る情報を個票の対応結果に書いて止める。
- 通知が入らないまま続く状態に気づけるようにする。差し込みを控えている理由（待ち受けと見なせない時間が続いているなど）を、オーケストレーターが端末の外から読める形で出すかを executor が案として書き、出す場合は書く先と文面を決めて理由を対応結果に書く。
- 検査: specdojo-cli で `npm run typecheck`、`npm run lint:ts` と attach のテストを通し、`npm test` は親の検証で通す。
- CHANGELOG は変えない。個票の対応結果の「CHANGELOG に書く事項」の小節に区分と行の文案を書く。

## 5. 対応結果

原因は特定できていない。対応方針に従い、注入の判定（待ち受けの見分けの型・入力の追跡・画面の模型）は直していない。次に届かなかったときに原因が読めるよう、注入を待つ理由を端末の外から読めるファイルに書くようにした。

### 5.1. 調べた内容

cli の `src/orchestrator/` の attach（`attach.ts`・`attach-idle.ts`・`attach-notify.ts`・`attach-limit.ts`・`attach-watch.ts`・`attach-watch-process.ts`・`attach-version.ts`・`attach-fetch.ts`）を読み、個票の事実と照らした。executor の環境からは、動いている attach と claude のプロセス（`ps`）や cli の Git の履歴は見られなかった。

| 段                   | 判定                         | 根拠                                                                                                                                                                                                                                                                                                                           |
| -------------------- | ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 検知                 | 止まっていない               | 個票の事実どおり、同じ版の cli が PJR-DYYZ を受信箱 1 件と数える                                                                                                                                                                                                                                                               |
| 監視の失敗           | 考えにくい                   | 監視が失敗すると親は子を SIGKILL して通知を止める。子が同じ PID で生きているため、失敗はしていないと見られる                                                                                                                                                                                                                   |
| 版の更新（候補 3）   | 通知が入らない原因ではない   | PJR-30PQ 入りなら、dist の作り直しで子が起動し直され PID が変わる。同じ PID のままなのは、30PQ より前のコードか、起動後に dist を作り直していないかのどちらか。どちらでも、注入を決める親の確かめ（`poll`）は 30PQ の前後で同じ                                                                                                |
| まとめる時間         | 考えにくい                   | 依頼の鍵が通知済みでなければ、`--coalesce` の後に注入を待つ状態になる。読まれた鍵は覚えから消える                                                                                                                                                                                                                              |
| 見分けの型（候補 1） | 版の違いだけでは説明しにくい | 動いている claude は 2.1.349 のまま起動から変わらない。同じプロセスへ 2026-12-19 14:40 に通知が届いているため、2.1.349 の待ち受けの画面そのものが型に合わないとは考えにくい                                                                                                                                                    |
| 画面の模型           | 残る候補（推測）             | `ScreenTail` はカーソルの下・絶対位置の移動を画面の下端で止めず、スクロール領域・行の挿入と削除・文字の消去（`ECH`）を扱わない。2.1.348 の `--agent` の起動は代替画面で、変わったセルだけを描き直す。一度食い違うと描き直されない行が残り、古い処理中の行（`busy`）や入力欄の下の余分な行（`unknown`）が待ち受けを外し続け得る |
| 入力の追跡（候補 2） | 残る候補（推測）             | 打った文字の数は Enter・Ctrl+C・Ctrl+U・Backspace だけで戻す。Esc などで下書きを消すと数が残り、次に文字を打って送るまで `input-pending` が続く                                                                                                                                                                                |
| 利用上限             | 残る候補（推測）             | 上限の表示を読んだ間は通知を止める。リセットの時刻を読めないと、利用者が操作するか表示が消えるまで止まる                                                                                                                                                                                                                       |

### 5.2. 変更

- cli の `src/orchestrator/attach-status.ts` を足した。attach は通知を入れる間、監視の状態と注入を待つ理由を、既読のカーソルと同じ Git の共通ディレクトリの `specdojo/orchestrator-attach/<project-id>.json` に書く。
  - 書く時: 監視の確認の終わり・理由の変化・注入のときと、30 秒ごと。attach が終わったら消す。書けなくても注入は止めず、stderr へ 1 回だけ案内を出す。
  - 中身: `pid`・`provider`・`pattern_verified_version`・`updated_at`・`watch`（状態・最後の確認・誤り）・`waiting`（待っているもの・待ち始め・理由・理由の始まり）・`last_injected_at`。理由は `typing`・`input-pending`・`output`・`busy`・`confirm`・`unknown`・`limit`。
  - 理由が画面の見分けによるとき（`output`・`busy`・`confirm`・`unknown`）だけ、見分けに使った画面の末尾の行（`waiting.screen`）を残す。入力中の理由では下書きが映るため残さない。ファイルは commit されない場所に `0600` で置く。
- 書く先をこの場所にした理由: オーケストレーターは Read か `cat` で読め、worktree をまたいで 1 つに決まり、保護された `.specdojo/` を書かずに済むため。stderr への定期の行は TUI の画面を崩し、オーケストレーターからも見えないため選ばなかった。
- cli の `src/orchestrator/attach.ts`: 監視に `statusPath` を足し、確かめ（`poll`）・監視の確認・注入・終了で状態を渡すようにした。注入の判定そのものは変えていない。
- cli の文書: `docs/ja/specdojo/references/command-reference.md` の `orchestrator attach` に、ファイルの場所・項目・理由の表を足した。`docs/ja/specdojo/guides/coordinator-orchestrator-guide.md` の「待ち受けの見分け方」に、小節「注入を待つ理由の記録」を足した。
- cli の `tests/src/orchestrator/attach.test.ts` に、状態のファイルのテストを足した（場所、理由が変わるときと間隔ごとの書き直し、待ち始めの時刻を保つこと、下書きの画面を残さないこと、注入と終了、監視の失敗、利用上限の間、書けないときに 1 回だけ知らせること）。

### 5.3. 確認結果

- `npx vitest run tests/src/orchestrator/attach.test.ts`（cli）: 93 件すべて通った。
- `npx prettier --check`（変えた ts と md）: 通った（`--write` で整えた後）。
- `npm run typecheck`・`npm run lint:ts`・`npm test` は親の検証で通す。

### 5.4. 次に要る情報

1. indie: 今動いている attach を起動し直す前に、端末に `[orchestrator attach]` で始まる行（`register watch failed` など）が出ていないか、待ち受けの最下行に `shift+tab to cycle` があるかを見る。起動し直すと今の状態は失われる。
2. この変更を含むビルドで attach を起動し直す。次に通知が届かないときは、`$(git rev-parse --git-common-dir)/specdojo/orchestrator-attach/prj-0001.json` を読む。
   - `waiting.reason` が `unknown` で、`waiting.screen` が実際の画面と違う: 画面の模型の食い違い。端末の画面を組み立て直す部品（`@xterm/headless` など）を依存に足す案を利用者に諮るか、模型を直す todo を起票する。
   - `unknown` で `waiting.screen` が実際の画面と同じ: 型の不一致。claude の新しい版の画面を録り、型を直す。
   - `input-pending`: 入力の追跡が下書きの消し方を追えていない。消したキーを確かめて追跡を直す。
   - `busy`・`output` が続く: 画面の中の古い行か、止まらない表示（時間の数え上げなど）。`waiting.screen` で確かめる。
   - `limit`: 利用上限の読み取り。リセットの時刻が読めているかを確かめる。
3. claude 2.1.349 以降の待ち受け・処理中・確認の画面の `node-pty` の録り。executor は claude を起動できないため、オーケストレーターか indie が取って `tests/fixtures/orchestrator-attach/` に置く。

### 5.5. 再発防止

通知が届かないまま続いても、オーケストレーターは状態のファイルの `waiting.since` と `reason` で気づける。区切りの確認（`doctor` など）でこのファイルを読み、長く待っている注入を知らせる案は、別の項目として検討する（申し送り）。

### 5.6. CHANGELOG に書く事項

- 区分: 追加
- 行の文案: `orchestrator attach` が、監視の状態と、通知を注入できずに待っている理由（入力中・処理中・承認の確認・待ち受けと見分けられない画面・利用上限）を、Git の共通ディレクトリの `specdojo/orchestrator-attach/<project-id>.json` に書くようにしました。通知が届かないときは、端末を見ずにこのファイルで理由を確かめられます。待ち受けと見分けられないときは、見分けに使った画面の末尾も残します。attach が終わるとファイルを消します（PJR-CYD9）。

attach の再起動での確かめ（2026-12-20 15:41 起動、indie）: ターミナルに [orchestrator attach] の行は出なかった。この行は失敗・警告（見張りの停止、fetch の準備の失敗、user の email が無いときの案内など）のときだけ出るため、出ないのは正常。画面の下に shift+tab to cycle が出ており、待っている画面の判定の目印は合っている。状態のファイル（.git/specdojo/orchestrator-attach/prj-0001.json）は watch.state が running で約 30 秒ごとに更新され、error は null、last_injected_at は null（受信箱が空のため）。残る確かめは、受信箱に項目が届いたときに通知が入るか（次の prj-0002 からの起票で確かめる）。

prj-0002 の attach での確かめ（2026-12-20）: prj-0001 から prj-0002 へ todo（PJR-MCWT）を 15:54:27 に起票したところ、prj-0002 の attach の状態のファイル（.git/specdojo/orchestrator-attach/prj-0002.json）の last_injected_at が 15:55:59（約 1 分半後）になり、watch.state は running、error は null だった。同じ仕組みで、よそからの受信箱の項目の通知が入ることを確かめた。prj-0001 の attach での確かめは、次に prj-0002 から prj-0001 へ起票があったときに行う。

indie が prj-0002 の画面に [specdojo] の通知の 1 行が出たことを確かめた（2026-12-20）。

close の判断（2026-12-20、indie）: prj-0002 は登録簿の同期を使わず、通知の道（専用ブランチをリモートから取り込んで気づく）が prj-0001 と違うため、prj-0002 での確かめでは close しない。次に prj-0002 から prj-0001 へ起票があったとき、prj-0001 の状態のファイルの last_injected_at と画面の通知を確かめて close する。prj-0002 の同期を使うかは prj-0002 の question で問うた。

prj-0001 の attach での確かめ（2026-12-20）: prj-0002 が prj-0001 へ issue PJR-DEDE を 16:05:45 に起票し（専用ブランチ経由）、prj-0001 の attach が 16:07:03（約 1 分 20 秒後）にこのセッションへ『[specdojo] register に依頼 1 件（受信箱 1…）』の通知を入れた。状態のファイルの last_injected_at も 16:07:03。元の件（PJR-DYYZ の通知が来なかった）と同じ、専用ブランチをリモートから取り込んで気づく道で通知が入ることを確かめた。元の件の原因は特定できなかったが、診断の状態のファイルを足したので、再発すれば状態のファイル（watch.state・error・waiting）で切り分けられる。

## 6. 関連ドキュメント

- [[specdojo:coordinator-orchestrator-guide|統括オーケストレーター設計ガイド]]: 「注入を待つ理由の記録」を足した。
- [[specdojo:command-reference|コマンドリファレンス]]: `orchestrator attach` に状態のファイルの説明を足した。
- [[prj-0001:pjr-481x-orchestrator-attach]]: attach の待ち受けの見分けの元の項目。
- [[prj-0001:pjr-30pq-attach-version-reload]]: 版の更新で監視を起動し直す項目（候補 3）。
- [[prj-0001:pjr-dad0-attach-e2e-check]]: 通知を実地で確かめる項目。
- [[prj-0001:pjr-dyyz-reporter-settings-push-deny]]: 通知が届かなかった受信箱の項目。
