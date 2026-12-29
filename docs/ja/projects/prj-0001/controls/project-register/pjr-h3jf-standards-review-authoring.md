---
specdojo:
  id: prj-0001:pjr-h3jf-standards-review-authoring
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  owner: ARC
  registered_at: "2026-12-29T03:06:00Z"
  completed_at: "2026-12-29T06:12:13Z"
  conclusion: 執筆の標準 6 件をレビューし、4 件を直した。5 件は確定してよく、standard の記述標準は章の順の食い違い 1 件を直してから確定する。確定は indie に伺う。
---

# PJR-H3JF 執筆の標準 6 件を、確定の前にレビューする

## 1. 概要

文書の種類ごとの書き方の標準 6 件を、いまの文書と型に照らして直し、確定できるか判断する。0.23.0 に入れる

## 2. 入力

- 対象は `guide-`・`philosophy-`・`reference-`・`sample-`・`template-`・`standard-authoring-standard`（日英）
- 確定済みの `rulebook-authoring-standard`・`recipe-authoring-standard` は変えない。前の見直しは PJR-XZMX・PJR-TDHY
- indie の方針（2026-12-29）: 0.23.0 は区切りのリリースなので、型の確定の残りをすべて入れる
- 統合先は 0.23.0 のブランチ。`status` は変えない（確定は、この項目の結果を見て indie が決める）

## 3. 完了条件

- 書いてある決まりが、いまの CLI の動き・schema・検査と合う。コマンド・設定のキー・検査の名前は、実在をコードで確かめてある
- 標準どうし、標準と規約の文書（`.github/instructions/`）、標準と確定済みの型が食い違わない
- 決まりごとに、守ったかどうかを読み手が判定できる。必須と任意の区別がある
- 実際の文書が守っていない決まりがあれば、件数と例を挙げ、決まりと文書のどちらを直すかの案を書く
- 見つけた問題を直してある。利用者が既に書いた文書の直しが要る変更（章・列・ID の決まりの変更など）は、直さずに案と影響を対応結果に挙げる
- 対応結果に、対象ごとの「確定してよい / 直しが残る」の判断と根拠、「CHANGELOG に書く事項」がある
- 英語版があるものは中身と翻訳元のハッシュを合わせる
- 検査は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                             | 担当 | 状態 | メモ                                                                                                                            |
| --- | -------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 対象を型・標準・CLI と照らす     | ARC  | done | 標準 6 件を、検査の実装・schema・コマンドと、ガイド 36・考え方 2・リファレンス 12・標準 17・sample 138・template 123 に照らした |
| 2   | 直し、確定してよいかの判断を書く | ARC  | done | 標準 4 件とガイド 2 件を日英で直した。判断は対応結果の「対象ごとの判断」                                                        |

## 5. 対応結果

標準 6 件のうち 4 件（Guide・Reference・Template・Standard）を直し、2 件（Philosophy・Sample）は日本語版を変えていない。変更は specdojo-cli の `docs/ja/specdojo/` と `docs/en/specdojo/` の下の 13 ファイルで、`status`・`CHANGELOG.md`・保護された設定は変えていない。確定済みの Rulebook 記述標準と Recipe 記述標準も変えていない。

### 5.1. 対象ごとの判断

| 対象                | 判断         | 根拠                                                                                                                                                                      |
| ------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Guide 記述標準      | 確定してよい | 導入ブロック・英語名・水平線の決まりは検査の実装と合う。任意のブロックの扱いを足し、件数の決まりに合わないガイド 2 件を直したので、36 件すべてが決まりに合う              |
| Philosophy 記述標準 | 確定してよい | 日本語版に直す点はなかった。考え方の文書 2 件は、必須の 4 つの役割の章・導入ブロック・件数（3 件と 4 件）を満たす                                                         |
| Reference 記述標準  | 確定してよい | 章の順と適用範囲の書き方を Standard 記述標準に合わせた。リファレンス 12 件は、ファイル名と ID の一致、分割版 6 件の `part_of` を満たす                                    |
| Sample 記述標準     | 確定してよい | 直す点はなかった。sample 138 件は命名の決まりに合い、対象外は `job-sequence.yaml` だけ。人物名は sample に無く、`type: sample` も無い                                     |
| Template 記述標準   | 確定してよい | 予約の 5 つの名前はコードと合う。コマンド専用の名前の抜けと、禁止事項の理由を足した。template 123 件は命名・先頭のコメント・Frontmatter の雛形の決まりに合う              |
| Standard 記述標準   | 直しが残る   | 標準そのものの直しは済んだ。ただし章の順の決まりに合わない標準が 1 件残る（`people-and-organization-definition-standard`）。「残る食い違いと案」の 1 を決めれば確定できる |

### 5.2. 確かめたこと

- 本文構成の検査（`packages/docs-lint/src/remark-md-content.ts`）は、content schema の `require_english_name`・`forbid_thematic_break`・`intro_blocks` を読む。標準 3 件の書き方と合う。
- Frontmatter の schema（`guide-`・`philosophy-`・`reference-`・`standard-frontmatter.schema.yaml`）の `type` の値と、標準の表が合う。
- `deliverable scaffold` が置き換える名前は `src/catalog/generate.ts` の 5 つで、Template 記述標準の表と合う。
- `specdojo build --only index`・`catalog build`・`register add`・`playbook scaffold` は実在する。設定のキー `kata_authority`・`kata_locale` と、exec の設定の `command_template` も実在する。
- 標準が名前で引く章（ドキュメントメタ情報標準の `バリデーション`・`文脈の目印`・`文書の言語と読み替え` など、ID・ファイル命名標準の `型の文書のlocal-id` など）は、すべて今の文書にある。
- `.github/instructions/markdown.instructions.md` と食い違う決まりは無かった。

### 5.3. 直したこと

| 対象               | 直した内容                                                                                                                                                               |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Guide 記述標準     | 必須の 3 ブロックの後ろに、任意のブロックを足してよいと書いた。ガイド 3 件が既に使っており、検査も通るが、標準に書いていなかった                                         |
| Reference 記述標準 | `禁止事項` を `更新と正本の管理` より前に移した。適用範囲を箇条書き 4 項目にした。ファイル名の「原則として」を外した。サイドバーの更新は SpecDojo 本体だけで行うと書いた |
| Template 記述標準  | コマンド専用の雛形で置き換わる名前を表にした（`_PROJECT_NAME_`・`_PJR-XXXX_`・`_<ITEM_TYPE>_TITLE_` が抜けていた）。禁止事項 4 件に理由を足した                          |
| Standard 記述標準  | Frontmatter の表の `type` と `status` を、判定できる値にした。用語や対応表の付録の章は、表の役割の章より後ろに置いてよいと書いた                                         |
| ガイド 2 件        | `docs-editing-guide` の「次に読む文書」を 1 件から 2 件に、`orchestrator-operation-guide` を 5 件から 4 件にした                                                         |
| 英語版             | 上の直しを同じ内容で入れ、翻訳元のハッシュを更新した。英語版の標準 3 件が日本語の content schema を指していたので、英語の schema へのリンクに直した                      |

### 5.4. 実際の文書が守っていなかった決まり

| 決まり                                      | 件数              | 例                                                                                                           | 直したほう                           |
| ------------------------------------------- | ----------------- | ------------------------------------------------------------------------------------------------------------ | ------------------------------------ |
| 「次に読む文書」は文書の数で 2〜4 件        | ガイド 36 中 2    | `docs-editing-guide`（1 件）、`orchestrator-operation-guide`（5 件）                                         | 文書                                 |
| 導入ブロックは 3 つ（任意の追加の記載なし） | ガイド 36 中 3    | `docs-structure-guide` の `この文書が扱わないこと`                                                           | 決まり                               |
| 標準の章は表の順に並べる                    | 標準 17 中 3      | `reference-authoring-standard`、`id-and-file-naming-standard`、`people-and-organization-definition-standard` | 1 件は文書、1 件は決まり、1 件は残る |
| 必須の章に具体項目を 3 つ以上               | 標準 17 中 1      | `reference-authoring-standard` の適用範囲（箇条書きなし）                                                    | 文書                                 |
| 禁止事項に違反例か理由を添える              | 対象 6 中 1       | `template-authoring-standard` の禁止事項 4 件                                                                | 文書                                 |
| プレースホルダは大文字スネークケース        | template 123 中 9 | `pjr-todo-template` の `_PJR-XXXX_`                                                                          | 決まり（例外として書いた）           |

非推奨の `test-document-scope-standard` には `禁止事項` の章が無いが、廃止済みのため数えていない。

### 5.5. 残る食い違いと案

1. `people-and-organization-definition-standard` は、`禁止事項` が `見直し条件` の後ろにある。案は文書を直すこと（2 つの章を入れ替える）。章の番号が変わるだけで、利用者の文書への影響は無い。対象の 6 件の外なので、この項目では直していない。
2. Standard 記述標準に文体の決まりが無い。Guide 記述標準は「standard の規範文は『である』体」と書くが、標準の側には書いておらず、Reference 記述標準などは「です・ます」体と混ざる。案は、Standard 記述標準に「規範は『である』体、概要は『です・ます』体」と足すこと。今の標準 17 件の文の書き直しが要るため、直さずに案とした。
3. specdojo-cli の `.remarkrc.yaml` は、英語のガイド・考え方・リファレンスに content schema を当てていない。英語の schema（`docs/en/specdojo/schemas/v1/`）は置いてあるが、検査では使われていない。案は `md-content` の `schemas` に英語の 3 件を足すこと。設定の変更なので直していない。
4. 作業用の `tmp/h3jf/check.mjs` は、削除の許可が得られず残っている。実行しておらず、commit の対象外なので消してよい。

利用者が既に書いた文書の直しが要る変更は、入れていない。入れた変更は、決まりを緩めるもの（任意のブロック、付録の章、既存の名前の例外）と、SpecDojo の文書を直すものだけである。

### 5.6. CHANGELOG に書く事項

- Guide 記述標準に、必須の 3 ブロックの後ろへ任意のブロックを足してよいと書いた。
- Reference 記述標準の章の順を変えた（`禁止事項` が 6 章、`更新と正本の管理` が 7 章）。ファイル名は local-id と一致させる決まりにした。
- Template 記述標準に、`catalog build`・`register add`・`playbook scaffold` が専用の雛形で置き換える名前の表を足した。
- Standard 記述標準で、用語や対応表の付録の章を末尾に置けるようにした。
- 英語版の Guide・Philosophy・Reference 記述標準のリンクを、英語の content schema に直した。
- `docs-editing-guide` と `orchestrator-operation-guide` の「次に読む文書」を、2〜4 件の決まりに合わせた。

## 6. 関連ドキュメント

- 対象: [[specdojo:guide-authoring-standard|Guide 記述標準]]、[[specdojo:philosophy-authoring-standard|Philosophy 記述標準]]、[[specdojo:reference-authoring-standard|リファレンス記述標準]]、[[specdojo:sample-authoring-standard|Sample 記述標準]]、[[specdojo:template-authoring-standard|Template 記述標準]]、[[specdojo:standard-authoring-standard|Standard 記述標準]]
- 合わせて直したガイド: [[specdojo:docs-editing-guide|ドキュメント編集ガイド]]、[[specdojo:orchestrator-operation-guide|オーケストレーター運用ガイド]]
- 照らした正本: [[specdojo:document-metadata-standard|ドキュメントメタ情報標準]]、[[specdojo:id-and-file-naming-standard|ドキュメントIDおよびファイル命名標準]]
- 前の見直し: [[prj-0001:pjr-xzmx-authoring-standards-fixes|PJR-XZMX 書き方の標準を、見直しの指摘に合わせて直す]]、[[prj-0001:pjr-tdhy-standard-required-chapters|PJR-TDHY 標準で省略できるのは任意の章だけとする]]
