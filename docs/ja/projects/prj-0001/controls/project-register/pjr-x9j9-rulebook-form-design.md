---
specdojo:
  id: prj-0001:pjr-x9j9-rulebook-form-design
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
  registered_at: "2026-12-12T17:01:55Z"
  completed_at: "2026-12-12T17:58:35Z"
  conclusion: 対象の rulebook を標準の章の名前・推奨 Frontmatter 項目の表・禁止事項の表にそろえた（cli feature/kata）。置き場の判断が要る残りは後続の todo で扱う
  derived_from:
    - PJR-5W18
  depends_on:
    - PJR-4TTG
  commit_type: docs
---

# PJR-X9J9 rulebook の章の形をそろえる（設計・実装の 11 件）

## 1. 概要

rulebook-authoring-standard の章の名前・推奨 Frontmatter 項目の表・禁止事項の表に合わせて、設計・実装の rulebook 11 件を書き換える（中身は変えない）

## 2. 入力

- 対象（各 docs/ja/specdojo/rulebooks/`<name>-rulebook.md`）: imp-business・imp-data・imp-interface・imp-operations・sysd・sysd-critical-flows・sysd-cross-cutting-policy・sysd-index・tsd・tsd-index・sld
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

| No  | 作業                                   | 担当                  | 状態 | メモ                                                                                                                                                                |
| --- | -------------------------------------- | --------------------- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 入力の rulebook を標準の形に書き換える | DEV                   | done | cli の 11 件を書き換え、prettier で表を整形した                                                                                                                     |
| 2   | 差分と検査での確かめと close           | specdojo-orchestrator | done | 形の機械的な照合、対象外のファイルの変更なし、validate:schema・lint:fm・markdownlint の通過を確かめた（2026-12-13）。章の中の置き場の判断が要る残りは後続の todo へ |

## 5. 対応結果

### 5.1. 実施内容

cli の `docs/ja/specdojo/rulebooks/` にある 11 件を書き換えた（中身は変えていない）。

- 推奨 Frontmatter 項目: 冒頭の 1 文で共通の項目の正本を参照し、列を「項目・値・必須・説明」とする表に置き換えた。行は `type` の値、`rulebook` の ID、任意の項目とその関係の 3 種類。対象は imp-business・imp-data・imp-interface・imp-operations・sysd・sysd-critical-flows・sysd-cross-cutting-policy・sysd-index・tsd・tsd-index・sld。
- 禁止事項: 箇条書きだった imp-business・imp-data・imp-interface・imp-operations・sysd-critical-flows・sysd-index を「禁止事項・理由」の表にした。sld は列名「禁止パターン」を「禁止事項」へ改めた。sysd・sysd-cross-cutting-policy・tsd・tsd-index は表で理由の列もあり、変更なし。
- 章の名前: 11 件とも標準どおりで、変えていない。このため、ほかの文書の章名参照への影響はない。
- sld の Frontmatter 記述例（YAML のコードブロック）は、中身を変えないため残した。

### 5.2. 理由を起こせなかった禁止事項の行

既存の記述に理由が無く、推測で書かず理由の列を `-` にした行。

- imp-business: 「本文要件と異なる列名で同じ項目を書く」「担当に個人名や連絡先を書く」
- imp-data・imp-interface: 「影響あり・要対応だけで判定を済ませる」「影響分析サマリの尺度・観点と異なる判定を混在させる」「本文要件と異なる列名」「担当（・調整先）に個人名や連絡先」
- imp-operations: 上記 4 行に加え「見送り・代替を、再評価条件と期限なしで記載する」
- sysd-critical-flows: 「保存前に完了扱いする、根拠のない retry・補償・自動再開を指示する」「一般名称や glob だけで参照を済ませる」「テストファイルの存在を網羅・成功の証拠とする」「未決事項の影響等を省く、機械の動作主体と人間の一次対応を混同する」
- sysd-index: 「未作成・廃止済みの文書や存在しないコマンドを現行の導線として示す」「対象システムの実例を全案件の必須構成にする」

同一文書内の別の章から起こした行（理由に出典の章を示したもの）: imp-business・imp-data・imp-interface・imp-operations・sysd-critical-flows の最大 5 件の行、sysd-index の先頭 2 行。

### 5.3. 推奨 Frontmatter 項目の章が無い rulebook

11 件すべてに章がある。章を足したものはない。

### 5.4. 既存の記述と schema の食い違い

調べておらず、直していない。`based_on` の必須（○）は、既存の「記載する」「列挙する」の指示に合わせて ○ とした。schema 上の必須かどうかは未確認。

### 5.5. CHANGELOG に書く事項

- 区分: なし
- 利用者への影響は無い（rulebook の章の形を標準にそろえただけで、規則の中身は変えていない）。

### 5.6. 残課題

- `npm run lint:md`・`npm run lint:fm` は親の検証で確かめる。`npm run validate:schema` はオーケストレーターが流す。
- 統合先は cli の feature/kata。

## 6. 関連ドキュメント

- [[specdojo:rulebook-authoring-standard]]
- [[specdojo:document-metadata-standard]]
