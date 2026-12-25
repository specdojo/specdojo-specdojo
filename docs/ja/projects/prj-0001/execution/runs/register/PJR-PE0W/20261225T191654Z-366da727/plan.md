---
specdojo:
  id: prj-0001:xep-pjr-pe0w-20261225t191654z-366da727
  type: exec-plan
  rulebook: none
  task_id: PJR-PE0W
  name: "LP と概要ガイドで使う 4 語の訳を用語集に足す"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-PE0W LP と概要ガイドで使う 4 語の訳を用語集に足す

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-PE0W「LP と概要ガイドで使う 4 語の訳を用語集に足す」に対応する。

理解の負債・継続的仕様工学（CSpE）・道場・Spec道（仕様道）は、英語の文書と LP で訳が決まっているが 0.20.0 の用語集に見出しが無い。用語集に足すかを決めて反映する

## 2. 対象項目

- `id`: PJR-PE0W
- `type`: todo
- `priority`: low
- `owner`: DEV
- `due`: _TODO_
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-pe0w-glossary-lp-terms.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-PE0W/20261225T191654Z-366da727/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 案: 理解の負債 = comprehension debt、継続的仕様工学 = Continuous Specification Engineering (CSpE)、道場 = dojo、Spec道（仕様道） = Spec-Dō (the way of specification)。出典は英語の概要ガイドで、LP の英語のページも同じ訳を使っている
- 0.20.0 の用語集（v0.20.0 の `gl-*.yaml`）を検索し、4 語とも見出しが無いことを確かめた。道場は gl-planning.yaml の備考に出るだけである
- 合言葉「記して、形にして、磨き続ける。」の訳は Record, give it form, and keep sharpening it. である。用語ではなく文なので、用語集に入れるかは prj-0001 で決める。LP だけの売り文句と画面の部品の語は対象に含めない
- 仕分け（2026-12-26、specdojo-orchestrator）: 優先度の案は low（今は low）。理由: 訳の案と出典がそろっているため、feature ブランチに用意し、用語集に足すかは indie が朝に確かめてから develop へ取り込む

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
