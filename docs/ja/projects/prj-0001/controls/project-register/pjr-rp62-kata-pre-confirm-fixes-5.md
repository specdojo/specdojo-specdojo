---
specdojo:
  id: prj-0001:pjr-rp62-kata-pre-confirm-fixes-5
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: ARC
  registered_at: "2026-12-28T11:04:55Z"
  due_on: "2026-12-29"
  completed_at: "2026-12-28T11:51:15Z"
  conclusion: 見直し 2 組の指摘と PJR-8JE9 の決定を反映した。dmd-index の見出しを直し、uis-index・clis-index の ID を予約した。0.23.0 に入る。
  derived_from:
    - PJR-Y7TN
  depends_on:
    - PJR-YTRC
---

# PJR-RP62 型の見直し 2 組の指摘を直し、索引と見出しの決定を反映する

## 1. 概要

bps・dmd・cdsd・影響調査 4 種・mip-index・mtp の指摘を直し、dmd-index の見出しと、画面・コマンドの索引の ID を決定に合わせる。

## 2. 入力

- 直すことの一覧は PJR-Y7TN の対応結果の F1〜F6 と、PJR-Q6ET の対応結果の F1〜F7。優先が「低」のもの（PJR-Q6ET の F4・F7）も直す。PJR-Y7TN の F2 は PJR-YTRC で直した分を確かめ、残りだけを直す
- 決定は PJR-8JE9。`dmd-index` の見出しは「関連ドキュメント」に改める。`uis` と `clis` の命名の章に、索引の ID（`uis-index`・`clis-index`）を予約として書く。索引の型は作らない
- PJR-Q6ET の D1（`ifx-msg` の sample）は利用者の返事を待つため、触らない
- 入れる版は 0.23.0

## 3. 完了条件

- 指摘が案に沿って直っている。案と違う直し方にしたものは、理由を対応結果に書いてある
- `cdsd` の禁止事項の表で、理由の欄が `-` の 3 行に理由を書いてある
- 決定が反映され、索引の ID を予約した文が `uis` と `clis` で同じ書き方になっている。索引を指す sample があれば ID を合わせてある
- 直しで、rulebook・recipe・sample・template の間に新しい食い違いが出ていない
- 確定済み（`ready`）の型は、参照の整合に要る行だけを直す
- 英語版を同じ内容に直し、翻訳元のハッシュを更新してある
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。対応結果に「CHANGELOG に書く事項」を書く。検査は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                                                                         | 担当 | 状態 | メモ                                        |
| --- | ---------------------------------------------------------------------------- | ---- | ---- | ------------------------------------------- |
| 1   | PJR-Y7TN の F1〜F6 と、`cdsd` の禁止事項の理由を直す                         | ARC  | done | F2 の rulebook の行は PJR-YTRC で直っていた |
| 2   | PJR-Q6ET の F1〜F7 を直す                                                    | ARC  | done | D1（`ifx-msg` の sample）には触れていない   |
| 3   | PJR-8JE9 の決定（`dmd-index` の見出し、`uis`・`clis` の索引の ID）を反映する | ARC  | done | 索引の型は作っていない                      |
| 4   | 英語版を同じ内容に直し、翻訳元のハッシュを更新する                           | ARC  | done | 日本語版 20 件、英語版 20 件                |

## 5. 対応結果

パスは specdojo-cli の `docs/ja/specdojo/` からの相対で書く。どのファイルも英語版（`docs/en/specdojo/`）を同じ内容に直した。直した型はすべて `draft` で、確定済み（`ready`）のファイルは変えていない。

### 5.1. 指摘への対応

| 指摘        | ファイル                                                                                                      | 直した内容                                                                                                                                       |
| ----------- | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Y7TN F1     | `recipes/bps-recipe.md`                                                                                       | rulebook の章を指す 4 か所を、recipe の言葉（BPS を作る組の条件、参照先の照合の順、例外が無いときの書き方、ID・`type`・`rulebook` の値）に替えた |
| Y7TN F2     | `rulebooks/bps-rulebook.md`・`recipes/bps-recipe.md`                                                          | PJR-YTRC で、どちらも `npm run` が無くなっていることを確かめた。残りは recipe の rulebook への参照だけで、F1 で直した                            |
| Y7TN F3     | `templates/dmd-template.md`                                                                                   | H1 を `# データ移行設計: _TARGET_NAME_` にした                                                                                                   |
| Y7TN F4     | `recipes/dmd-recipe.md`                                                                                       | sample へのリンクと文書の `type` の説明を消し、成果物の H1 の決まりだけを残した                                                                  |
| Y7TN F5・F6 | `rulebooks/cdsd-rulebook.md`                                                                                  | `title` を併記する句を消し、プロダクト仕様の ID `cdsd-<term>` を足した。禁止事項の表の `-` だった 3 行に理由を書いた                             |
| Q6ET F1     | `rulebooks/imp-data-rulebook.md`・`imp-interface-rulebook.md`・`imp-operations-rulebook.md`                   | 個票も影響調査も無いときは、根拠にしたプロジェクト定義の文書の ID を書く、と足した。`based_on` の行の値も合わせた                                |
| Q6ET F2     | `samples/imp-business-sample.md`・`imp-data-sample.md`・`imp-interface-sample.md`・`imp-operations-sample.md` | `part_of` の 2 行を消した                                                                                                                        |
| Q6ET F3     | `samples/mip-index-sample.md`                                                                                 | 成功条件の表に「サンプル照合」「動作確認」を足し、GO の最低条件と GO2〜GO4 を表の項目名で書いた                                                  |
| Q6ET F4     | `samples/kinuya-accounting-mip-index-sample.md`                                                               | 体制・役割とハイパーケア方針を、template の表の形に書き直した                                                                                    |
| Q6ET F5・F7 | `templates/mtp-template.md`                                                                                   | `id` を `_PROJECT_ID_:_LOCAL_ID_`、`based_on` を `_BASED_ON_` にし、列名を「管理記録への転記」にそろえた                                         |
| Q6ET F6     | `recipes/mtp-recipe.md`                                                                                       | rulebook への参照を消し、9 章を置く順と「関連ドキュメント」に書く内容を足した                                                                    |

### 5.2. 決定の反映

- `dmd-index`: `rulebooks/dmd-index-rulebook.md` と `samples/dmd-index-sample.md` の見出しを「関連ドキュメント」に改めた。
- `uis`・`clis`: 命名の章に、索引のファイル名と ID（`uis-index`・`clis-index`。プロジェクトの文書では `<project-id>:` を付ける）を予約する文を同じ書き方で足した。Frontmatter の表の `part_of` にも ID を書いた。
- `samples/clis-sample.md` の `kinuya-clis-index` を `clis-index` に合わせた。`uis` の sample は索引を指していない。

### 5.3. 案と違う直し方・足した直し

- Q6ET F3: 「動作確認」の基準に、移行テスト計画の sample にある「顧客の検索から残高の表示まで 1 分以内」を入れていない。カットオーバー計画の sample は切替日にこの時間を測らず、GO の条件に入れると食い違うため。
- Q6ET F4: 「毎月の業務への引き継ぎ」は template の 5 項目に無いが、内容を落とさないよう表の行として残した。
- Q6ET F5: 分冊にも使えるように、template の概要の章に見出しの `index` を `<term>` に替えること、関連ドキュメントの章に分冊から `mtp-index` への導線を書くことを足した。

### 5.4. CHANGELOG に書く事項

- `mtp` の template で分冊を作ると ID が `mtp-index` に重なる問題を直した。ID と `based_on` は成果物カタログの宣言から入る。
- `dmd` の template の H1 を、rulebook の決まり（`データ移行設計: <対象名>`）に合わせた。
- `dmd-index` の章の見出しを「関連ドキュメント（必須）」から「関連ドキュメント」に改めた。既存の `dmd-index` は見出しを直す。
- 画面とコマンド群の索引の ID として、`uis-index` と `clis-index` を予約した。
- 影響調査（データ・I/F・運用）で、個票も影響調査も無いときの `based_on` の書き方を定めた。
- `bps`・`dmd`・`mtp` の recipe を、recipe だけで書ける形に直した。`cdsd` の文書 ID の形と禁止事項の理由、影響調査と移行計画の sample も直した。

### 5.5. 残課題

- 型を `ready` にするかの判断は利用者が行う。この項目では `status` を変えていない。
- PJR-Q6ET の D1（`ifx-msg` の sample）は、利用者の返事を待っている。

## 6. 関連ドキュメント

- [[prj-0001:pjr-y7tn-kata-pre-confirm-business|PJR-Y7TN]]・[[prj-0001:pjr-q6et-kata-pre-confirm-interface-impact|PJR-Q6ET]]: 直した指摘の一覧
- [[prj-0001:pjr-8je9-kata-confirm-business|PJR-8JE9]]: 反映した決定
- [[prj-0001:pjr-ytrc-kata-check-commands|PJR-YTRC]]: F2 の検査コマンドを先に直した項目
- [[specdojo:recipe-authoring-standard|Recipe 記述標準]]: recipe に rulebook・sample への参照を置かない決まり
