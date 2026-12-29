---
specdojo:
  id: prj-0001:pjr-2fry-standards-review-documents
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  owner: ARC
  registered_at: "2026-12-29T03:05:52Z"
  completed_at: "2026-12-29T05:50:39Z"
  conclusion: メタ情報・命名・schema の版・翻訳の標準 4 件を実装と照らし、食い違い 8 件を直した。確定してよい（schema の版の標準だけは未決の目印を残すかの判断が要る）。確定は indie に伺う。
---

# PJR-2FRY メタ情報・命名・schema の版・翻訳の標準 4 件を、確定の前にレビューする

## 1. 概要

文書の土台になる標準 4 件を、いまの CLI・schema・文書と照らして直し、確定できるか判断する。0.23.0 に入れる

## 2. 入力

- 対象は `document-metadata-standard`・`id-and-file-naming-standard`・`schema-versioning-standard`・`translation-standard`（日英）
- 前の見直しは PJR-VXVM・PJR-QZ03・PJR-XFVY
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

| No  | 作業                             | 担当 | 状態 | メモ                                                              |
| --- | -------------------------------- | ---- | ---- | ----------------------------------------------------------------- |
| 1   | 対象を型・標準・CLI と照らす     | ARC  | done | コードと schema を読んで照らした。コマンドの実行はしていない      |
| 2   | 直し、確定してよいかの判断を書く | ARC  | done | 日英 3 件を直し、翻訳標準は変更なし。判断は「対象ごとの判断」参照 |

## 5. 対応結果

標準 4 件を specdojo-cli のコード・schema・検査と照らし、食い違い 8 件を日英とも直した。4 件とも確定を妨げる問題は残っていない。Schema 版管理標準だけ、未決の目印を残したまま確定するかの判断が要る。

### 5.1. 照らし方と確かめた範囲

- 確かめ方は、コード・schema・設定の読み取りと検索である。agent の環境ではスクリプトと CLI を実行できなかったため、コマンドを実際に流した確認はしていない。
- 実在を確かめたもの:
  - コマンド: `index build`・`index stale-translations`・`build --only index`・`build --only schedule --track --force`・`catalog validate`・`catalog scaffold`・`deliverable trash --local-id --dry-run`・`yaml-pages build`・`exec refresh`・`register add`・`register build`・`kata confirm`・`notice list`・`notice apply`・`doctor`・`update`・`devcontainer scaffold`。
  - `specdojo-docs-lint` のサブコマンドとオプション: `markdownlint`・`remark`・`yaml-schema --modeline`・`yaml-schema --schema --data`・`translation-structure --strict`。
  - 設定のキー: `kata_locale`・`output_locale`・`repos`・`base_path`・`catalog_path`・`execution_path`、`.specdojo/index-config.yaml` の `locales`、`.remarkrc.yaml` の `schemaRules` と `schemas`。
  - schema の項目: 共通と成果物の Frontmatter（`idRef` のパターン、`status` の値、`rulebook` の形、`relations`、`translated_from`、`unevaluatedProperties`）、`dct.schema.yaml` の `DocId` と `StrictDocId`、`sch-strategy.schema.yaml` の `initial_state.completed_deliverables`、`grade-result.schema.yaml` の `content_hash`・`line`・`anchor`、`notice.schema.yaml` の `versions`・`applies_when`・`steps`・`run`・`edit_config`・`manual`・`when`・`version`・`before_update`、登録項目の `item_type` の値。
  - 検査の中身: `translation-structure` が比べる 6 つの構造と用語の warning の条件、`based_on` の解決の順、`deliverable trash` の動き、`kata confirm` が `source_hash` を合わせる条件、modeline の無い YAML のエラー。
  - 参照先の文書と章の名前（リファレンス 4 件、ガイド 4 件、rulebook 2 件、記述標準 6 件）。
- 確かめていないもの: 文書サイトが `status` を冒頭に出す表示、`@specdojo/update` の計画と実行の動き（オプション名だけ確かめた）。
- 標準の章の名前は 60 件以上の型と標準から参照されているため、変えていない。

### 5.2. 直したこと

| 対象                 | 問題                                                                                                      | 直し                                                                                                   |
| -------------------- | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| ドキュメントメタ情報 | 生成処理として挙げた `specdojo scaffold` が無い                                                           | 実在する `specdojo catalog scaffold` に直した                                                          |
| ドキュメントメタ情報 | `yaml.schemas` に対応表を持たない決まりが、`devcontainer scaffold` が `yaml.schemas` を書く動きと食い違う | 「手で足さない」に改め、scaffold が書く設定はエディタ用で CLI 検証は読まないことを足した               |
| ドキュメントメタ情報 | `catalog validate` の `based_on` の検査が Markdown の Frontmatter しか読まないことが書かれていない        | 検査の範囲と、独立 YAML も同じ範囲で書くことを足した                                                   |
| ID・ファイル命名     | 「コロンを含む ID はクォートで囲む」を、実際の文書も CLI の生成物も守っていない                           | 囲んでも囲まなくてもよいと改め、CLI は囲まないことを書いた                                             |
| ID・ファイル命名     | 言語のフォールバック先が「既定言語」で、ドキュメントメタ情報標準と実装（`locales` の宣言順）より曖昧      | `locales` の宣言順で最初にその文書がある言語、と書いた                                                 |
| ID・ファイル命名     | 状態の例の `approved` が `status` の値に無い。`trash` の「絶対パス」がファイルシステムの絶対パスに読める  | `ready` に直した。リポジトリのルートを起点にしたパス（先頭が `/`）と書いた                             |
| Schema 版管理        | 本文構成の検査を `remark-md-content` と呼び、ドキュメントメタ情報標準の公開名と違う                       | `@specdojo/docs-lint/remark/md-content` と `@specdojo/docs-lint/remark/frontmatter-ajv2020` にそろえた |

- 英語版 3 件を同じ内容に直し、`translated_from` の `source_hash` と `date` を更新した。見出し・表・コードブロック・リンクの数は変えていない。
- 文書の `status`、`CHANGELOG.md`、保護された設定は変えていない。

### 5.3. 実際の文書が守っていない決まり

specdojo-cli の `docs/ja`・`docs/en` と、このリポジトリの `docs/ja` を検索した（`generated`・`execution` を除く）。

| 決まり                                         | 件数と例                                                                                                                                                 | どちらを直すか                           |
| ---------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| コロンを含む ID はクォートで囲む               | 囲まない ID の行を持つファイルが 3312 件、囲むファイルは 0 件（標準自身の記述例だけ）。例: この個票の `id: prj-0001:pjr-2fry-standards-review-documents` | 決まりを直した（上の表）。文書は変えない |
| 型の文書のファイル名は local-id と一致させる   | 違反 0 件                                                                                                                                                | 直しなし                                 |
| 型の文書の local-id は種別のサフィックスを持つ | 違反 0 件（`defaults/` の例外を除く）                                                                                                                    | 直しなし                                 |
| 成果物文書のファイル名は local-id を既定とする | 違反 0 件（登録簿の個票は対象から除いて数えた）                                                                                                          | 直しなし                                 |

### 5.4. 直さずに挙げる案

利用者の文書・schema・設定に影響するため、直していない。

| 案  | 内容                                                                                                                                                                     | 影響                                                                                                  | 推奨                                                      |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| P-1 | `gl.schema.yaml` の `required` に `status` が無い。ドキュメントメタ情報標準は独立 YAML の `id`・`type`・`status` を必須とする。同梱の用語集 8 件はすべて `status` を持つ | `required` に足すと、`status` の無い利用者の用語集が検査に落ちる（Schema 版管理標準では `v2` の変更） | 今は標準を正とし schema は変えない。`v2` を出すときに足す |
| P-2 | `catalog validate` が独立 YAML の `based_on` を検査しない                                                                                                                | 検査を足すと、範囲の外を書いた利用者の YAML が新しく落ちる                                            | 別の todo にし、足すときは移行のお知らせを付ける          |
| P-3 | specdojo-cli の `.remarkrc.yaml` に `docs/en/specdojo/standards/` の規則が無く、英語版の標準の Frontmatter（`translated_from` を含む）が schema で検査されない           | 規則を足すと、英語版の標準 16 件が検査の対象になる                                                    | 規則を足す。設定の変更のため別の todo にする              |
| P-4 | `deliverable trash` の説明文が、標準の章を番号（`9.1`）で指す。規約は章のタイトルで指すと定める                                                                          | 説明文の変更だけで、動きは変わらない                                                                  | 番号を外す。急がない                                      |

### 5.5. 対象ごとの判断

| 対象                          | 判断                   | 根拠                                                                                                                                                                                |
| ----------------------------- | ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `document-metadata-standard`  | 確定してよい           | 食い違い 3 件を直した。必須（`成果物の必須項目`）と任意（`成果物の任意項目`）が分かれ、禁止事項の表で判定できる。P-1・P-2 は検査の側の不足で、決まりは変わらない                    |
| `id-and-file-naming-standard` | 確定してよい           | 食い違い 4 件を直した。命名の決まりは実際の文書で違反 0 件。必須（型の文書）と推奨（成果物文書のファイル名）が書き分けてある                                                        |
| `schema-versioning-standard`  | 条件付きで確定してよい | 書いてある決まりは実装と合う。`運用・見直しルール` に `_UNDECIDED_` が 1 つ（3 項目）残る。`v2` を出すまで決めないと標準自身が定めているため、残したまま確定するかを indie が決める |
| `translation-standard`        | 確定してよい           | 変更なし。`変えない構造と検査` の表が `translation-structure` の実装と 1 項目ずつ合い、強さの表で必須と任意を判定できる。参照する用語集は検査の既定の用語集と同じ                   |

- 直した後は、4 件どうしと `.github/instructions/markdown.instructions.md` の間に食い違いは見つかっていない（`title` を書かない、目印の斜体、必須の 3 項目、章をタイトルで指す）。
- 判断は読み取りによる。親の検証（lint と文書のテスト）の結果を見てから確定する。

### 5.6. CHANGELOG に書く事項

- 区分「修正」: 「ドキュメントメタ情報標準・ID およびファイル命名標準・Schema 版管理標準を、CLI の動きに合わせて直しました。コロンを含む ID をクォートで囲む決まりをやめ、囲んでも囲まなくてもよいとしました。成果物カタログの雛形の生成処理を `specdojo catalog scaffold` に、言語のフォールバック先を `locales` の宣言順に、検査のプラグイン名を `@specdojo/docs-lint` の公開名に直しました。`catalog validate` が `based_on` を検査するのは Markdown だけであることと、`devcontainer scaffold` が書く `yaml.schemas` はエディタ用であることを書き足しました。」
- 移行の注意は要らない。決まりを緩める変更と、説明の訂正だけである。

### 5.7. 残課題

- P-1〜P-4 の扱いと、Schema 版管理標準を `_UNDECIDED_` を残したまま確定するかの判断。
- `translation-structure` は親の検証の一覧に無い。英語版 3 件は、`source_hash` を `sha256sum` の値に合わせ、構造を変えていないことを目で確かめただけである。確定の前に `npx specdojo-docs-lint translation-structure` を英語版 3 件に流すとよい。
- 作業用のファイル `tmp/pjr-2fry/scan.mjs` が作業ツリーに残っている（削除のコマンドが許可されなかった）。`tmp/` は commit の対象外である。

## 6. 関連ドキュメント

- 対象: [[specdojo:document-metadata-standard|ドキュメントメタ情報標準]]、[[specdojo:id-and-file-naming-standard|ドキュメントIDおよびファイル命名標準]]、[[specdojo:schema-versioning-standard|Schema 版管理標準]]、[[specdojo:translation-standard|翻訳標準]]
- 前の見直し: [[prj-0001:pjr-vxvm-standards-review-fixes|PJR-VXVM]]、[[prj-0001:pjr-qz03-based-on-range-standard|PJR-QZ03]]、[[prj-0001:pjr-xfvy-stable-contracts-before-v020|PJR-XFVY]]
- 照らした文書: [[specdojo:specdojo-config-reference|SpecDojo設定リファレンス]]、[[specdojo:command-reference-deliverables|CLIコマンドリファレンス（成果物と計画）]]、[[specdojo:command-reference-setup|CLIコマンドリファレンス（導入と設定）]]、[[specdojo:record-event-versioning-guide|記録のイベントの版と移行ガイド]]
