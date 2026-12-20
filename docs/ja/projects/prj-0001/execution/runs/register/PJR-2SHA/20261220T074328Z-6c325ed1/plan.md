---
specdojo:
  id: prj-0001:xep-pjr-2sha-20261220t074328z-6c325ed1
  type: exec-plan
  rulebook: none
  task_id: PJR-2SHA
  name: "利用者のリポジトリで YAML の modeline が schema を辿れない"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-2SHA 利用者のリポジトリで YAML の modeline が schema を辿れない

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-2SHA「利用者のリポジトリで YAML の modeline が schema を辿れない」に対応する。

型から作った YAML の modeline が、分ける前の置き場 docs/specdojo/schemas/v1/ を相対パスで指し、利用者のリポジトリでは VS Code が schema を読めない（prj-0001 で 1,902 件）。利用者側は docs.specdojo.org の URL を指すように直す

## 2. 対象項目

- `id`: PJR-2SHA
- `type`: issue
- `priority`: medium
- `owner`: DEV
- `due`: 2026-12-24
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-2sha-yaml-modeline-schema-url.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-2SHA/20261220T074328Z-6c325ed1/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- indie が VS Code で pm-members.yaml を開くと schema を読み込めない警告が出た（2026-12-20）。
- 運用の決定（indie、2026-12-20）: 参照先を場所で分ける。cli のリポジトリは相対パス、利用者のリポジトリは docs.specdojo.org の URL。開発中に足したキーの画面の警告はリリースまで受け入れる。next の文書サイトには公開しない。リリースと文書サイトの公開を同時にする。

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

## 再開の指示（2026-12-20T07:57:55.708Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 72 件の不適合は既存データではなく schema の遅れが原因と分かった。個票の対応方針の「2 回目」のとおり、`dct.schema.yaml` の `base_path` が `<repo>:<path>` を許すようにし、`grade-result.schema.yaml` の `source_hashes` が `authoring-standard` を許すようにする。CLI が書くキーと schema が一致することをテストで確かめ、写しの全件 schema 検査を不適合 0 件にして complete で終える。データの YAML は直さない。

## 再開の指示（2026-12-20T08:12:33.674Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 親の検証で落ちたのは `tests/src/grade/grade.test.ts` の「writes one overwritten detail file per deliverable next to the grade」の 1 件だけ（unit・docs とも、ほかは通っている）。このテストは cli のリポジトリの中（`logs/grade-apply-criteria-test/`）に書くため、`schemaModelineRef` は方針どおり相対パス（`../../../docs/specdojo/schemas/v1/grade-done-criteria.schema.yaml`）を返す。実装ではなくテストの期待を直す。cli の中では相対、schema の無い利用者のリポジトリでは URL になることを、それぞれ確かめる形にする。直したら関係するテストを流して complete で終える。

`共通規約 sha256:b36f504ac76cfe48bed51bc66f04581399ca76f84c93600086057987c3420bbb` `docs/ja/projects/prj-0001/execution/conventions/b36f504ac76cfe48bed51bc66f04581399ca76f84c93600086057987c3420bbb.txt`
