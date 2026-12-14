---
specdojo:
  id: prj-0001:pjr-481x-orchestrator-attach
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-14T14:13:36Z"
  derived_from:
    - PJR-S7N9
  depends_on:
    - PJR-R9MT
---

# PJR-481X orchestrator attach で TUI を PTY で包み、register の変化を通知する（claude）

## 1. 概要

node-pty で TUI を包む orchestrator attach を作り、待ち受けのときだけ決まった 1 行の通知を注入する。最初は claude の待ち受けに対応する

## 2. 入力

- PJR-9SCM で設計した統括のガイドの「register の変化の通知」の章の「実装の分け方の案」の 2 段目。cli は feature/coordinator で統合する
- 利用者は 2026-12-14 夜、PTY の件を朝まで自律で進めるよう指示した（indie）。node-pty は案 A で承認済み

## 3. 完了条件

- `node-pty` は、run の前にオーケストレーターが `feature/coordinator` の `package.json` の `optionalDependencies` と `package-lock.json` に足しておく（利用者の承認済み。executor は `package.json` を変えない）。
- cli の `feature/coordinator` の `docs/ja/specdojo/guides/coordinator-orchestrator-guide.md` の「register の変化の通知」の章（PJR-9SCM） の「コマンドの形」「PTY」の表のとおりに、`specdojo orchestrator attach` がある。起動の組み立ては `orchestrator launch` と共通にし、起動だけを PTY へ替える。`launch` は変えない。
- 端末の大きさ（起動と `SIGWINCH`）・raw モードの入出力・`SIGTERM`・`SIGHUP` の受け渡し・終了コード（子のまま、シグナルなら 128 + 番号）を扱う。`node-pty` が読めないときと、標準入出力が端末でないときは、stderr に 1 行出して `launch` と同じ起動に切り替える。
- 間隔ごとに PJR-R9MT（監視の部品）の部品で変化を数え、まとめる時間のあいだの変化を 1 回の通知にし、章の「通知の文面」の決まった 1 行だけを bracketed paste で注入して Enter を送る。項目の題・本文・主体は入れない。
- 「待ち受けの見分け方」の 3 条件（入力中でない・出力が静か・画面が待ち受け）がそろったときだけ注入し、注入の直前にもう一度確かめる。claude の型を `src/orchestrator/attach-idle.ts`（案）の表に置く。型は実機の画面で決めるのが望ましいが、executor の環境で claude を PTY で起動して画面を写せないときは、Claude Code の公開の表示から仮の型を置き、`_ASSUMPTION_` と実機で確かめる段（通しの確認の todo）を対応結果に書く。型の無いプロバイダーでは注入せず、起動のときに 1 行知らせる。
- 単体テスト: 録った（または作った）出力の列で、入力中・処理中・承認の確認の途中に注入しないこと、待ち受けで 1 回だけ注入すること、変化が続いたら件数を足すこと、`node-pty` が無いときの切り替え、終了コード。`node-pty` は差し替えられる形にしてテストで本物を要らなくする。
- 統括の skill の雛形（`templates/coordinator/skills/coordinator-orchestrator/SKILL.md`）と prj-0001 の運用メモに、`[specdojo]` の目印の行は読み取りのきっかけとして扱うと書く案を対応結果に書く（保護された設定・運用メモの反映は利用者の承認のもとで行う）。コマンドリファレンスに `orchestrator attach` が載っている。
- 親の検証（`npm run lint:ts`・`npm run typecheck`・`npm test` を含む）が通る。親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない（executor が流したテストだけを書く）。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
