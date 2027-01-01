---
specdojo:
  id: prj-0001:pjr-n3wg-kata-cbt-non-code-checks
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  owner: PM
  registered_at: "2027-01-01T10:15:01Z"
  derived_from:
    - PJR-1HKX
---

# PJR-N3WG テストの型が、コードのテスト以外と途中からの適用を書けない

## 1. 概要

契約に基づくテストの型は、テストコードがあることを前提にしている。CI の workflow・公開の手順・人の手で確かめる道筋、公開の前後で分かれる確認、多数のテストがある製品へ後から当てる手順を書けるようにする

## 2. 入力

- 2026-12-31〜2027-01-01 の full の文書作り（PJR-1HKX）で、実行者と採点が書き残した気づきをまとめたもの。案は実行者の提案で、決まりではない
- `specdojo:cbt-consistency-rulebook`、箇所「1. 全体方針」の手段の選び方。機械で比べられるが検査がまだない突き合わせと、`ci` に入るまでのトレースの暫定の扱いが書かれておらず、手段を決めにくかった。直し方の案: 検査がない間は文書間の照合か手での集計を使い、自動化の作業を「メモ / 将来課題」に置く、と足す。（実行 `T-FULL-DOCS-1ANB`）
- `specdojo:cbt-consistency-rulebook`、箇所「5.2. 人の確認の記録」の列「不適合と保留の扱い」。行ごとに不適合と保留の行き先を書かせるため、同じ文が全行で繰り返され、冗長の指摘（F004）になった。直し方の案: 共通の扱いは表の前に 1 回だけ書き、列には直す正本などの違いだけを書いてよいと明記し、sample もそろえる。（実行 `T-FULL-DOCS-1ANB`）
- `specdojo:cbt-consistency-rulebook` の「確かめ方の一覧の列」の「手段」の許可値に、コマンドの形のスナップショットの比較や記録の移行のテストのような、既存の自動テストで確かめる後方互換に合う値がない。今回は `schema の差分検査`・`schema 検証` を当てた。直し方の案: 手段に `互換のテスト` を足すか、既存の値に含めてよい範囲を書く。（実行 `T-FULL-DOCS-8CC3`）
- `specdojo:cbt-consistency-rulebook` は、契約一覧の正本がその I/F 仕様の項目自身であるとき、契約一覧との照合が要約と出どころの照合になることに触れていない。直し方の案: 「突き合わせる契約」の列に、2 つの正本は互いに独立した文書とし、契約一覧の行を片側に使わない（詳細化を除く）と書き足す。（実行 `T-FULL-DOCS-8CC3`）
- `specdojo:cbt-contracts-rulebook` の「検査の母集団の表」。母集団の項目には必ず行を置くとし、外すには担保先が要るため、正本はできたが段と関門が未定の要求を書く区分がない。直し方の案: 扱いに `保留` を足し、メモ / 将来課題に同じ論点を置く条件で認める。（実行 `T-FULL-DOCS-7XZS`）
- `specdojo:cbt-contracts-rulebook`「契約一覧の列」。1 行にテストの置き場を 1 つしか書けず、自動テストの証拠と人の判定の両方を持つサービスの品質の行を表せない。人の記録を登録簿の個票に残す project の書き方もない。案: 証拠の参照の書き方と、個票を置き場にするときの書き方を足す。（実行 `T-FULL-DOCS-HDDN`）
- 文書 `specdojo:cbt-contracts-rulebook` と recipe、箇所は検査の母集団の表。困ったこと: SAC が NFR の要件ごとの判定条件を 1 対 1 で持つときの扱いがない。直し方の案: 一方を母集団、他方を外す書き方と理由の例を足す。（実行 `T-FULL-DOCS-X23X`）
- 文書 `specdojo:cbt-contracts-rulebook` と recipe、箇所はテストの置き場の決まり。困ったこと: 既存のリポジトリで 1 つの要件のテストが複数のファイルに散るときの分け方がない。直し方の案: 機構の単位で自分の契約の行に分け、要件の行は証拠をまとめて判定する行にする例を足す。（実行 `T-FULL-DOCS-X23X`）
- specdojo:cbt-policy-rulebook の「段と関門」。既に版を公開している製品で、受入条件の一部だけが作成済みのときの扱いが無い。シナリオの段の「対象のシナリオ」をどう数えるか、関門をいつから適用するかを本文の未決事項で補った。直し方の案: 正本が未作成の領域は合格に数えず件数を分けて示すことと、適用を始める版を決めることを、rulebook に 1 項目足す。（実行 `T-FULL-DOCS-cbt-policy-020`）
- specdojo:cbt-policy-rulebook の「段と関門」の例外の扱い。非機能要件の「例外運用」と、登録簿の `decision` に残す例外の関係が書かれておらず、二重の承認に見える。直し方の案: 非機能要件で承認済みの例外は `decision` から参照するだけでよいかを明記する。（実行 `T-FULL-DOCS-cbt-policy-020`）
- `specdojo:cbt-policy-rulebook` の「段と関門」。導通テストの既定は「失敗したら公開しない」だけで、公開後にしか確かめられない導通（公開した package の導入など）の扱いがない。公開前の関門と公開後の確認（公開完了の判定と失敗時の対応）を分けて書けるようにする案。（実行 `T-FULL-DOCS-cbt-policy-070`）
- `specdojo:cbt-smoke-rulebook` の「道筋の列」と「ファイル命名・ID規則」は、テストの置き場に最上位の `describe` の名前を必須とし、テスト名で道筋を識別する。CI の workflow・公開の script・人が流す道筋には `describe` が無い。案: workflow のジョブ名・script の段・人が行うテストの記録の置き場も認める。本書はジョブ名と段の名前で代えた。（実行 `T-FULL-DOCS-cbt-smoke-020`）
- `specdojo:cbt-smoke-rulebook` は、店舗端末のような 1 か所への配置を前提にしており、公開の前後で配置先と版の作り方が変わる package の配布に当てはめにくい。案: 公開前と公開後で道筋・関門・失敗時の扱いを分ける書き方の例を recipe に足す。（実行 `T-FULL-DOCS-cbt-smoke-020`）
- specdojo:cbt-smoke-rulebook の 5.1 はテストファイルと最上位 describe 名を必須とするが、本題材には workflow と手動確認が含まれる。specdojo:cbt-smoke-recipe の 2・4.2 および specdojo:cbt-smoke-sample も自動テストを中心とし、手動手順の置き場・識別方法を定めにくい。workflow のジョブ名や手動手順の正本を代替参照として認める条件を maintenance で検討する案。型自体は変更していない。（実行 `T-FULL-DOCS-cbt-smoke-070`）
- specdojo:cbt-smoke-rulebook の「道筋の列」は、テストの置き場に最上位の `describe` の名前を必須としている。本題材の道筋は workflow のジョブ、公開の道具、人の手順で、`describe` を持たない。直し方の案は、テストコードでない道筋には workflow のジョブ名や道具の段を書けるようにすること。（実行 `T-FULL-DOCS-cbt-smoke-075`）
- `specdojo:cbt-test-code-rulebook` の「人が行うテストの記録」は、契約の行ごとに記録のファイルを 1 つ置くことを求める。既存の登録簿の個票に版ごとの結果を残す運用には当てはまらない。案: 契約ごとに分けて同じ項目をそろえることを条件に、個票など既存の記録の中の節も置き場として認める。（実行 `T-FULL-DOCS-9SEM`）
- `specdojo:cbt-test-code-rulebook` の「状態の指定とレポート」は、止めた理由をテスト名か注記に書くとだけ定め、最上位の `describe` の名前を変えてはならないことに触れていない。契約名との完全一致と衝突しやすい。案: 理由は個々のテスト名か入れ子の `describe` に書き、最上位の名前は変えないと足す。（実行 `T-FULL-DOCS-9SEM`）
- `specdojo:cbt-test-code-rulebook` は、導通テストが道筋の表の名前に合う `describe` を持つ前提で書かれている。道筋が workflow のジョブや人の手順の場合の書き方がない。案: `describe` を持たない道筋は照合の外とし、`cbt-smoke` の関門の条件で決めると足す。（実行 `T-FULL-DOCS-9SEM`）
- `specdojo:cbt-test-code-rulebook` の「人が行うテストの記録」。行ごとに記録のファイルを 1 つ置くとあるが、`cbt-contracts` では AI provider CLI の 5 行と GitHub CLI の 3 行が同じファイルを指し、1 回の実行で複数の契約を確かめる。複数の行が 1 ファイルを共有してよいかが読み取れない。直し方の案: 共有を認め、契約ごとに節を分けると書く。本書はこの案で書いた。（実行 `T-FULL-DOCS-TV6J`）
- `specdojo:cbt-test-code-rulebook` の「状態の指定とレポート」。理由と再開の条件を「テスト名か注記」に書くとあるが、vitest の JUnit XML の `&lt;skipped/&gt;` には理由が載らず、`ctx.skip` の注記は残らない。直し方の案: vitest はテスト名に書くと明記し、OS などの環境で外す `skipIf` の書き方と数え方も足す。（実行 `T-FULL-DOCS-TV6J`）
- `specdojo:cbt-test-code-rulebook` と `specdojo:cbt-test-code-recipe` に、既に多数のテストがあるリポジトリへ後から当てる手順がない。最上位の `describe` の改名と `tests/internal/` への移動が一度に要り、検査をすぐ失敗にできない。直し方の案: `test-docs generate --fail-on none` で件数を示し、契約一覧の行から移して既定の種別に戻す手順を recipe に足す。（実行 `T-FULL-DOCS-TV6J`）

## 3. 完了条件

- `describe` を持たない道筋（workflow・公開の道具・人の手順）の置き場と照合の書き方がある。
- 公開前の関門と公開後の確認を分けた例がある。
- 1 つの記録で複数の契約を確かめる書き方と、段が未定の要求を保留にする書き方がある。
- 既存のテストへ段階的に当てる手順が recipe にある。
- `cbt-policy`・`cbt-contracts`・`cbt-smoke`・`cbt-consistency`・`cbt-test-code` の型どうしが矛盾しない。
- 型を変えたときは、対応する sample・template・recipe と英訳の要否をそろえて確かめている。全体のテストと検査は親の検証で確かめる。

## 4. 作業内容

| No  | 作業                       | 担当 | 状態 | メモ |
| --- | -------------------------- | ---- | ---- | ---- |
| 1   | 直す範囲と直し方を決める   | PM   | open | -    |
| 2   | 型と、要るなら道具を直す   | DEV  | open | -    |
| 3   | 今回の文書に当てて確かめる | QE   | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
