---
specdojo:
  id: prj-0001:xer-pjr-cyd9-20261220t004012z-72cebf39
  type: exec-result
  task_id: PJR-CYD9
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-CYD9/20261220T004012Z-72cebf39/plan.md
  started_at: "2026-12-20T00:41:20.830Z"
  completed_at: "2026-12-20T00:52:34.116Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- PJR-CYD9: 原因は特定できず、注入の判定は変えていない。cli の attach に、監視の状態と注入を待つ理由（画面による理由では画面の末尾も）を Git の共通ディレクトリの `specdojo/orchestrator-attach/&lt;project-id&gt;.json` に書く記録（`src/orchestrator/attach-status.ts`）を足し、テスト・コマンドリファレンス・設計ガイド・個票の対応結果を更新した。attach のテスト 93 件が通った。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/coordinator-orchestrator-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference.md`: 変更
- `cli:src/orchestrator/attach.ts`: 変更
- `cli:tests/src/orchestrator/attach.test.ts`: 変更
- `cli:src/orchestrator/attach-status.ts`: 追加

## 3. 申し送り

- 原因は未特定（対応方針に従い判定は直していない）。残る候補（推測）: (a) `ScreenTail` の画面の模型の食い違い（画面の下端でカーソル移動を止めない、スクロール領域・行の挿入と削除・ECH を扱わない。代替画面で変わったセルだけを描き直すため、一度ずれると直らない）、(b) 入力の追跡が Esc などによる下書きの消去を追えず `input-pending` が続く、(c) 利用上限の読み取りで通知を止めたままになる。調べた内容は個票の対応結果「調べた内容」の表にある。
- indie への依頼: 今動いている attach を起動し直す前に、端末に `[orchestrator attach]` で始まる行（`register watch failed` など）が出ていないか、待ち受けの最下行に `shift+tab to cycle` があるかを確かめる。その後、この変更を含むビルドで attach を起動し直す。
- 次に通知が届かないときは `$(git rev-parse --git-common-dir)/specdojo/orchestrator-attach/prj-0001.json` の `waiting.reason` と `waiting.screen` を読み、理由ごとに次の手を決める（unknown で画面が実際と違う→模型の食い違い・`@xterm/headless` の追加を利用者に諮るか模型を直す todo を起票、unknown で同じ→型を直す、input-pending→入力の追跡を直す、limit→上限の読み取りを確かめる）。
- claude 2.1.349 以降の待ち受け・処理中・確認の画面の `node-pty` の録りは、executor が claude を起動できないため、オーケストレーターか indie が取って cli の `tests/fixtures/orchestrator-attach/` に置く。
- CHANGELOG に書く事項（区分: 追加）: `orchestrator attach` が、監視の状態と、通知を注入できずに待っている理由（入力中・処理中・承認の確認・待ち受けと見分けられない画面・利用上限）を、Git の共通ディレクトリの `specdojo/orchestrator-attach/&lt;project-id&gt;.json` に書くようにしました。通知が届かないときは、端末を見ずにこのファイルで理由を確かめられます。待ち受けと見分けられないときは、見分けに使った画面の末尾も残します。attach が終わるとファイルを消します（PJR-CYD9）。
- 別の項目にする案: `doctor` などの区切りの確認で状態のファイルを読み、長く待っている注入（`waiting.since` が古い）や止まった監視（`watch.state` が stopped、`updated_at` が古い）を知らせる。
- 適用外の検証: `npm run validate:history-links`（project の package.json に validate:history-links のスクリプトが無い）
- 人の確認が必要: `claude 2.1.349 の画面の node-pty の録り`（実機の claude を起動して待ち受け・処理中・確認の画面を録る必要がある（オーケストレーターか indie））

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-CYD9` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                            | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-CYD9` | `cli`      | `feature/prj-0001/attach-notice-not-injected` | `exec/prj-0001-PJR-CYD9` | merged    | not applicable | `32272d79f64c26f159553aff480663c7f2bcaec0` | 2026-12-20T01:01:17.012Z |
| `prj-0001:PJR-CYD9` | `vscode`   | `develop`                                     | `exec/prj-0001-PJR-CYD9` | unchanged | not applicable | not applicable (no changes)                | 2026-12-20T01:01:17.012Z |

<!-- markdownlint-enable MD013 -->
