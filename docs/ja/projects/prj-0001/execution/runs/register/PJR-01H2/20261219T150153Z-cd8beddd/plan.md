---
specdojo:
  id: prj-0001:xep-pjr-01h2-20261219t150153z-cd8beddd
  type: exec-plan
  rulebook: none
  task_id: PJR-01H2
  name: "worktree の project で、元のチェックアウトの手元設定が宣言していない project を持つと設定の読み込みが止まる"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
---

# Edit Plan: PJR-01H2 worktree の project で、元のチェックアウトの手元設定が宣言していない project を持つと設定の読み込みが止まる

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-01H2「worktree の project で、元のチェックアウトの手元設定が宣言していない project を持つと設定の読み込みが止まる」に対応する。

specdojo-prj-0002（specdojo-specdojo の worktree）で register changes・doctor の移行のお知らせが、specdojo-specdojo の手元設定の projects.prj-0001 を『宣言されていない project』として拒み止まる。0.19.0 でも同じ。

## 2. 対象項目

- `id`: PJR-01H2
- `type`: issue
- `priority`: high
- `owner`: _TODO_
- `due`: _TODO_
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-01h2-local-config-worktree-undeclared-project.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-01H2/20261219T150153Z-cd8beddd/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 現象（2026-12-19、0.18.0）: specdojo-prj-0002 で npx specdojo register changes --project prj-0002 と doctor の notices が『Invalid .specdojo/specdojo.local.config.json (/workspaces/specdojo-workspace/specdojo-specdojo/.specdojo/specdojo.local.config.json): projects.prj-0001: project is not declared in .specdojo/specdojo.config.json』で止まる。
- きっかけ: specdojo-specdojo の手元設定に 12/19 13:04、projects.prj-0001.repos（lp → ../specdojo-lp）が足された。prj-0002 の共有設定には projects.prj-0001 が無い（`external_projects` の prj-0001 だけ）。
- 原因の見立て: dist/shared/local-config.js の resolveLocalConfigFiles は、linked worktree で `SPECDOJO_LOCAL_CONFIG` が無いと元のチェックアウトの手元設定を必ず読み、その projects をこの worktree の共有設定と照らして拒む。0.19.0 の同じ関数も同じ（worktree 自身の手元設定は上に重ねるだけ）。
- 回避: `SPECDOJO_LOCAL_CONFIG=none` を付けると読める（prj-0002 は手元設定を使わないため影響なし）。prj-0002 のオーケストレーターは直るまでこれで動かす。
- 直し方の候補（prj-0001 で決める）: (a) 元のチェックアウトから引き継いだ手元設定では、この worktree の共有設定に無い project を誤りにせず読み飛ばす、(b) 別の project の統合ブランチを持つ worktree では元の手元設定を読まない、(c) 手元設定の側で回避する。担当と期限は prj-0001 の側で決める。
- 仕分け（2026-12-19、specdojo-orchestrator）: 優先度の案は high（今は high）。理由: 受け付ける（indie、2026-12-19）。直し方は (a) 引き継いだ手元設定で、この worktree の共有設定に無い project を誤りにせず読み飛ばす、を 0.19.1 で出す。当座は specdojo-specdojo の手元設定から lp の repos を外し、prj-0002 は環境変数なしで読めることを確かめた。

## 3. 進め方

1. 個票（存在する場合）を読み、目的・完了条件・制約を把握する。登録簿の一覧は大きいため読まない。
2. 個票に完了条件がある場合はそれを作業の基準にする。無い場合はタイトルと説明から完了条件の仮説を立て、記録する。pipeline では個票の対応結果と executor の報告の `handoff` に書き、result を直接書ける実行形式では result に明記する。
3. 関連する成果物・設計書・実装を確認し、対象ファイルを特定して変更する。
4. 個票が存在する場合は、個票の作業内容・対応結果セクションを実施内容で更新する。作業内容の表は、各行の状態とメモを実績に合わせる。終えた行は状態を `done` にし、`_TODO_` を残さない。executor が実行できない行（grade の起動など）は状態を `open` のまま残し、その理由をメモに書く。理由のない `done` 以外の行や `_TODO_` の残る行があると、post-review と `register close` は完了にしない。
5. 個票の完了条件が result への記載を求める場合、pipeline の executor は個票の対応結果と報告の `handoff` の両方に書く。reporter と runner が result の申し送りへ反映する。executor は result を直接編集しない。
6. 判断に迷う箇所は _TODO_ / _ASSUMPTION_ で残し、根拠と次のアクションを記録する。pipeline では個票の対応結果と報告の `handoff` に書き、result を直接書ける実行形式では result に書く。

### grade result から展開された finding

- なし

plan に展開された finding は、message と同じ viewpoint ID の判定根拠に照らして解消する。未解消、根拠不足、または判断不能の場合は、理由と次のアクションを記録する。pipeline では個票の対応結果と報告の `handoff` に書き、result を直接書ける実行形式では result に書く。grade result サイドカーは再評価時に更新されるため、本タスクでは直接編集しない。

## 4. 完了手順

1. 「進め方」に従って対応を完了する。
2. 共通規約に従って、必要な整形・静的検査を実行する。
3. result に実施内容・変更ファイル・申し送りを記入する。pipeline では executor は実施内容・変更ファイル・検証結果を報告し、申し送りを `handoff` に記載する。reporter と runner が result を記入する。これはタスク完了に必須であり、_TODO_ を残したまま終了しない（詳細は共通規約を参照）。
4. 登録簿（`pjr-index.md`）の行と個票のステータス項目は変更しない。状態遷移（review / close など）は runner と人間が行う。

## 5. 異常終了の条件

- 前提不足・対象ファイル不明・静的検査未解消の場合は異常終了する（終了コード 1）。
- 標準エラー出力に理由を出力する（例: `blocked: <reason>; need=<next action>; ref=<path>`）。
- agent 自身は登録簿の状態を変更せず、終了コードと標準エラー出力で runner に結果を返す。

## 再開の指示（2026-12-19T15:09:37.758Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 親の検証の `npm run typecheck` が `tests/src/shared/local-config.test.ts` の 491〜492 行目の TS18047（`result.config` が null の可能性）で落ちた。テストで null でないことを確かめる（例: `expect(result.config).not.toBeNull()` の後に `result.config!` か、`if (!result.config) throw`）よう直す。ほかの変更はしない。

`共通規約 sha256:b36f504ac76cfe48bed51bc66f04581399ca76f84c93600086057987c3420bbb` `docs/ja/projects/prj-0001/execution/conventions/b36f504ac76cfe48bed51bc66f04581399ca76f84c93600086057987c3420bbb.txt`
