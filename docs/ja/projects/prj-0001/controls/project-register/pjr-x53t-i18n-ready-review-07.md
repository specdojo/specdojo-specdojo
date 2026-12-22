---
specdojo:
  id: prj-0001:pjr-x53t-i18n-ready-review-07
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-22T16:29:15Z"
  completed_at: "2026-12-22T20:27:13Z"
  conclusion: 第 07 組の英語版を Codex が原文と突き合わせて直し、feature/v0.20.0-i18n に入った。
  derived_from:
    - PJR-CYHR
---

# PJR-X53T ready の英語版を別の種類の agent がレビューする（第 7 組／12）

## 1. 概要

claude が訳した第 7 組の 14 件を、codex が原文との照合と英語だけの通読で確かめて直す

## 2. 入力

- レビューの手順は PJR-480W の対応結果の「全件に使うレビュー手順案」による
- 2026-12-23 に indie が、訳した agent と別の種類の agent によるレビューを提案した

## 3. 完了条件

第 7 組の英訳（同じ番号の「英訳する」の項目）が cli の `feature/v0.20.0-i18n` に入った後に行う。原文は `cli:docs/ja/` の同じパス。

- 次の 14 件の全文を、原文と 1 文ずつ（表はセルごと、図・コードは訳した行ごとに）照合し、主体・動作・強さ・条件・例外・数値・範囲の食い違いと、抜け・足しすぎを直してある。
  - `cli:docs/en/specdojo/recipes/cdfd-overview-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/cdfd-overview-rulebook.md`
  - `cli:docs/en/specdojo/samples/cdfd-overview-sample.md`
  - `cli:docs/en/specdojo/templates/cdfd-overview-template.md`
  - `cli:docs/en/specdojo/rulebooks/cdt-rulebook.md`
  - `cli:docs/en/specdojo/samples/cdt-sample.md`
  - `cli:docs/en/specdojo/recipes/cpd-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/cpd-rulebook.md`
  - `cli:docs/en/specdojo/samples/cpd-sample.md`
  - `cli:docs/en/specdojo/templates/cpd-template.md`
  - `cli:docs/en/specdojo/recipes/cxd-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/cxd-rulebook.md`
  - `cli:docs/en/specdojo/samples/cxd-sample.md`
  - `cli:docs/en/specdojo/templates/cxd-template.md`
- 原文を見ずに全文を英語だけで読み、意味が取れない・取り違える箇所を直し、直した差分を原文と照合し直してある。
- 日本語が残っていない。名前を挙げている章が、英語版のある参照先の見出しと同じである。訳語が用語集と翻訳標準に合っている。
- 意味・強さ・範囲の誤りは、原文・直す前・直した訳を対応結果の表に書く。読みやすさだけの直しは、文書ごとの件数だけでよい。
- 2 件以上の文書にある同じ種類の誤りは、翻訳標準か用語集に足す決まりの案として書く。原文の側の誤りや食い違いは、直さずに一覧に書く。
- 日本語の原文・用語集・翻訳標準・`CHANGELOG.md`・保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない。
- 整形・lint と、構造の検査（`cli:tests/docs/specdojo/translations.test.ts`、CLI が動かなければ親の検証に任せる）が通る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                                 | 担当         | 状態 | メモ                                                                              |
| --- | ------------------------------------ | ------------ | ---- | --------------------------------------------------------------------------------- |
| 1   | 14 件の全文を原文と照合              | DEV（codex） | done | 文・表のセル・翻訳された図とコードの行を照合                                      |
| 2   | 英語だけで通読し、修正を原文と再照合 | DEV（codex） | done | 意味・範囲 7 件、用語 2 件、読みやすさ 3 件を修正                                 |
| 3   | 章参照・用語・日本語残存を確認       | DEV（codex） | done | 英語版がない参照先と原文側の論点は §5.4・§5.5 に記録                              |
| 4   | 整形と適用される検査                 | DEV（codex） | done | Prettier・カタログ検証を実施。lint と翻訳構造テストは親 runner の指定検証へ委ねる |

## 5. 対応結果

### 5.1. レビュー範囲

PJR-480W の「全件に使うレビュー手順案」に従い、claude が訳した第 7 組を codex がレビューした。CLI の開始 HEAD は `441b486`、第 7 組の翻訳コミット `2d6cd36` はその祖先であり、開始 HEAD は `feature/v0.20.0-i18n` に含まれる。runner が用意した作業ツリーを使い、ブランチは切り替えていない。

以下の 14 件を冒頭から末尾まで原文と照合し、英語だけの通読と、修正箇所の原文への再照合を行った。表はセルごと、図・コードは翻訳行ごとに確認した。用語は `gl-kata.yaml`・`gl-common.yaml`・`gl-sample.yaml` と翻訳標準を参照した。

| 対象（`cli:docs/en/specdojo/` からの相対パス） | 照合範囲                    | 意味・範囲 | 用語 | 読みやすさのみ |
| ---------------------------------------------- | --------------------------- | ---------- | ---- | -------------- |
| `recipes/cdfd-overview-recipe.md`              | 全文・表                    | 0          | 0    | 0              |
| `rulebooks/cdfd-overview-rulebook.md`          | 全文・表                    | 0          | 1    | 0              |
| `samples/cdfd-overview-sample.md`              | 全文・表・D2 2 図           | 0          | 0    | 1              |
| `templates/cdfd-overview-template.md`          | 全文・コメント・表・D2 2 図 | 1          | 0    | 0              |
| `rulebooks/cdt-rulebook.md`                    | 全文・表                    | 0          | 1    | 0              |
| `samples/cdt-sample.md`                        | 全文・表                    | 1          | 0    | 0              |
| `recipes/cpd-recipe.md`                        | 全文・表                    | 1          | 0    | 0              |
| `rulebooks/cpd-rulebook.md`                    | 全文・表                    | 1          | 0    | 0              |
| `samples/cpd-sample.md`                        | 全文・表・Mermaid           | 1          | 0    | 0              |
| `templates/cpd-template.md`                    | 全文・コメント・表・Mermaid | 0          | 0    | 1              |
| `recipes/cxd-recipe.md`                        | 全文・表                    | 1          | 0    | 1              |
| `rulebooks/cxd-rulebook.md`                    | 全文・表・Mermaid           | 0          | 0    | 0              |
| `samples/cxd-sample.md`                        | 全文・表・Mermaid           | 1          | 0    | 0              |
| `templates/cxd-template.md`                    | 全文・コメント・表・Mermaid | 0          | 0    | 0              |

修正不要の 3 件にも、主体・動作・強さ・条件・例外・数値・範囲の食い違いは見つからなかった。必須・禁止の強さを変える修正はない。文書 ID、参照先、図の構造、数値、原文の版情報を保持し、英語版の `status` は `draft` のままとした。

### 5.2. 意味・範囲・用語の修正対比

次の表はレビューで見つけた修正箇所の記録であり、用語の正本ではない。パスは前表と同じ基点。

| 文書・箇所                                        | 原文                                                 | 直す前の訳                                                                                                          | 直した訳                                                                                                                       | 種類・理由                                                    |
| ------------------------------------------------- | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------- |
| `templates/cdfd-overview-template.md` §6 コメント | 6.1 の ID の欄と 6.2 を書く                          | write the ID column of 6.1 and 6.2                                                                                  | fill in the ID column in section 6.1 and write section 6.2                                                                     | 範囲: 6.2 は ID 欄だけでなく節全体を指す                      |
| `samples/cdt-sample.md` §3.2                      | 発注点を設定する対象                                 | A reorder point is set for it.                                                                                      | It is a product for which a reorder point is to be set.                                                                        | 意味: 設定対象と設定済みを区別。§3.2.2 の未設定時の条件も保持 |
| `recipes/cpd-recipe.md` §4.2                      | 上位図の外側の要素を内側へ移しやすい                 | move elements outside the higher-level diagram to the inside                                                        | move elements shown outside the boundary in the higher-level diagram inside the boundary                                       | 範囲: 図そのものの外側でなく、図の境界外を指す                |
| `rulebooks/cpd-rulebook.md` §6.2                  | 上位図で対象外のストア・他コンテナは境界外に置きます | Place the stores and other containers that are outside the target in the higher-level diagram outside the boundary. | Place stores and other containers outside the boundary when the higher-level diagram places them outside the target container. | 範囲: 上位図での対象コンテナの内外に従う条件を明確化          |
| `samples/cpd-sample.md` §3.2                      | 商品指定・数量                                       | Product specification and quantity                                                                                  | Specified product and quantity                                                                                                 | 意味: 商品の仕様書ではなく、入力で指定した商品                |
| `recipes/cxd-recipe.md` §3 手順1                  | 対象システムの責務と委譲先を最初に対にする           | pair the responsibilities of the target system with what it delegates                                               | define together the responsibilities of the target system and the parties to which other responsibilities are delegated        | 意味: 委譲する内容だけでなく、委譲先を決める                  |
| `samples/cxd-sample.md` §3.4 `REL-03`             | 商品情報の取得、販売実績の送信と受付応答             | Retrieval of product information, sending of sales results and the acceptance response                              | Retrieval of product information, sending of sales results, and receipt of the acceptance response                             | 動作: CLI が受付応答も送信するという読みを解消                |
| `rulebooks/cdfd-overview-rulebook.md` §6.10       | 全項目が合格することを完成条件とします               | The completion condition is that all items pass.                                                                    | The done criteria require all items to pass.                                                                                   | 用語: 成果物の完成条件を業務プロセスの完了条件と区別          |
| `rulebooks/cdt-rulebook.md` §1                    | 完成条件                                             | Completion condition                                                                                                | Done criteria                                                                                                                  | 用語: 同上。必須条件の内容と強さは維持                        |

読みやすさだけの修正は §5.1 の件数に記録した。修正後も原文の条件・例外・責務を増減していない。

### 5.3. 共通ルールの追加案

翻訳標準への追加案（標準・用語集は編集していない）:

- CPD recipe と rulebook に共通する「上位図の内側・外側」は、図に描かれた対象コンテナの境界の内外であることを明示する。図のキャンバスの内外と読める表現を避ける。
- CDFD overview rulebook と CDT rulebook の「完成条件」は、翻訳標準 §3 の「完了条件」と同様に、成果物なら `done criteria`、業務プロセスなら `completion condition` を使うと追記する。

### 5.4. 章参照と未翻訳の参照先

同一文書・対象間の章名は英語の見出しと一致する。CPD sample が参照する英語版 Project Overview の `Necessity`・`Guiding principles`・`Expected benefits`、CPD rulebook の `Position in the documentation and term definitions` も確認した。参照名の修正は不要だった。

対象の wikilink が参照するが、開始時点で英語版がない文書は以下。英訳が追加されたときに、とくに CDFD の記法ルールの章名を再照合する。テンプレート内の仮の ID と未同梱の架空契約は、実在する未翻訳文書とは分けて扱った。

- CDFD 系: [[specdojo:cdfd-d2-rulebook|D2 を用いた概念データフロー図（全体概要） 作成ルール]]、[[specdojo:cdfd-mermaid-rulebook|Mermaid を用いた概念データフロー図（全体概要） 作成ルール]]、[[specdojo:cdfd-mermaid-sequence-rulebook|Mermaid を用いたプロセスグループ別・ユースケース別概念データフロー図（シーケンス図） 作成ルール]]、[[specdojo:cdfd-uc-rulebook|概念データフロー図（ユースケース別）作成ルール]]、[[specdojo:stsd-rulebook|ステータス定義（Status Definition: STSD）作成ルール]]、[[specdojo:mip-index-rulebook|移行計画 作成ルール]]、[[specdojo:dmd-rulebook|データ移行設計 作成ルール]]。
- C4 系の記法: [[specdojo:cpd-mermaid-rulebook|Mermaid を用いたC4コンポーネント図 作成ルール]]、[[specdojo:cxd-mermaid-rulebook|Mermaid を用いたC4コンテキスト図 作成ルール]]。
- 共通標準: [[specdojo:document-metadata-standard|ドキュメントメタ情報標準]]、[[specdojo:id-and-file-naming-standard|Standard 記述標準]]。
- 完成例の参照: `specdojo:bdd-sample`、`specdojo:gl-sample`、[[specdojo:clis-sample|駄菓子屋きぬや 販売管理 CLI 仕様]]、[[specdojo:cnd-sample|駄菓子屋きぬや 販売管理システム C4コンテナ図]]、`specdojo:ifx-cmd-sample`、[[specdojo:uis-sample|駄菓子屋きぬや 販売登録画面 画面仕様]]。用語集の YAML は翻訳標準に従って日本語版の `englishName` を参照した。

### 5.5. 原文側の論点と変更しなかった判断

| 箇所                                           | 論点・判断                                                                                                      | 次のアクション                                                     |
| ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| CDT sample §2.2 と `gl-sample.yaml` の取扱区分 | sample は継続補充・期間限定・試験導入の方針、用語集の定義は販売・処分などの可否を指す。訳は原文の定義を保持した | 統括で原文と用語集の範囲を照合し、定義を揃える必要があるか判断する |
| CPD sample §3.2 と §1・§4.1                    | 分割理由は「未印字だけ」を引き継ぐと書く一方、他節では結果不明の引き継ぎも求める。英訳で一方に統一しなかった    | 統括で「未印字だけ」の範囲を明確にする必要があるか判断する         |
| CDT sample §3.4                                | 原文の命名規約が「短い日本語名」を指定するため、英訳にも Japanese を残した。日本語の文章の残存ではない          | 変更不要。現地化を求める場合は先に原文の規約を判断する             |
| CDFD template の D2 プレースホルダ行           | 日本語を含まない行の `〜` は翻訳標準 §6 に従い保持した                                                          | 変更不要。コード内の識別子・目印を翻訳しない                       |

### 5.6. 検証と申し送り

Prettier で変更した英語 11 件と本個票を整形し、カタログを検証した（終了コード 0）。外部プロダクト文書を見つけられない警告と、rulebook に宣言されていない同梱 sample の警告が出たが、本タスクの変更範囲ではない。日本語残存の検索と差分検査も実施した。lint と `cli:tests/docs/specdojo/translations.test.ts` を含む構造検査は、親 runner が指定された検証で実行するため重複して起動していない。全件テストとサイトビルドは executor の検証報告に含めない。

reporter は §5.1 のレビュー範囲、§5.2 の修正対比、§5.3 の追加案、§5.4 の未翻訳参照先、§5.5 の原文側の論点を result に反映する。翻訳の修正に未解決事項はない。原文側の論点と未翻訳参照先の再照合は統括に引き継ぐ。本タスクでは日本語の原文・用語集・翻訳標準・CHANGELOG・設定・登録簿の状態・result を変更していない。

## 6. 関連ドキュメント

- [[prj-0001:pjr-480w-i18n-cross-agent-review|PJR-480W: 全件に使うレビュー手順案]]
- [[specdojo:translation-standard|翻訳標準]]
- [[gl-kata|用語集（型の記述）]]
- [[gl-common|用語集（共通）]]
- [[specdojo:gl-sample|完成例の用語集]]
