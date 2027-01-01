---
specdojo:
  id: prj-0001:xer-t-full-docs-efeb-20270101t050431z-55e0851c
  type: exec-result
  task_id: T-FULL-DOCS-EFEB
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-EFEB/20270101T050431Z-55e0851c/plan.md
  started_at: "2027-01-01T05:04:45.784Z"
  completed_at: "2027-01-01T07:46:25.793Z"
  agent: sonnet-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/050-business-acceptance-criteria/bac-multi-project.md
---

# Edit Result

## 1. 実施内容

- 業務受入条件（並行処理）の採点指摘のうち、F001、F002、F004〜F013 を解消した。
- 再開した回では、既存の編集を宣言済みの BPS 4 件と照合して食い違いがないことを確かめ、BAC-05 に再開後の終了状態（完了、登録項目は審査待ち）と根拠（`bps-parallel-main-promotion` の `S-01`）を補った。
- F003（project develop の作成と main 昇格の受入条件）は受入範囲の判断が必要なため、`_UNDECIDED_` を残した。
- F014（受入条件を満たせる設計かの確認）は設計との対応確認が必要なため、`_TODO_` を残した。

## 2. 変更ファイル

- `cli:docs/ja/product/050-business-acceptance-criteria/bac-multi-project.md`: F001、F002、F004〜F013 の指摘を解消した。受入シナリオは BAC-01〜BAC-05 の構成とし、BAC-05 には再開後の終了状態（完了、登録項目は審査待ち）と根拠を補った。未決の論点には、判断の時点（受入テスト設計の前など）と、PM への登録簿の登録候補とする扱いを記載した。両端（作成と昇格）の受入条件と、設計との対応確認は未決のまま残した。

## 3. 申し送り

- 判断が要る指摘 F003: project develop の作成と main 昇格の受入条件を定める根拠がない。`bps-parallel-main-promotion` は昇格を対象外としている。PO が受入テスト設計の前に範囲と根拠となる業務仕様を決めて BA がシナリオを追加するか、成果物カタログとの合意を経て受入範囲を限定する。
- 判断が要る指摘 F014: BAC-01〜BAC-05 を満たす設計かは未確認のため `_TODO_` を残した。ARC が受入テスト設計の前に対応する設計を示し、不足があれば記録する。
- 業務側の確認者と合意者は `_UNDECIDED_` のまま。PO と BA が受入前に決める。
- 文書の未決の論点 3 件は、PM への登録簿の登録候補。
- 型の気づき: なし
- 適用外の検証: `specdojo catalog validate`（executor の成果物の変更は cli リポジトリの docs/ja/product/ だけで、`docs/ja/projects/` には及ばない）

## 4. 進め方と型の適用

`bac-rulebook` と `bac-recipe` を基準に、既存の対象成果物を磨き込んだ。rulebook・recipe・sample を参照し、template は読んでいない。根拠は plan で宣言された BPS と照合した。 F003 は根拠となる業務仕様がないため受入条件を補わず、両端の保留を明記して `_UNDECIDED_` を残した。次のアクションは、PO が受入テスト設計の前に範囲と根拠を決めて BA がシナリオを追加するか、成果物カタログとの合意を経て受入範囲を限定することである。 F014 は BAC と設計の正本の対応が未確認のため `_TODO_` を残した。次のアクションは、ARC が受入テスト設計の前に対応する設計を示し、不足があれば記録することである。
