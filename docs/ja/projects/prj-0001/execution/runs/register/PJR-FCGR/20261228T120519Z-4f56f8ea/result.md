---
specdojo:
  id: prj-0001:xer-pjr-fcgr-20261228t120519z-4f56f8ea
  type: exec-result
  task_id: PJR-FCGR
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-FCGR/20261228T120519Z-4f56f8ea/plan.md
  started_at: "2026-12-28T12:05:32.421Z"
  completed_at: "2026-12-28T12:21:34.751Z"
  agent: opus-executor
  block_reason: "parent validation failed: cli:validate-schema"
---

# Edit Result

## 1. 実施内容

- 運用の型の指摘 F1〜F7 と決定 D1〜D3 を、型の日本語版 20 件と英語版 20 件に反映し、個票の作業内容・対応結果・関連ドキュメントを記入した。
- 内部の応答や復旧の目安は「応答目標」と呼び、「SLA」は外部と合意した目標だけに使う形にした。
- カットオーバー計画は、全体（`cop-index`）に対象をまたぐ出来事・判定点・共通の決まりを、分冊（`cop`）に対象固有の作業だけを書く分担にした。時刻の基準は全体の計画で決め、sample 2 件を切替日の 9:00 にそろえた。
- 手順表の標準列と禁止事項が当たる範囲、`based_on` の例、運用手順の template の ID の形を直した。
- executor は、英語版の翻訳元ハッシュが全 471 件で最新であることを確かめたと報告している。
- runner の検証では、cli の `npm run validate:schema` が exit 1 で失敗した。`lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`test:docs` は通過した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/deliverables-reference.md`: 運用の型の直しに伴って更新した英語版の参照文書。このファイル固有の変更箇所は evidence に記載がない。
- `cli:docs/en/specdojo/rulebooks/cop-index-rulebook.md`: 日本語版と同じ内容で、全体の計画に書く内容の分担を英語版に反映した。
- `cli:docs/en/specdojo/rulebooks/cop-rulebook.md`: 日本語版と同じ内容で、分冊に書く内容の分担を英語版に反映した。
- `cli:docs/en/specdojo/rulebooks/dmd-rulebook.md`: 日本語版と同じ `based_on` の例の直しを英語版に反映した。
- `cli:docs/en/specdojo/rulebooks/mip-index-rulebook.md`: 日本語版と同じく、ハイパーケア方針の内部の目安の語を英語版で直した。
- `cli:docs/en/specdojo/rulebooks/opd-index-rulebook.md`: 日本語版と同じ指摘の直しを英語版に反映した。
- `cli:docs/en/specdojo/rulebooks/opd-rulebook.md`: 日本語版と同じ指摘の直しを英語版に反映した。
- `cli:docs/en/specdojo/rulebooks/opr-index-rulebook.md`: 日本語版と同じ指摘の直しを英語版に反映した。
- `cli:docs/en/specdojo/rulebooks/opr-rulebook.md`: 日本語版と同じ指摘の直しを英語版に反映した。
- `cli:docs/en/specdojo/rulebooks/otp-index-rulebook.md`: 日本語版と同じ、内部の目安の語の直しを英語版に反映した。
- `cli:docs/en/specdojo/rulebooks/otp-rulebook.md`: 日本語版と同じ、内部の目安の語の直しを英語版に反映した。
- `cli:docs/en/specdojo/samples/cop-index-sample.md`: 日本語版の sample と同じ内容の直しを英語版に反映した。
- `cli:docs/en/specdojo/samples/cop-sample.md`: 日本語版の sample と同じ内容の直しを英語版に反映した。
- `cli:docs/en/specdojo/samples/dmd-sample.md`: 日本語版の sample と同じ直しを英語版に反映した。
- `cli:docs/en/specdojo/samples/kinuya-accounting-mip-index-sample.md`: 日本語版の sample と同じ語の直しを英語版に反映した。
- `cli:docs/en/specdojo/samples/mip-index-sample.md`: 日本語版の sample と同じ語の直しを英語版に反映した。
- `cli:docs/en/specdojo/samples/otp-index-sample.md`: 日本語版の sample と同じ語の直しを英語版に反映した。
- `cli:docs/en/specdojo/samples/otp-sample.md`: 日本語版の sample と同じ語の直しを英語版に反映した。
- `cli:docs/en/specdojo/templates/mip-index-template.md`: 日本語版の template と同じ語の直しを英語版に反映した。
- `cli:docs/en/specdojo/templates/opr-template.md`: 日本語版と同じ ID の形の直しを英語版の template に反映した。
- `cli:docs/ja/specdojo/references/deliverables-reference.md`: 運用の型の直しに伴って更新した日本語版の参照文書。このファイル固有の変更箇所は evidence に記載がない。
- `cli:docs/ja/specdojo/rulebooks/cop-index-rulebook.md`: 切替手順の分担を反映した。全体の計画には、対象をまたぐ出来事・判定点・共通の決まりと時刻の基準を書く。
- `cli:docs/ja/specdojo/rulebooks/cop-rulebook.md`: 切替手順の分担を反映し、分冊には対象固有の作業だけを書く形にした。
- `cli:docs/ja/specdojo/rulebooks/dmd-rulebook.md`: `based_on` の例にある `issue-*` を、`opd`・`opr` と同じ直し方で直した。
- `cli:docs/ja/specdojo/rulebooks/mip-index-rulebook.md`: ハイパーケア方針の、内部の目安を指す「SLA」を「応答目標」に改めた。
- `cli:docs/ja/specdojo/rulebooks/opd-index-rulebook.md`: 運用の型の指摘の直しを反映した。外部との約束を指す SLA は変更の対象外。
- `cli:docs/ja/specdojo/rulebooks/opd-rulebook.md`: `based_on` の例にある `issue-*` の直しを含む、運用の型の指摘の直しを反映した。
- `cli:docs/ja/specdojo/rulebooks/opr-index-rulebook.md`: 運用の型の指摘の直しを反映した。
- `cli:docs/ja/specdojo/rulebooks/opr-rulebook.md`: `based_on` の例にある `issue-*` の直しを含む、運用の型の指摘の直しを反映した。
- `cli:docs/ja/specdojo/rulebooks/otp-index-rulebook.md`: 内部の応答や復旧の目安を指す「SLA」を「応答目標」に改めた。
- `cli:docs/ja/specdojo/rulebooks/otp-rulebook.md`: 内部の応答や復旧の目安を指す「SLA」を「応答目標」に改めた。
- `cli:docs/ja/specdojo/samples/cop-index-sample.md`: 切替手順の分担と、時刻の基準の直し（切替日の 9:00）に合わせて sample を直した。
- `cli:docs/ja/specdojo/samples/cop-sample.md`: 切替手順の分担と、時刻の基準の直し（切替日の 9:00）に合わせて sample を直した。
- `cli:docs/ja/specdojo/samples/dmd-sample.md`: 運用の型の指摘の直しに合わせて sample を更新した。
- `cli:docs/ja/specdojo/samples/kinuya-accounting-mip-index-sample.md`: ハイパーケア方針の、内部の目安を指す「SLA」を「応答目標」に改めた。
- `cli:docs/ja/specdojo/samples/mip-index-sample.md`: ハイパーケア方針の、内部の目安を指す「SLA」を「応答目標」に改めた。
- `cli:docs/ja/specdojo/samples/otp-index-sample.md`: 内部の応答や復旧の目安を指す「SLA」を「応答目標」に改めた。
- `cli:docs/ja/specdojo/samples/otp-sample.md`: 内部の応答や復旧の目安を指す「SLA」を「応答目標」に改めた。
- `cli:docs/ja/specdojo/templates/mip-index-template.md`: ハイパーケア方針の、内部の目安を指す「SLA」を「応答目標」に改めた。
- `cli:docs/ja/specdojo/templates/opr-template.md`: 運用手順の template の ID の形を直した。

## 3. 申し送り

- cli の `npm run validate:schema` の失敗を確認する必要がある。抜粋には `docs/ja/specdojo/rulebooks/dct-rulebook.md` の enum coverage invalid（`ready` と `deprecated` の不足）が出ており、このファイルは今回の変更一覧にない。失敗の全体と原因は、この抜粋だけでは判断できない。詳細は `parent-validation-attempt-1-cli_validate-schema.log` を参照する。
- CHANGELOG に書く事項は個票の対応結果に書いた。作成済みの文書で直すのは、otp-index・otp の見出し「初期増員体制（期間・当番・SLA）」→「（期間・当番・応答目標）」、列「SLA目安」→「応答目標」、mip-index の行「窓口/SLA目安」→「窓口/応答目標」
- F7 は案の「ハイパーケアの期間だけ」ではなく「並行記録の開始からクローズまで」とした。並行記録の期間も同じ分類で扱う sample のため
- 残した SLA の箇所と理由は個票の対応結果の表に書いた。外部との約束を指すものと、その区別の説明、確定済みの imp-operations-rulebook の対象名
- 作業用の tmp/fcgr/（スクリプト 3 件、git status には出ない）は、削除コマンドに承認が必要で消せずに残っている

## 4. 進め方

個票の入力と決定 D1〜D3 を前提に、運用の型の指摘 F1〜F7 の直しを、日本語版と英語版の型へ同じ内容で反映した。「SLA」の置き換えは内部の応答や復旧の目安を指す箇所に限り、外部との約束を指す SLA は残した。
