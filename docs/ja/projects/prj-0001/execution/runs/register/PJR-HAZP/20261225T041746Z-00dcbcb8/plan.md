---
specdojo:
  id: prj-0001:xep-pjr-hazp-20261225t041746z-00dcbcb8
  type: exec-plan
  rulebook: none
  task_id: PJR-HAZP
  name: "ガイドの、案内どおりに操作すると失敗する説明を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-HAZP ガイドの、案内どおりに操作すると失敗する説明を直す

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-HAZP「ガイドの、案内どおりに操作すると失敗する説明を直す」に対応する。

再開のコマンド・agent の定義の例・Quick Start の前提・実行場所の条件の、実装と合わない説明を直す

## 2. 対象項目

- `id`: PJR-HAZP
- `type`: todo
- `priority`: medium
- `owner`: DEV
- `due`: 2027-01-05
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-hazp-guides-failing-steps.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-HAZP/20261225T041746Z-00dcbcb8/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 利用者は不在の間も自律的に進めることを指示している。方針の判断が要らない直しは、オーケストレーターの判断で起票して進める。変更は `cli` の feature ブランチに入れる。
- 直した後の版を、前回の指摘を見せずに採点した結果（run は `regrade-1225-m1`）のうち、案内どおりに操作すると失敗する、または実装の動きと違うもの。文書の分割や言い直しの指摘は含めない。
- `exec-operation-guide.md`
  - F009: 登録簿の項目の再開のコマンドに `--worktree` が無い所がある。実装は worktree の指定が無い `--resume` をエラーにする。
  - F010: 失敗の対応表が `exec resume --task` と `exec release` だけを案内し、登録簿の項目で使うコマンドが無い。
- `exec-config-guide.md`
  - F001: `copilot` の member を `disabled: true` で定義すると書くが、`templates/init-agent-members.yaml` が作る member には `disabled` が無い。
  - F006: 「エージェントの定義」の最初の member の例に `mode`・`model`・`version` が無く、本書の opencode の `command_template` では起動できない。
  - F009: member の `effort` は起動のコマンドの展開に使われないのに、定義すれば効くように読める。
- `quick-start-guide.md`
  - F005: 個票を編集した後に commit せず `register close --commit` を流すと止まるが、commit する手順が無い。
  - F007・F008・F017: 4 章の前提の `exec-defaults.yaml` と agent の名簿は、対話式の `init` では作られない。`init --exec` などの作り方が、使う前の章に無い。
- `specdojo-overview-guide.md`
  - F001・F007: 登録簿の実行で runner が commit・統合するのは worktree で実行したときだけで、`in-place` では作業ツリーに残る。実行場所の条件が書かれていない。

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

`共通規約 sha256:e3bc58d86de8179ab115965f844b628c2076d4fb7bb0085f15137f779386e01b` `docs/ja/projects/prj-0001/execution/conventions/e3bc58d86de8179ab115965f844b628c2076d4fb7bb0085f15137f779386e01b.txt`
