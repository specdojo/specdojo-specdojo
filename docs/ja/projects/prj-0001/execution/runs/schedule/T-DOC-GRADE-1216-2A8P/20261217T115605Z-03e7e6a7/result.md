---
specdojo:
  id: prj-0001:xrr-t-doc-grade-1216-2a8p-20261217t115605z-03e7e6a7
  type: exec-result
  task_id: T-DOC-GRADE-1216-2A8P
  mode: review
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-2A8P/20261217T115605Z-03e7e6a7/plan.md
  started_at: "2026-12-17T11:56:23.971Z"
  completed_at: "2026-12-17T12:07:51.937Z"
  agent: opus-review-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/references/deliverables-reference.md
---

# Review Result

## 1. 評価結果の確認

executor の鮮度確認では、評価結果は最新でした。`npx specdojo grade list --target deliverable --path cli:docs/ja/specdojo/references/deliverables-reference.md` を `--changed-only` と `--dependency-changed` で実行し、最初と verdict の直前の 2 回とも出力はありませんでした。`--incomplete` も出力がなく、評価パイプラインは完了しています。`sha256sum` の値はサイドカーの `content_hash` と一致しました。grade の結果は `verdict` が `needs-work`、`score` が 88、finding は blocker 0 / major 2 / minor 6 / note 0 です。`done_criteria` は 4 件中 2 件が充足です。

## 2. 判断根拠

- DC-002 と DC-004 が未充足のため、完了条件を満たしません。
- DC-002（F004、F003 の一部）: `opr-rulebook` は 7 件、`opd-rulebook` は 3 件の `sample` を配列で宣言し、sample は実在します。しかし `cli:src/docs/deliverables-reference-kata.ts` の `declared()` が文字列しか受け付けないため、`型` の列では未整備（`—`）と表示されます。文書の修正だけでは直せません。
- DC-004（F002、F003 の一部）: テストの導入文が `cbt-policy-rulebook` の記述を再掲しています。
- 前段 T-DOC-GRADE-1216-1ZKG が直した 13 件（旧 F001〜F009、F011〜F014）は、正本・実装と合っていました。決まりの意味の変更や、判断に要る情報の欠落は見つかりませんでした。
- 残った指摘の分類は次のとおりです。「判断が要る」は F004、F003 の DC-002 部分、F006（旧 F010 と同じで、生成仕様の判断）です。「直し漏れ」は F002、F003 の DC-004 部分、F001、F005、F007、F008 です。「誤検出」はありません。
- 直し漏れに分類した指摘は前段の plan になく、今回の採点で新しく出たものです。前段の作業漏れではありません。F001、F005、F007、F008 は minor で、単独では完了を妨げません。
- runner の検証では `lint:md:changed`、`lint:fm:changed`、`validate:schema` が成功し、他の検査は変更の種類により非適用でした。executor evidence の変更ファイルはありません。
- 確認できなかった範囲: cli リポジトリの git 履歴と git status は承認が必要で読めませんでした。直す前の版は `node_modules/specdojo` 0.18.0 の同じ文書で代用しています。差分には前段の指摘にない変更も含まれ、commit ごとの切り分けは確認していません。
- 確認できなかった範囲: cli での `npm run check:kata-column` は承認が必要で実行できず、project 側の実行は対象文書がないためスキップされました。CLI 修正の項目が登録簿に起票済みかは調べていません。

## 3. 未充足事項・改善指示

- 判断が要る指摘（F004、F003 の DC-002 部分 / major）: 配列の `sample` の表示方法を決めてください。選択肢は、全件をリンクで並べるか、代表の 1 件だけをリンクにして残りを rulebook に委ねるかです。どちらも CLI とテストを直し、`specdojo build --only index` で列を再生成します。手で列を直すと `kata-column --check` が求める生成結果と食い違います。
- 判断が要る指摘（F006 / minor）: 未整備の記号に種類（sa / te / re）を添えるかは生成仕様の変更に当たります。上の CLI 修正と同時に決めてください。
- 直し漏れ（F002、F003 の DC-004 部分）: テストの導入文にある確かめる順序と正本の定義を、`cbt-policy-rulebook` の `全体方針` への参照に置き換えてください。5 種類の型で扱うことと、旧 13 種類が非推奨であることは残します。
- 直し漏れ（F001）: `pm-review-viewpoints.yaml` の行を加えるか、対象外であることを示してください。
- 直し漏れ（F005）: `bdd-&lt;term&gt;`、`gl-&lt;domain&gt;`、`dct-index` の推奨ファイル名に `.yaml` を付けてください。
- 直し漏れ（F007）: 「業務受入条件」「テスト」の節から、トレーサビリティの説明への参照を置いてください。
- 直し漏れ（F008）: `pjr-&lt;NNNN&gt;-&lt;term&gt;` を `pjr-xxxx-&lt;topic&gt;` に直してください。
- 再計画では CLI の生成処理の修正と文書の修正を分けて扱い、両方が終わってから再採点してください。

## 4. approach に応じた確認

fully-guided の磨き込みは差分で確認しました。比較した直す前の版は `node_modules/specdojo` 0.18.0 の同じ文書です。plan の参照ファイルは `_MISSING_` ですが、カタログの宣言は `rulebook: not-needed` であり、型の新設は不要と判断しました。

## 5. decision

- verdict: incomplete
