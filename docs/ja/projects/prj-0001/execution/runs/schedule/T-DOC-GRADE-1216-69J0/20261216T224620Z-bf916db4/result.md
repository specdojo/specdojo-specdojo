---
specdojo:
  id: prj-0001:xer-t-doc-grade-1216-69j0-20261216t224620z-bf916db4
  type: exec-result
  task_id: T-DOC-GRADE-1216-69J0
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-69J0/20261216T224620Z-bf916db4/plan.md
  started_at: "2026-12-16T22:46:31.658Z"
  completed_at: "2026-12-16T22:50:15.262Z"
  agent: carbon-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/standards/sample-authoring-standard.md
---

# Edit Result

## 1. 実施内容

- `cli:docs/ja/specdojo/standards/sample-authoring-standard.md` の採点指摘 17 件のうち 15 件を修正した。major の指摘は F017 を除いてすべて直した。
- F001 は、適用範囲の例外を変える判断が要るため直さず、申し送りとした。
- F017 は誤った指摘として修正しなかった。理由は申し送りのとおり。
- ID、status、見出しの名前は変えていない。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/standards/sample-authoring-standard.md`: 章立ての根拠を `本文要件` と template への参照に改め、命名の参照先を ID・ファイル命名標準に変更した。人物名、曖昧語、実装詳細などの重複を 1 か所にまとめ、`禁止事項` を理由付きの表にした。`運用ルール` には、対応 rulebook の `sample` 宣言の更新と、形式ごとの検証を加えた。`記述ガイド` の一次根拠と最小例の項目は、`適用範囲` と `サンプル群の目的` に同じ内容があるため削除した。

## 3. 申し送り

- 判断が要る指摘 F001: Sample 記述標準は、適用範囲に `docs/ja/specdojo/samples/&lt;authority&gt;/` 配下を含めたうえで、`記述ガイド` で業務文脈を `共通サンプル文脈`（駄菓子屋）に統一すると定める。一方 kata-guide の `Slidev の kata を検証する` は、利用者の authority `edu-scratch` の授業スライド sample を例示している。選択肢は、(1) 共通サンプル文脈と人物台帳の適用を SpecDojo 同梱の sample に限り、利用者の authority の sample は独自の題材を許す、(2) すべての sample に適用すると明記し、kata-guide の例を見直す、の 2 つ。例外の範囲を変える判断のため、本タスクでは直していない。(1) を選ぶ場合は `cli:.github/instructions/sample.instructions.md` の `最終チェック` の業務文脈の項目も合わせて直す必要がある。
- F017 は修正しない: 指摘の行（`前提条件` の章）は、sample で未確定事項を `_UNDECIDED_` / `_ASSUMPTION_` と明示するよう求める規則であり、この文書自身の未解決事項ではない。`cli:src/grade/plan.ts` の `vp-qe-config-validity` は、kata 以外の文書の本文に目印の文字列があれば一律に検出するため、再評価でも同じ指摘が出る見込みである。解消するには、記法の説明を除外する判定側の見直しを検討する。
- 作業用ファイル `tmp/edit-sample-std.py`（未実行の編集スクリプト）は、削除コマンドが承認待ちとなり残っている。`tmp/` 配下のため commit の対象外であり、worktree の片付け時に削除してよい。
- rate limit後に carbon-executor から opus-executor へ切り替え、2026-12-16T22:47:56.426Z に再開

## 4. 進め方と型の適用

plan の指定で rulebook、recipe、sample はいずれも `_MISSING_` であり、型に沿った構成確認の対象はない。既存の対象成果物を基礎に、展開された採点指摘に対応する磨き込みを行った。重複していた記述は 1 か所にまとめた。`記述ガイド` から削除した一次根拠と最小例の項目は、`適用範囲` と `サンプル群の目的` に同じ内容があることを根拠とした。適用範囲の例外を変える必要がある F001 は、決まりの意味の変更に当たるため本文を直さず、判断が要る指摘とした。F017 が指す行は、sample の未確定事項を `_UNDECIDED_` または `_ASSUMPTION_` で明示するよう定める規則であり、この文書自身の未解決事項ではないと判断した。
