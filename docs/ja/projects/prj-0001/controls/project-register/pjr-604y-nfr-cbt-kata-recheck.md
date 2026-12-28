---
specdojo:
  id: prj-0001:pjr-604y-nfr-cbt-kata-recheck
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-28T00:53:01Z"
  due_on: null
  completed_at: "2026-12-28T01:50:13Z"
  conclusion: 非機能要件 9 種と契約テスト 5 種の直しを Fable が見直し、残っていた食い違い 1 件を直して、14 種とも確定してよいと判定した
  derived_from:
    - PJR-DYN7
  depends_on:
    - PJR-XVJM
  commit_type: fix
  commit_scope: kata
---

# PJR-604Y 非機能要件と契約テストの型 14 種の直しを、Fable で見直す

## 1. 概要

直しが意図どおりで、新しい食い違いが無いことを確かめ、indie が確定できる状態にする。

## 2. 入力

- 由来: PJR-5WRB・PJR-RS77（Fable のレビュー）と、その直しの PJR-DYN7・PJR-XVJM
- 目的: 直しが済んだ非機能要件の型 9 種と契約テストの型 5 種を、indie が確定できる状態にする
- 対象: `cli:docs/ja/specdojo/` の `nfr-*` と `cbt-*` の型と、対応する英語版
- 残っている食い違い: `nfr-performance` の rulebook の「位置づけ」の表が、`sac-*` を必須としている。`nfr-integrity`・`nfr-reliability` と同じく、`cbt-contracts`（必須）と `sac-*`（受入条件を設ける場合は必須）に分ける
- 入れる版: 0.23.0

## 3. 完了条件

- 上の残っている食い違いを直してある。
- PJR-5WRB の D2〜D4・F1〜F4 と、PJR-RS77 の「直すことの一覧」の 3 件が、意図どおりに直っていることを、今の本文で 1 件ずつ確かめてある。
- 直したことで新しい食い違い（rulebook と sample、型どうし、`nfr-index` と分冊、契約一覧と要件）が生まれていないことを確かめてある。
- 見つけた直し漏れと新しい食い違いは、数行で済むものは直し、選ぶことがあるものは選択肢とお勧めを対応結果に書いてある。言い回しは直さない。
- 型ごとに「確定してよい」「indie が決める」のどちらかを、理由とともに表にしてある。recipe の要否（PJR-SQNJ）と template の追加は後で行うため、この判定では待たない。
- 直した場合は英語版をそろえ、翻訳元のハッシュを更新してある。
- 文書の `status`・`CHANGELOG.md`・保護された設定は変えない。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。型の採点も流さない。

## 4. 作業内容

| No  | 作業                                              | 担当 | 状態 | メモ                                                                                                                               |
| --- | ------------------------------------------------- | ---- | ---- | ---------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 由来の項目の対応結果と、直した型の今の本文を読む  | DEV  | done | 起票時の雛形の行（再現を試す）を書き換えた。`nfr-*` の 18 ファイルは全文、`cbt-*` は直した文書と、突き合わせる相手の文書を読んだ   |
| 2   | `nfr-performance` の「位置づけ」の表を直す        | DEV  | done | 起票時の雛形の行（直してテストを足す）を書き換えた。文書だけの変更のため、テストは足していない。英語版と翻訳元のハッシュもそろえた |
| 3   | 直しを 1 件ずつ確かめ、新しい食い違いが無いか見る | DEV  | done | 道具の読み方はコードを読んで突き合わせた。`specdojo test-docs` の実行は、この環境では承認が要り流していない（PJR-XVJM で実行済み） |
| 4   | 対応結果にまとめる                                | DEV  | done | -                                                                                                                                  |

## 5. 対応結果

残っていた食い違い 1 件を直し、PJR-5WRB と PJR-RS77 の直しが今の本文で意図どおりであることを確かめた。新しい食い違いは無く、14 種とも「確定してよい」と判定した。

### 5.1. 実施内容

- `nfr-performance` の rulebook の「位置づけ」の表で、`sac-*` / `cbt-contracts` の 1 行を 2 行に分けた。`sac-*` は「受入条件を設ける場合は必須」、`cbt-contracts` は「必須」とし、`nfr-integrity`・`nfr-reliability` と同じ形にした。英語版も同じ形にし、翻訳元のハッシュを更新した。
- 変えたのは `cli:docs/ja/specdojo/rulebooks/nfr-performance-rulebook.md` と `cli:docs/en/specdojo/rulebooks/nfr-performance-rulebook.md` の 2 ファイルと、この個票である。文書の `status`・`CHANGELOG.md`・保護された設定は変えていない。
- 直し漏れと新しい食い違いは見つからなかったため、ほかの型は変えていない。

### 5.2. 直しの確認（PJR-5WRB）

PJR-5WRB の対応結果の本文は残っていないため、実行記録の `evidence.json` の申し送りにある要旨と、PJR-DYN7 の対応結果を基準にした。行番号つきの直し方の案とは突き合わせていない。

| 項目 | 意図                                                               | 今の本文                                                                                                                                                                                             | 判定       |
| ---- | ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| D2   | 8 分冊とも、廃止・統合した要件 ID は欠番のまま残し、再利用しない   | 8 分冊の rulebook の「ファイル命名・ID規則」に同じ文がある。「欠番を作らない」の書き方は残っていない                                                                                                 | 意図どおり |
| D3   | 要件一覧と測定の表の ID の列を `要件ID` にそろえる                 | 8 分冊の rulebook の列の指定と、8 分冊の sample の 2 つの表が、すべて `要件ID` である。列の名前としての `id` は残っていない                                                                          | 意図どおり |
| D4   | `nfr-index` の見出しを「関連ドキュメント導線」、列を「判断記録」に | rulebook の「本文要件」と「記述ガイド」、sample の見出しと表の列がそろっている。分冊の rulebook 8 種は、この見出しの名前で `nfr-index` を指している                                                  | 意図どおり |
| F1   | `sac-*` の必須の食い違いを直す                                     | `nfr-integrity`・`nfr-reliability` は、表が「受入条件を設ける場合は必須」、記述ガイドが「受入条件を設ける場合は `sac-*` も示す」で一致する。`nfr-performance` はこの項目で同じ形にした               | 意図どおり |
| F2   | 判定者の例を標準の Role code にする                                | `nfr-usability` の良い例は「BA・QE」で、`BA`・`QE` は [[specdojo:people-and-organization-definition-standard]] にある。sample とテスト方針の sample も「BA・QE」である。文書 ID はプロダクト文書だけ | 意図どおり |
| F3   | 基準が未決で記録だけの要件を、契約の行から外す                     | `nfr-rel-001`・`nfr-rel-003`・`nfr-mnt-003`・`nfr-perf-002`・`nfr-perf-004` と、`nfr-avl-001`・`nfr-sec-012` が、分冊の導線と `nfr-index` の導線の両方で「基準が決まってから足す」になっている       | 意図どおり |
| F4   | 文書 ID と要件 ID の「推奨する」を「とする」に                     | `nfr-availability`・`nfr-security-safety`・`nfr-usability` の「ファイル命名・ID規則」は「とする」で、「推奨」は章の名前「推奨 Frontmatter 項目」にだけ残る                                           | 意図どおり |

- F3 は、契約一覧の決まりと sample とも合う。[[specdojo:cbt-contracts-rulebook]] は値を記録するだけの測定を行にしないと決め、[[specdojo:cbt-contracts-sample]] は `nfr-avl-001`・`nfr-sec-012` を母集団から外して担保先を書いている。暫定の基準で判定する要件（`nfr-perf-005`・`nfr-avl-002` など）は行に残っている。
- D1（recipe は `undecided`、`template` の項目は省く）と、「確定の後でよいこと」の 3 点（`part_of` の配列、章の指し方、`nfr-maintainability` の `nfr-index` への導線）も、9 種の今の本文で確かめた。

### 5.3. 直しの確認（PJR-RS77）

| 項目     | 意図                                                           | 今の本文                                                                                                                                                                                                                                                                  | 判定       |
| -------- | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| 一覧の 1 | `cbt-contracts` の「正本」の列の文書の書き方を決まりに書く     | rulebook の列の表に、文書は ID の wikilink、できない文書は先頭のコードスパン、箇所は後ろと書いてある。良い例 3 件と recipe の例は wikilink が先頭にある。template の案内も「正本の文書の wikilink」である。道具は wikilink を先に、無ければ先頭のコードスパンを文書と読む | 意図どおり |
| 一覧の 2 | `cbt-consistency` の sample に、抜けている突き合わせの行を足す | 契約一覧の sample の相手の行 12 件のすべてに、両立性の行かメモがある。テスト方針の sample の関門「呼出順序・再送条件・時間切れの扱いの突き合わせの不整合 0 件」には、文書間の照合の 2 行と、人の確認の記録の 1 行が当たる。頻度と契機も一致する                           | 意図どおり |
| 一覧の 3 | `cbt-test-code` の tag に書く文書 ID の形を決まりに書く        | rulebook に、短い ID で書くこと、短い ID が重なるときは設定の `requirements[].id` で決めること、下位の項目の書式がある。recipe と sample の例も短い ID である。道具の tag の読み方と、文書 ID の引き方に合う                                                              | 意図どおり |

- 一覧の 2 で足した行が指す箇所は実在する。販売管理 CLI 仕様の sample に「出力情報」の印刷の起動の行と、「代表的な表示と利用者の次の手」の「売上登録失敗」「印字未完了」の行がある。
- 文書間の照合の 2 行は、検査で測れない理由を「合否の決め方」に添えており、[[specdojo:cbt-consistency-rulebook]] の手段の選び方に合う。
- 「確定の後に直せること」から一緒に直した 2 件も確かめた。template 5 種の「メモ / 将来課題」の案内は「章ごと削除する」でそろい、契約一覧の sample は売上 API の `401`・`403` を「対象外と担保先」に載せている。
- 道具の読み方は、`cli:src/test-docs/cbt/contracts.ts`・`cli:src/test-docs/tags.ts`・`cli:src/test-docs/requirements.ts` を読んで突き合わせた。実際に読ませる確認は PJR-XVJM が行っており、その後に型の本文は変わっていない。

### 5.4. 新しい食い違いの確認

完了条件の 4 つの組と英語版で、直しによる食い違いは見つからなかった。

- rulebook と sample: 9 種の `nfr-*` で、章の名前と順序、列の名前、要件 ID の形、導線の表が合う。`cbt-contracts`・`cbt-consistency`・`cbt-test-code` も、直した決まりと sample が合う。
- 型どうし: 8 分冊は、同じ文で `nfr-index` の「関連ドキュメント導線」を指す。`sac-*` を表で必須としていた 3 種は、今回の直しで同じ形になった。
- `nfr-index` と分冊: sample の導線の表の要件 ID の範囲（契約の行を置くもの、基準が決まってから足すもの、受入条件の文書）が、8 分冊の sample と一致する。
- 契約一覧と要件: 契約一覧の sample の母集団の表と「サービスの品質」の 6 行が、`nfr-security-safety`・`nfr-availability`・`nfr-usability`・`nfr-performance` の sample の導線と一致する。
- 英語版: `nfr-*` 18 件と `cbt-*` 20 件の翻訳元のハッシュは、日本語版の SHA-256 と一致する（`sha256sum` と英語版の `source_hash` を並べて確かめた）。直した箇所の英語版も、同じ内容になっている。

### 5.5. 選ぶことがあるもの

どちらも直しで生まれた食い違いではなく、確定を止めない。確定の後に変えても、すでに書いた文書は決まりに合ったままである。

1. `nfr-usability` と `nfr-security-safety` の rulebook は、「関連ドキュメント導線」の受入条件に `sac-*` への導線を条件なしで挙げている。`nfr-index` は「受入条件を設ける場合は `sac-*`」としている。
   - 案 A（お勧め）: 今のまま確定する。2 種の全体方針は受入の試験や監査で合否を決めることを前提にしており、sample も `sac-*` を置いている。受入条件を置かない場合の書き方は、`nfr-maintainability` の sample が手本になる。
   - 案 B: 2 種の受入条件の文に「受入条件を設ける場合」を足す。決まりを緩める向きの変更で、確定の後でも行える。
2. `cbt-contracts` の rulebook の「検査の母集団と対象外」の良い例は、要求の文書をコードスパン（`sac-checkout`）で書いている。列の決まりは「文書の ID（wikilink）」である。道具は先頭のコードスパンも文書として読むため、例のとおりに書いても正しく読まれる。
   - 案 A（お勧め）: 今のまま確定し、次に rulebook を直す機会に、例を wikilink の形にそろえる。
   - 案 B: 確定の前に例を直す。直すのは日英の各 1 行である。

### 5.6. 型ごとの判定

| 型                    | 判定         | 理由                                                                                                                                         |
| --------------------- | ------------ | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `nfr-index`           | 確定してよい | D4 の見出しと列が rulebook・sample・分冊の参照でそろい、導線の表の要件 ID が 8 分冊と一致する                                                |
| `nfr-availability`    | 確定してよい | D2・F4 が反映され、`nfr-avl-001` の扱いが sample・`nfr-index`・契約一覧の sample で一致する                                                  |
| `nfr-integrity`       | 確定してよい | D2・D3・F1 が反映され、表と記述ガイドの `sac-*` の扱いが一致する                                                                             |
| `nfr-maintainability` | 確定してよい | D2・D3・F3 と `nfr-index` への導線が反映され、sample が受入条件を置かない場合の書き方を示している                                            |
| `nfr-operations`      | 確定してよい | D2 が反映され、sample の 9 件の要件が `nfr-index` の導線と一致する                                                                           |
| `nfr-performance`     | 確定してよい | D2・F3 に加え、今回の直しで「位置づけ」の表が `nfr-integrity`・`nfr-reliability` と同じ形になった。sample は直した表の必須の導線をすべて持つ |
| `nfr-reliability`     | 確定してよい | D2・D3・F1・F3 が反映され、表と記述ガイドと sample が一致する                                                                                |
| `nfr-security-safety` | 確定してよい | D2・D3・F4 が反映され、`nfr-sec-012` の扱いが一致する。「選ぶことがあるもの」の 1 は、確定の後に変えても利用者は困らない                     |
| `nfr-usability`       | 確定してよい | D2・D3・F2・F4 が反映され、判定者と文書 ID の決まりがほかの分冊とそろった。「選ぶことがあるもの」の 1 は同上                                 |
| `cbt-policy`          | 確定してよい | sample の契約の整合の段の頻度が、整合性の確認の sample の契機と一致する。rulebook は変わっていない                                           |
| `cbt-contracts`       | 確定してよい | 「正本」の列の決まり・良い例・template・sample が、道具の読み方と一致する。「選ぶことがあるもの」の 2 は、例のとおりに書いても正しく読まれる |
| `cbt-consistency`     | 確定してよい | sample が、相手の行ごとの両立性の決まりと、テスト方針の sample の関門を満たす                                                                |
| `cbt-smoke`           | 確定してよい | 変わったのは template の「メモ / 将来課題」の案内だけで、ほかの 4 種とそろった                                                               |
| `cbt-test-code`       | 確定してよい | tag の文書 ID と下位の項目の決まりが、rulebook・recipe・sample・道具で一致する                                                               |

「indie が決める」に当たる型は無い。recipe の要否（PJR-SQNJ）と template の追加は、この判定に含めていない。

### 5.7. CHANGELOG に書く事項

- 区分「修正」: 「非機能要件の型 `nfr-performance` で、「位置づけ」の表の `sac-*` と `cbt-contracts` の行を分け、`sac-*` を「受入条件を設ける場合は必須」にしました。」
- PJR-DYN7 の文案（「非機能要件の型で、`sac-*` の必須の扱い…の食い違いを直しました」）に含めて 1 つの項目にしてよい。その場合、足す文は無い。
- すでに型を使っている利用者への影響: 無い。決まりを緩める向きの変更で、`sac-*` への導線を置いている文書はそのままでよい。

### 5.8. 成果物と残課題

- 成果物: `cli` の 2 ファイル（「実施内容」のとおり）と、この個票。
- 残課題: indie が 14 種の確定（`ready`）を判断する。「選ぶことがあるもの」の 2 件は、案 A なら作業は無い。
- 作業用の `tmp/pjr-604y-check.mjs` が project の作業ツリーに残っている。実行も削除も承認が要り、行えなかった。`tmp/` は commit の対象外である。

## 6. 関連ドキュメント

- 由来: [[prj-0001:pjr-5wrb-kata-confirm-review-nfr]]、[[prj-0001:pjr-rs77-kata-confirm-review-cbt]]、[[prj-0001:pjr-dyn7-nfr-kata-pre-confirm-fixes]]、[[prj-0001:pjr-xvjm-cbt-kata-pre-confirm-fixes]]
- 後で行うこと: [[prj-0001:pjr-sqnj-kata-recipe-necessity]]（recipe の要否）
- 直した型: [[specdojo:nfr-performance-rulebook]]
- 突き合わせた型: [[specdojo:nfr-index-rulebook]]、[[specdojo:nfr-integrity-rulebook]]、[[specdojo:nfr-reliability-rulebook]]、[[specdojo:cbt-contracts-rulebook]]、[[specdojo:cbt-consistency-rulebook]]、[[specdojo:cbt-test-code-rulebook]]、[[specdojo:cbt-policy-sample]]
- 道具の読み方: `cli:src/test-docs/cbt/contracts.ts`、`cli:src/test-docs/tags.ts`、`cli:src/test-docs/requirements.ts`
