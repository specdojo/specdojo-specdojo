---
specdojo:
  id: prj-0001:pjr-xzmx-authoring-standards-fixes
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: ARC
  registered_at: "2026-12-28T06:15:14Z"
  due_on: "2026-12-30"
  completed_at: "2026-12-28T07:32:32Z"
  conclusion: 書き方の標準の見直しの指摘 14 件を直した。検査コマンドを利用者のリポジトリで動く形にし、共通の目印の意味を 1 か所にまとめ、通しの sample 17 件を rulebook から引けるようにした。0.23.0 に入る。
  derived_from:
    - PJR-AP37
---

# PJR-XZMX 書き方の標準を、見直しの指摘に合わせて直す

## 1. 概要

利用者のリポジトリに無いコマンドや指示書への参照、数え方の分からない決まりなどを直し、書き方の標準を確定できる状態にする。

## 2. 入力

- 由来は PJR-AP37 の対応結果の S-2・S-3・G-1〜G-3・Sa-2〜Sa-5・T-1〜T-5。入れる版は 0.23.0
- 決めること（S-1 の章の名前、Sa-1 の表の前の 1 文）は indie の判断を待つため、この項目では変えない
- オーケストレーターが 2026-12-28 に 0.22.2 の配布物で確かめた。新しく導入したリポジトリに `validate:schema:yaml` は無く、`sample.instructions.md` も配布物に無い

## 3. 完了条件

- 指摘 14 件が、由来の項目の案に沿って直っている。案と違う直し方にしたものと、直さないほうがよいと判断したものは、理由を対応結果に書いてある
- G-1 は、件数を文書の数で数えると書き、`schedule-design-guide` も合わせてある。Philosophy 記述標準の同じ文もそろえてある
- 標準・ガイドが挙げるコマンドは、利用者のリポジトリで動く形になっている
- Sa-4 のファイル名と、T-2・T-3 の雛形を変えるときは、参照する文書・コード・テストも合わせてある。`sample` の宣言を足すとき（Sa-5）は、`catalog validate` の警告が減ったことを確かめてある
- S-1 と Sa-1 に当たる文は変えていない
- 英語版を同じ内容に直し、翻訳元のハッシュを更新してある
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。対応結果に「CHANGELOG に書く事項」を書く。検査は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                                                      | 担当 | 状態 | メモ                                                      |
| --- | --------------------------------------------------------- | ---- | ---- | --------------------------------------------------------- |
| 1   | 指摘 14 件に沿って日本語版の標準を直す                    | ARC  | done | 同じ文を持つ標準・ガイドも合わせた                        |
| 2   | 雛形・テスト・rulebook の `sample` の宣言を標準に合わせる | ARC  | done | 雛形 4 件、テスト 1 件、rulebook 11 件                    |
| 3   | 英語版を同じ内容に直し、翻訳元のハッシュを更新する        | ARC  | done | `index stale-translations` で古い翻訳は 0 件              |
| 4   | `catalog validate` の警告が減ったことを確かめる           | ARC  | done | どの rulebook も宣言していないという警告が 17 件から 0 件 |

## 5. 対応結果

指摘 14 件を直した。S-1 と Sa-1 に当たる文は変えていない。変更したのは specdojo-cli の `docs/ja/specdojo/` と `docs/en/` の下の文書と雛形、テスト 1 件である。

### 5.1. 指摘ごとの直し

| 指摘 | 直した内容                                                                                                                                                    |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| S-2  | 「列挙値・しきい値などの判定に使う値は、表で示すことを推奨する」に置き換えた                                                                                  |
| S-3  | 共通ラベル 4 つの意味をドキュメントメタ情報標準の `文脈の目印` に集め、ほかの標準は参照だけにした                                                             |
| G-1  | 「次に読む文書」は文書の数で数え、2〜4 件とした。Philosophy 記述標準も同じ文にした                                                                            |
| G-2  | 「見比べる情報は表に置く」に置き換えた                                                                                                                        |
| G-3  | 概要では目的と前提を示し、対象読者は導入ブロックに書くとした                                                                                                  |
| Sa-2 | `npm run validate:schema:yaml` を消し、ドキュメントメタ情報標準の `バリデーション` を参照した                                                                 |
| Sa-3 | 配布物に無い `sample.instructions.md` への参照 2 か所を消した                                                                                                 |
| Sa-4 | 改名せず、`job-sequence.yaml` を標準の対象外の例外として書いた                                                                                                |
| Sa-5 | 通しの sample 17 件を rulebook 11 件の `sample` の配列に足し、既定の例の後に並べると標準に書いた                                                              |
| T-1  | Sa-2 と同じく、`バリデーション` の参照に変えた                                                                                                                |
| T-2  | `frontmatter_template` には実値か予約済みの 5 つだけを書くとし、例外を 1 つ書いた。`sysd-critical-flows-template` の `part_of` を消した                       |
| T-3  | 共通ラベルと同じ名前をプレースホルダに使わないと書いた。`dct-architecture-template` は `_CONTEXT_NAME_` に変え、雛形を読む `catalog-sizes.test.ts` も合わせた |
| T-4  | メタ情報を持たない設定ファイルの雛形を例外に足した                                                                                                            |
| T-5  | ほかのコマンドが置き換える `_STATUS_` と `_PJR_DOCUMENT_ID_` を、予約の表の下に足した                                                                         |

### 5.2. 案を選んだ理由と、案と違う判断

- G-1: 上限を 4 件にする案を選んだ。`schedule-design-guide` のほかにも 4 文書を挙げるガイドが多いためである。`schedule-design-guide` は 4 文書なので、そのままで決まりに合う。5 文書だった `specdojo-philosophy` は、ドキュメントメタ情報標準への案内を外して 4 文書にした。
- S-3: 指摘は 3 つの標準を挙げていたが、Recipe 記述標準にも同じ写しがあったため、合わせて参照に変えた。
- Sa-4: 案の「改名」も「対象外のファイルを置かない」も採らなかった。Job の定義は `id` とファイル名の一致が必須で、利用者がそのままコピーして使う。対応する rulebook も無いため、`-sample` を付けると宣言が無いという警告が増える。
- T-2: `cdr-template` の `applyTo` は残した。rulebook が必須としており、消すと生成した文書が検査に通らないためである。「rulebook が必須とし、生成の時に決まらない項目は記入プレースホルダで置く」という例外を標準に書いた。
- T-2 の関連: `cdfd-template` と `cdfd-uc-template` の `id` も、置き換わらない名前を使っていた。指摘には無いが、新しい決まりに反するため `_LOCAL_ID_` に直した。
- コマンド: 完了条件に合わせ、指摘に無い標準とガイド（`review-guide`・`remote-host-development-guide`・`exec-operation-guide`・`release-v0-3-0-migration-guide`）も直した。SpecDojo のリポジトリでだけ使うと書いてある箇所は変えていない。

### 5.3. 確かめたこと

- `npx specdojo catalog validate --project prj-0001`: 「no rulebook declares it」の警告は、直す前が 17 件、直した後が 0 件。残る警告は、この直しと関係のない `based_on` のものだけである。
- `index stale-translations`: 470 件のうち古い翻訳は 0 件。
- `index kata-column --check`: 成果物リファレンスの「型」の列は最新である。
- 変えた文書の整形は `prettier` で確かめた。
- 英語版と日本語版の構造の比較（`translation-structure`）は、実行の許可が得られず流していない。lint・テスト・schema の検査とあわせて、親の検証で確かめる。

### 5.4. CHANGELOG に書く事項

- 書き方の標準とガイドが挙げる検査コマンドを、利用者のリポジトリで動く `npx` の形に直した。配布物に無い指示書への参照も消した。
- 「次に読む文書」の件数を、文書の数で 2〜4 件と決めた。
- 共通ラベルの意味を、ドキュメントメタ情報標準の 1 か所にまとめた。
- 雛形のプレースホルダの決まりを足した。`dct-architecture-template` の文脈名は `_CONTEXT_` から `_CONTEXT_NAME_` に変わり、`cdfd-template` と `cdfd-uc-template` の `id` は生成の時に埋まるようになった。`sysd-critical-flows-template` からは `part_of` を外した。
- きぬやの会計連携の通しの sample 17 件を、対応する rulebook から引けるようにした。

### 5.5. 残課題

- S-1（章の名前）と Sa-1（表の前の 1 文）は indie の判断を待つ。決まるまで、Standard 記述標準と Sample 記述標準は確定できない。
- 通しの sample が `draft` のため、`index kata-column` に「ready の rulebook が draft の sample を参照している」という警告が 12 件増えた。sample を確定すれば消える。
- recipe 2 件（`bps-recipe`・`sac-recipe`）と rulebook 13 件（`cdfd-rulebook`・`prj-overview-rulebook` など）の本文に `npm run lint:fm` が残っている。利用者のリポジトリで動くとは限らないが、標準・ガイドではないため、この項目では変えていない。直すなら別の項目にする。
- 作業用の `tmp/xzmx/` の 2 ファイル（`ja.py`・`kata.py`）は、削除の許可が得られず残っている。実行しておらず、不要なので消してよい。

## 6. 関連ドキュメント

- 由来: [[prj-0001:pjr-ap37-standards-confirm-review-authoring|PJR-AP37 書き方の標準 6 件の review]]
- 直した標準: [[specdojo:standard-authoring-standard|Standard 記述標準]]、[[specdojo:guide-authoring-standard|Guide 記述標準]]、[[specdojo:sample-authoring-standard|Sample 記述標準]]、[[specdojo:template-authoring-standard|Template 記述標準]]
- 合わせて直した標準: [[specdojo:philosophy-authoring-standard|Philosophy 記述標準]]、[[specdojo:reference-authoring-standard|Reference 記述標準]]、[[specdojo:recipe-authoring-standard|Recipe 記述標準]]、[[specdojo:rulebook-authoring-standard|Rulebook 記述標準]]
- 意味とコマンドの正本: [[specdojo:document-metadata-standard|ドキュメントメタ情報標準]]
