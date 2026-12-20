---
specdojo:
  id: prj-0001:pjr-cyd9-attach-notice-not-injected
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: in-progress
  priority: medium
  owner: DEV
  registered_at: "2026-12-20T00:03:43Z"
  due_on: "2026-12-24"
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

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 関係者       | _TODO_ |

## 4. 対応方針

- 原因を確かめる: 通知の差し込みのどの段（監視の結果・まとめる時間・待ち受けの見分け・入力の追跡）で止まったかを特定する。claude 2.1.349 以降の待ち受けの画面を `node-pty` で録り、待ち受けの見分けの型と照らす。録りは executor が claude を起動できない場合、オーケストレーターか indie が取って渡す。
- 原因が見分けの型なら、型を直し、録りを `tests/fixtures/orchestrator-attach/` に足して、待ち受け・処理中・確認の各画面の判定をテストで確かめる。既存の録り（2.1.341・2.1.348）の判定は変えない。
- 原因が別の段なら、その段を直してテストを足す。原因が特定できない場合は直さず、調べた内容と次に要る情報を個票の対応結果に書いて止める。
- 通知が入らないまま続く状態に気づけるようにする。差し込みを控えている理由（待ち受けと見なせない時間が続いているなど）を、オーケストレーターが端末の外から読める形で出すかを executor が案として書き、出す場合は書く先と文面を決めて理由を対応結果に書く。
- 検査: specdojo-cli で `npm run typecheck`、`npm run lint:ts` と attach のテストを通し、`npm test` は親の検証で通す。
- CHANGELOG は変えない。個票の対応結果の「CHANGELOG に書く事項」の小節に区分と行の文案を書く。

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
