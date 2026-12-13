---
specdojo:
  id: prj-0001:xer-t-kata-contract-testing-xsj8-20261213t144621z-9592d0b2
  type: exec-result
  task_id: T-KATA-CONTRACT-TESTING-XSJ8
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-KATA-CONTRACT-TESTING-XSJ8/20261213T144621Z-9592d0b2/plan.md
  started_at: "2026-12-13T14:47:04.216Z"
  completed_at: "2026-12-13T14:50:45.951Z"
  agent: opus-executor
  execution: agent
  approach: sample-maintenance
  targets:
    - cli:docs/ja/specdojo/samples/cbt-smoke-sample.md
    - cli:docs/ja/specdojo/samples/cbt-smoke-sample.md
---

# Edit Result

## 1. 実施内容

- cli:docs/ja/specdojo/samples/cbt-smoke-sample.md を `cbt-smoke-rulebook` の章構成に従って新規作成しました。
- 題材は販売管理 CLI を用い、道筋は 1 本として構成しています。
- `cbt-policy-sample` の定義や用語は参照に留め、所要時間の上限については `_UNDECIDED_` としています。
- `prettier` および `markdownlint` による整形・検査をパスしています。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/samples/cbt-smoke-sample.md`: `cbt-smoke-rulebook` の構成に基づき、駄菓子屋の販売管理 CLI を題材とした smoke テストの完成例として新規作成しました。

## 3. 申し送り

- `based_on` に `cbt-contracts` の sample を入れていません。plan の指示に従い、同じ track の新しい型の sample を参照しないようにしています。将来的に `cbt-contracts-sample` が作成された際は、`based_on` および道筋の「根拠の契約」への追加を検討してください。
- rulebook の変更案: 「関門の条件と環境とテストのデータ」の小節で「配置先の設定のまま流す」と記述されていますが、`cbt-policy-sample` では「検証用の設定で本部の検証用の店舗に接続する」としています。sample では「配置した設定のまま、店舗の指定だけを検証用の店舗に向ける」と解釈して記述しました。rulebook に、接続先の範囲だけを切り替えてよいことを明記する変更を提案します。
- rulebook の変更案: 「記述ガイド」の道筋の例では相手を『本部の検証環境』としていますが、テスト方針の smoke の相手は『本部の検証用の店舗』です。用語を『検証用の店舗』に統一する変更を提案します。
- 所要時間の上限は利用者が決定する値であるため、sample 内では `_UNDECIDED_` とし、決まるまで道筋を 1 本に留める旨をメモに記載しました。
- `based_on` に cbt-contracts の sample を入れていない。plan が同じ track の新しい型の sample を参照しないよう指示しているため。cbt-contracts-sample ができたら、`based_on` と道筋の「根拠の契約」の列に契約一覧の行を足すかを見直す。
- rulebook の変更案: 「関門の条件と環境とテストのデータ」の小節は「配置先の設定のまま流す」と書く一方、cbt-policy-sample は smoke を『検証用の設定で本部の検証用の店舗に接続する』としている。sample は『配置した設定のまま、店舗の指定だけを検証用の店舗に向ける』と解釈した。rulebook に、接続先の範囲だけを切り替えてよいことを明記する案。
- rulebook の変更案: 「記述ガイド」の道筋の良い例は相手を『本部の検証環境』としているが、テスト方針の smoke の相手は『本部の検証用の店舗』（検証環境は夜間の実物確認用）。用語を『検証用の店舗』にそろえる案。
- 所要時間の上限は利用者が決める値のため、sample では `_UNDECIDED_` とし、決まるまで道筋を 1 本に留める扱いをメモに書いた。
- 適用外の検証: `npm run validate:history-links`（変更は cli の sample だけで、plan・result・個票を変更していない）

## 4. 進め方と型の適用

`cbt-smoke-rulebook` の章構成に従い、既存の `cbt-policy-sample` を参照しながら、最小限の道筋を持つ sample を作成しました。執筆にあたっては `sample-authoring-standard.md` を遵守し、未確定事項には `_UNDECEDID_` を使用しています。
