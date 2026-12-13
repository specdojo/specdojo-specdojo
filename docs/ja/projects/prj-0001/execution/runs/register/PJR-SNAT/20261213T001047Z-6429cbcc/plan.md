---
specdojo:
  id: prj-0001:xep-pjr-snat-20261213t001047z-6429cbcc
  type: exec-plan
  rulebook: none
  task_id: PJR-SNAT
  name: "grade run --worktree が、プロダクトリポジトリの文書のパスを worktree の場所から数えて記録する"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-SNAT grade run --worktree が、プロダクトリポジトリの文書のパスを worktree の場所から数えて記録する

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-SNAT「grade run --worktree が、プロダクトリポジトリの文書のパスを worktree の場所から数えて記録する」に対応する。

worktree で grade すると、結果と完了条件の path が ../../specdojo-cli/ の形に、schema の行が `node\_modules` を指す形になる。完了条件のファイル名のハッシュがパスから作られるため、同じ文書 ID のファイルが 2 つでき、yaml-pages build が Duplicate document ID で止まる

## 2. 対象項目

- `id`: PJR-SNAT
- `type`: issue
- `priority`: high
- `owner`: DEV
- `due`: _TODO_
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-snat-grade-worktree-repo-path.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-SNAT/20261213T001047Z-6429cbcc/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 2026-12-13 の観測: finalize-kata-20261213・finalize-deliv-20261213 などの grade（--worktree）で 37 ファイルが ../../specdojo-cli/ の path と `node_modules` の schema の行で記録された。in-place の以前の記録は ../specdojo-cli/ だった
- bes-index・sf-index・cdsd-execution の完了条件が別ハッシュのファイルとして重なり、PJR-H9JD の worktree の準備が specdojo build（yaml-pages）の Duplicate document ID で止まった
- オーケストレーターが記録を in-place の形へ戻し、古い完了条件 3 件を外して commit した（fix(grade) の commit）。CLI の直しはまだ
- 追記（2026-12-13）: in-place の grade は path を `../specdojo-cli/…`、schema の行を `node_modules/specdojo/…` への正しい深さで書く。worktree の grade は両方を worktree の場所から数え、深さがずれる。完了条件のファイル名は path の sha256 の先頭 10 桁のため、path がずれると別ファイルになる。記録は in-place の形へ直し、ファイル名も付け替えた（fix(grade) の 2 件目の commit）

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

## 再開の指示（2026-12-13T00:30:25.839Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 親の検証の cli の typecheck と test-integration が落ちた。原因は src/grade/run.ts が setGradeRecordRoot（src/grade/record-root.ts で export）を import していないこと（TS2304、grade の run の結合テストが ReferenceError）。import を足し、型検査と grade の結合テスト（tests/src/grade）を通す。ほかの変更は増やさない。

`共通規約 sha256:a7b288b5a75f2bb8702f8246b5cd313922da027e8bcfa58046ff5a2881543fa6` `docs/ja/projects/prj-0001/execution/conventions/a7b288b5a75f2bb8702f8246b5cd313922da027e8bcfa58046ff5a2881543fa6.txt`
