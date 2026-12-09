---
specdojo:
  id: prj-0002:xep-pjr-rf1s-20261209t143128z-7a576a38
  type: exec-plan
  rulebook: none
  task_id: PJR-RF1S
  name: "LP の CSpE に日本語の表記「継続的仕様工学」を加える"
  mode: edit
  status: ready
  project_id: prj-0002
  origin: register
  owner: BA
---

# Edit Plan: PJR-RF1S LP の CSpE に日本語の表記「継続的仕様工学」を加える

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-RF1S「LP の CSpE に日本語の表記「継続的仕様工学」を加える」に対応する。

specdojo-lp の Hero・「これから」・ページの description の CSpE を「継続的仕様工学（Continuous Specification Engineering; CSpE）」の形にし、見出しの訳を「継続的仕様工学」にそろえる。PJR-B3W9 の親の検証の確かめにも使う

## 2. 対象項目

- `id`: PJR-RF1S
- `type`: todo
- `priority`: medium
- `owner`: BA
- `due`: 2026-12-17
- `個票`: `docs/ja/projects/prj-0002/controls/project-register/pjr-rf1s-cspe-japanese-name.md`
- `result`: `docs/ja/projects/prj-0002/execution/runs/register/PJR-RF1S/20261209T143128Z-7a576a38/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 利用者の判断（2026-12-09）: CSpE に日本語の表記「継続的仕様工学」を加える。書き方は日本語を前に出し、「継続的仕様工学（Continuous Specification Engineering; CSpE）」の形にする
- 利用者の判断（2026-12-09）: 「これから」の見出しの訳「継続的仕様エンジニアリング」を「継続的仕様工学」に改め、LP の中の訳をそろえる
- 2026-12-09 時点の表記: Hero（src/components/sections/Hero.astro）・「これから」の本文（src/components/sections/Roadmap.astro）・ページの description（src/pages/index.astro）は「Continuous Specification Engineering（CSpE）」、「これから」の見出しは「CSpE（継続的仕様エンジニアリング）」
- この todo の run を、PJR-B3W9 の確かめ（specdojo-lp の検証が親の検証として流れること）に使う（利用者の判断、2026-12-09）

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

## 再開の指示（2026-12-09T15:21:55.450Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 前回の run は、specdojo-lp の親の検証 format-check（prettier）で落ちた。文字の中身は正しく、2 ファイルの行の折り返しの位置だけが prettier の形と違う。中身を変えずに、折り返しだけを次の形に直す。
- `src/components/sections/Hero.astro` の CSpE の段落は、1 行目を「SpecDojo は、継続的仕様工学（Continuous Specification Engineering;」で終え、2 行目を「CSpE）の道場です。」で始める（字下げは前後の行と同じ 8 文字）。
- `src/components/sections/Roadmap.astro` の CSpE の本文は、「Specification」だけの行を「Specification Engineering;」に改め、次の行を「CSpE）は、」で始める（字下げは前後の行と同じ 6 文字）。ほかの行と CHANGELOG は変えない。

## 再開の指示（2026-12-09T15:24:59.799Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 成果物（specdojo-lp の `CHANGELOG.md`・`src/components/sections/Hero.astro`・`src/components/sections/Roadmap.astro`・`src/pages/index.astro`）は完了条件どおりに直っており、prettier の形にも合っている。これらを変えない。
- 前回の再開は、evidence の `target_coverage` で specdojo-lp のファイルの `path` をリポジトリ名なし（例: `CHANGELOG.md`）で書いたため、runner が差分と照らせず止まった。specdojo-lp のファイルの `path` は、plan の指示どおり `specdojo-lp:CHANGELOG.md` のようにリポジトリ名を付けて書く。

`共通規約 sha256:a7b288b5a75f2bb8702f8246b5cd313922da027e8bcfa58046ff5a2881543fa6` `docs/ja/projects/prj-0002/execution/conventions/a7b288b5a75f2bb8702f8246b5cd313922da027e8bcfa58046ff5a2881543fa6.txt`
