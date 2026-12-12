---
specdojo:
  id: prj-0001:pjr-bq8p-rulebook-form-business
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-12T16:59:30Z"
  completed_at: "2026-12-12T17:20:54Z"
  conclusion: 対象の rulebook を標準の章の名前・推奨 Frontmatter 項目の表・禁止事項の表にそろえた（cli feature/kata）
  derived_from:
    - PJR-5W18
  depends_on:
    - PJR-4TTG
  commit_type: docs
---

# PJR-BQ8P rulebook の章の形をそろえる（業務仕様の 14 件）

## 1. 概要

rulebook-authoring-standard の章の名前・推奨 Frontmatter 項目の表・禁止事項の表に合わせて、業務仕様の rulebook 14 件を書き換える（中身は変えない）

## 2. 入力

- 対象（各 docs/ja/specdojo/rulebooks/`<name>-rulebook.md`）: bds・bes-index・bes・bps・br・ccd-mermaid・cdr・cdt・clis・gl・mm・sf-index・sf・uis
- 手本は PJR-4TTG で書き換えた bac・bdd・cdfd-d2 の rulebook。統合先は cli の feature/kata

## 3. 完了条件

- 入力に挙げた rulebook をすべて、rulebook-authoring-standard の「章の名前」「推奨 Frontmatter 項目の章の形」「禁止事項の章の形」に合わせて書き換えている。形は PJR-4TTG の手本（bac・bdd・cdfd-d2 の rulebook）にそろえる。
- 中身は変えない。値・関係・禁止の内容は既存の記述から移すだけとし、禁止事項の「理由」の列は既存の記述から起こす。既存の記述に理由が無く起こせない行は、理由を推測で書かず、行と事情を個票の対応結果に列挙する。既存の記述と schema の食い違いは直さずに対応結果に記録する。
- 推奨 Frontmatter 項目の章が無い rulebook は章を足さず、名前を対応結果に列挙する。記法の型は表を置かず 1 文にし、独立 YAML の型は固有の必須キーを表に残す。
- 章の名前を変えた場合は、同じ rulebook の中でその章を名前で参照する箇所も合わせる。ほかの文書がその章を名前で参照していれば、変えずに対応結果に列挙する。
- 入力に挙げた rulebook 以外のファイルは変えない。
- `npm run lint:md`・`npm run lint:fm` と親の検証が通っている。`npm run validate:schema` はオーケストレーターが流して確かめる。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作って区分と行の文案を書く。利用者への影響が無ければ『なし』と書く。

## 4. 作業内容

| No  | 作業                                   | 担当                  | 状態 | メモ                                                                                                                                                    |
| --- | -------------------------------------- | --------------------- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 入力の rulebook を標準の形に書き換える | DEV                   | done | 14 件を cli の `docs/ja/specdojo/rulebooks/` で書き換え、prettier で整形した                                                                            |
| 2   | 差分と検査での確かめと close           | specdojo-orchestrator | done | 形の機械的な照合（章の名前・表の列・箇条書きの残り）、対象外のファイルの変更なし、validate:schema・lint:fm・markdownlint の通過を確かめた（2026-12-13） |

## 5. 対応結果

### 5.1. 実施内容

- 対象 14 件（bds・bes-index・bes・bps・br・ccd-mermaid・cdr・cdt・clis・gl・mm・sf-index・sf・uis）を、cli の `docs/ja/specdojo/rulebooks/` で標準の形に書き換えた。手本は bac・bdd・cdfd-d2。
- 章の名前: 14 件とも `位置づけ`（または `位置づけと用語定義`）・`本文要件`・`推奨 Frontmatter 項目` が既に標準どおりで、名前の変更は無かった。同じ rulebook 内の章参照の修正も無い。ほかの文書への影響も無い。
- 推奨 Frontmatter 項目: 箇条書きや「項目・必須・値」の表だった 13 件を、冒頭 1 文（共通項目は メタ情報標準 と schema を正本とする）と「項目・値・必須・説明」の表に直した。表の行は `type` の値、`rulebook` の ID、任意の項目（`part_of`・`based_on`・`supersedes`）に絞り、`id`・`status` の行は外した（`id` の規則は `ファイル命名・ID規則` にある）。bes-index は `必須` 列に `推奨`・`条件付き` を残した。
- `cdr`: 表に `applyTo` の行（必須）を残した。型固有の必須項目で、既存の表にあったため。`specdojo.id` の行は `ファイル命名・ID規則` と重複するため外した。
- `gl`（独立 YAML）: ルートに置く旨を 1 文で示し、同じ列の表に固有の必須キー（`id`・`title`・`locale`・`status`）を残した。
- 禁止事項: 箇条書きだった bps・br・ccd-mermaid・cdt・gl・mm・sf を「禁止事項・理由」の表にした。列名が `禁止する記述` などだった bds・bes-index・bes・clis・uis は列名を `禁止事項` にした。cdr・sf-index は既に標準の形。
- 理由の列は既存の記述（全体方針・位置づけ・記述ガイド・悪い例）から起こした。ccd-mermaid の「実装・技術的要素」は 1 行を 2 行に、cdt の「判断できない説明」と「責務の混同」はそれぞれ 2 行に分けた（理由が別のため）。内容は変えていない。

### 5.2. 推奨 Frontmatter 項目の章が無い rulebook（章は足していない）

- mm（議事録）。章の構成は 全体方針・位置づけ・ファイル命名・ID規則・本文要件・記述ガイド・禁止事項。

### 5.3. 理由が書けなかった禁止事項の行（理由の列は `-`）

既存の記述に理由が無く、推測で書かなかった。

- bps: 「処理ステップを画面のクリック順、CLI コマンド列、API 呼び出し順、クラスや関数の呼び出し順として記載する」
- bps: 「物理テーブル、物理カラム、SQL、詳細 API 項目、実装クラス、ログ文言を記載する」
- br: 「複数の BR に同じ規則を複写する（独立した判断は責務を分け、文書 ID で参照する）」
- br: 「不明な既定値、欠損時の順位、例外時の継続可否を推測で確定する。未決事項を通常の判定例の期待値として扱う」
- ccd-mermaid: 「`created_at`・`is_deleted` 等のシステム管理カラムを書く、DTO をクラス化する」
- ccd-mermaid: 「親子・参照で多重度を省略する、継承へ多重度を付ける」
- ccd-mermaid: 「`親 <|-- 子` の向きを誤る、3 階層以上の継承にする」
- cdt: 「根拠のない値数の目安を分類種別・管理方式の必須条件にする」
- mm: 「設計や実装の詳細（コード、設定値の一覧）を本文に転記する」

### 5.4. 既存の記述と schema の食い違い

- 見つけていない（schema との照合は行っていない。`validate:schema` はオーケストレーターが流す）。

### 5.5. ほかの文書の章参照

- 章の名前を変えていないため、ほかの文書で変えずに残した参照は無い。

### 5.6. 検証

- `npx prettier --write` で 14 件を整形した。
- `npm run lint:md`・`npm run lint:fm` と親の検証は親の runner が流す。`npm run validate:schema` はオーケストレーターが流す。

### 5.7. CHANGELOG に書く事項

- なし（rulebook の章の形の整理で、利用者への影響は無い）。`CHANGELOG.md` は変えていない。

## 6. 関連ドキュメント

- [[specdojo:rulebook-authoring-standard|Rulebook 記述標準]]
- [[specdojo:bac-rulebook|業務受入条件 作成ルール]]
- [[specdojo:bdd-rulebook|業務データ辞書 作成ルール]]
- [[specdojo:cdfd-d2-rulebook|D2 を用いた概念データフロー図（全体概要） 作成ルール]]
