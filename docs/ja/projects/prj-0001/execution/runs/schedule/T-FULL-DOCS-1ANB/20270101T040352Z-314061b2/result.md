---
specdojo:
  id: prj-0001:xer-t-full-docs-1anb-20270101t040352z-314061b2
  type: exec-result
  task_id: T-FULL-DOCS-1ANB
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-1ANB/20270101T040352Z-314061b2/plan.md
  started_at: "2027-01-01T04:04:05.279Z"
  completed_at: "2027-01-01T04:12:09.351Z"
  agent: opus-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/080-test-specs/cbt-consistency.md
---

# Edit Result

## 1. 実施内容

- `cli:docs/ja/product/080-test-specs/cbt-consistency.md` だけを変更し、grade の指摘のうち F002〜F008 を直した。
- F009 は、開発の作業を示す `_TODO_` を「作業:」に改めた。人の判断を待つ `_UNDECIDED_` と `_ASSUMPTION_` は残した。
- F001 はカタログの `depends_on` の変更が要るため直さず、判断が要る指摘として申し送った。
- 本文は概算で 5,315 字から 4,535 字に減った。
- 整形と markdownlint の確認は通り、runner が実行した検査にも失敗はない。本文に定めた schema の 2 回の検査の手順は、今回は実際には流していない。

## 2. 変更ファイル

- `cli:docs/ja/product/080-test-specs/cbt-consistency.md`: 設定の基本キーの突き合わせを文書間の照合に替えた。詳細化には、`ci` に入るまでの手での数え方を定めた。schema の後方互換は、公開した版の作業ツリーで schema だけを差し替えて 2 回検査する手順にした。人の確認の記録で繰り返していた不適合と保留の扱いは表の前にまとめ、ほかの重複や再掲も削った。開発の作業を示す `_TODO_` は「作業:」に改めた。

## 3. 申し送り

- 判断が要る指摘 F001: `based_on` に突き合わせる正本（BAC・SAC・機密性・安全性要件・I/F 仕様 3 件など）がない。対象の `depends_on` は `cbt-policy` と `cbt-contracts` だけで、共通規約が推移閉包の外の ID の転記を禁じるため足していない。次のアクション: `dct-test-specs.yaml` の `cbt-consistency` の `depends_on` に循環しない範囲で正本を足すかを決め、足した後に `based_on` を直す。型の文書（`specdojo:command-reference` など）は、ドキュメントメタ情報標準では `depends_on` を変えずに書けるが、共通規約の文と食い違うため、どちらに従うかも決める。
- F009 の残り: `_UNDECIDED_`（相手の約束の比較元、SAC の妥当性・両立性・互換を破る変更の判断担当、保留中の契約と関門の開始の版）と、判断担当の決め方の `_ASSUMPTION_` は、`PO`・`QE` などの判断まで外せないため残した。
- 未作成だった BAC・SAC と非機能要件の 7 分冊（`nfr-reliability` など）が作成済みになったが、`cbt-contracts` の検査の母集団にはまだない。`cbt-policy`・`cbt-contracts`・`nfr-index` には未作成とする記述も残る。次のアクション: `BA`・`QE` が母集団と契約の行を足し、各文書の記述を直した後に、本書の詳細化と妥当性の行の範囲を広げる。
- 開発の作業: 設定リファレンスのキーの表と `specdojo-config.schema.yaml` を比べるテスト、および schema の互換を破る差分を見分ける検査を足す。足すまでは本書の手での確かめ方を使う。本書の schema の 2 回の検査の手順は、今回は実際に流していない。
- `npm run validate:schema` に含まれる `validate:schema:rulebook-enums` は、ready の YAML・JSON の rulebook に enum の値が書かれているかも調べる。公開した版の文書に変更後の schema を当てると、互換とされる enum の値の追加でも失敗し得る。確かめ方の正本は `specdojo:schema-versioning-standard` のため、この検査を除くかは同標準で決める。
- 進め方と型の適用: 章構成は既存の本文と rulebook に従った。根拠は plan の資料と、フェーズ説明の「実装・schema・ほかの正本に照らす」に従って読んだ grade の記録・`cbt-test-code`・CLI と設定のリファレンス・schema 版管理標準・テスト・`ci.yml` とした。sample は粒度の確認だけに使い、値は転記していない。
- 統合・削除した記述: 「人の確認の記録」の 4 行に繰り返していた不適合と保留の扱いは表の前に統合した。SAC の行の「担当未決・保留は通さない」、同じ正本への 2 回目以降のリンク、動かした結果の記録先の再掲、schema の後方互換の行の「比較できない版や未実行は未確認とする」（未実行の扱いはテスト方針を正とする）は削った。
- 型の気づき: 文書 ID `specdojo:cbt-consistency-rulebook`、箇所「5.2. 人の確認の記録」の列「不適合と保留の扱い」。行ごとに不適合と保留の行き先を書かせるため、同じ文が全行で繰り返され、冗長の指摘（F004）になった。直し方の案: 共通の扱いは表の前に 1 回だけ書き、列には直す正本などの違いだけを書いてよいと明記し、sample もそろえる。
- 型の気づき: 文書 ID `specdojo:cbt-consistency-rulebook`、箇所「1. 全体方針」の手段の選び方。機械で比べられるが検査がまだない突き合わせと、`ci` に入るまでのトレースの暫定の扱いが書かれておらず、手段を決めにくかった。直し方の案: 検査がない間は文書間の照合か手での集計を使い、自動化の作業を「メモ / 将来課題」に置く、と足す。
- 適用外の検証: `npm run validate:catalog`（変更は cli リポジトリの docs/ja/product/ 配下だけで、docs/ja/projects/ 配下の成果物を変更していないため）
- 適用外の検証: `npm run validate:history-links`（個票・plan・result などの履歴蓄積ファイルを変更していないため）

## 4. 進め方と型の適用

章構成は既存の本文と rulebook (`cli:docs/ja/specdojo/rulebooks/cbt-consistency-rulebook.md`) に従った。根拠には plan の資料を使い、フェーズ説明の「実装・schema・ほかの正本に照らす」に従って、grade の記録、`cbt-test-code`、CLI と設定のリファレンス、schema 版管理標準、テスト、`ci.yml` も読んだ。sample は粒度の確認だけに使い、値は転記していない。 指摘への対応: F002〜F008 は直した。F001 は、突き合わせる正本が対象の `depends_on` になく、共通規約が推移閉包の外の ID の転記を禁じるため、`based_on` に足していない。次のアクションは、`dct-test-specs.yaml` の `cbt-consistency` の `depends_on` に循環しない範囲で正本を足すかを決め、足した後に `based_on` を直すことである。F009 は、開発の作業の印を「作業:」に改め、`PO`・`QE` などの判断まで外せない `_UNDECIDED_` と `_ASSUMPTION_` を残した。 統合と削除: 「人の確認の記録」の 4 行に繰り返していた不適合と保留の扱いは、表の前に統合した。SAC の行の「担当未決・保留は通さない」、同じ正本への 2 回目以降のリンク、動かした結果の記録先の再掲は削った。schema の後方互換の行の「比較できない版や未実行は未確認とする」は、未実行の扱いはテスト方針を正とするため削った。
