---
specdojo:
  id: prj-0001:xep-pjr-3y2j-20261220t074148z-d34d0089
  type: exec-plan
  rulebook: none
  task_id: PJR-3Y2J
  name: "update --files-only がコメント付きの devcontainer.json を比べられない"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-3Y2J update --files-only がコメント付きの devcontainer.json を比べられない

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-3Y2J「update --files-only がコメント付きの devcontainer.json を比べられない」に対応する。

配った写しの確かめで、.devcontainer/devcontainer.json を JSON.parse で読むため、コメント付き（JSONC）の devcontainer.json は比べられずに飛ばされる。

## 2. 対象項目

- `id`: PJR-3Y2J
- `type`: issue
- `priority`: low
- `owner`: DEV
- `due`: 2026-12-24
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-3y2j-update-devcontainer-jsonc.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-3Y2J/20261220T074148Z-d34d0089/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 現象（prj-0002、0.19.0、2026-12-20）: npx specdojo update --files-only --dry-run が『Distributed files that were not compared (review them by hand): .devcontainer/devcontainer.json (devcontainer): Expected double-quoted property name in JSON at position 361 (line 13 column 3)』と出す。prj-0002 の devcontainer.json は prj-0001 の develop と同じ（PJR-QHCK で揃えた）で、コメントを含む。
- 原因の見立て: 0.19.0 の dist/update/generated-drift.js の inferDevcontainerOptions が、既存の devcontainer.json を JSON.parse で読む。VS Code の devcontainer.json はコメントを許すため、手で直した利用者のファイルで起きやすい。
- 直し方の候補（prj-0001 で決める）: JSONC として読む（jsonc-parser など）、または読めないときに理由と手で確かめる方法を今より具体的に示す。担当と期限は prj-0001 の側で決める。
- 仕分け（2026-12-20、specdojo-orchestrator）: 優先度の案は low（今は low）。理由: prj-0002 からの issue。prj-0001 の devcontainer.json も同じ内容で同じく起きる。受け付けて JSONC として読む方向で直す。担当 DEV・期限 2026-12-24（indie）。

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

## 再開の指示（2026-12-20T07:47:19.755Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- indie が `jsonc-parser` を cli の直接の依存にすることを承認した。`package.json` と `package-lock.json` への追加はオーケストレーターが別の feature ブランチで行うので、executor は触らない。`jsonc-parser`（3.3.1、node_modules にある）を import して devcontainer.json を JSONC として読む実装とテストを、完了条件のとおりに進める。

## 再開の指示（2026-12-20T07:50:23.080Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- JSONC の読み取りと比較のテストまでは済んでいる。残りの 2 つを足して終える。1 つ目は、`update --files-only --dry-run` の経路で、コメント付きの devcontainer.json が「not compared」に出ないことを確かめるテスト（既存の `tests/src/update/run.test.ts` の files-only のテストの形に合わせる）。2 つ目は、JSONC としても壊れたファイルの知らせの文（読めなかった位置と手で確かめる方法）を確かめるテスト。足したテストと `npm run typecheck`・`npm run lint:ts` を通して complete で終える。

## 再開の指示（2026-12-20T07:55:28.977Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 親の検証の typecheck と test-unit が、`tests/src/update/generated-drift.test.ts` の 92 行目で落ちた。正規表現 `/}\s*$/u` は u フラグでは `}` を単独で書けない（TS1508、Invalid regular expression）。`/\}\s*$/u` に直す。ほかの足したテストにも同じ書き方が無いかを確かめ、関係するテストと `npm run typecheck` を通して complete で終える。

`共通規約 sha256:b36f504ac76cfe48bed51bc66f04581399ca76f84c93600086057987c3420bbb` `docs/ja/projects/prj-0001/execution/conventions/b36f504ac76cfe48bed51bc66f04581399ca76f84c93600086057987c3420bbb.txt`
