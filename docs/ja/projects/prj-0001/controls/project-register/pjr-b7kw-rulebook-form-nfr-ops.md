---
specdojo:
  id: prj-0001:pjr-b7kw-rulebook-form-nfr-ops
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
  registered_at: "2026-12-12T17:00:21Z"
  completed_at: "2026-12-12T17:57:05Z"
  conclusion: 対象の rulebook を標準の章の名前・推奨 Frontmatter 項目の表・禁止事項の表にそろえた（cli feature/kata）。置き場の判断が要る残りは後続の todo で扱う
  derived_from:
    - PJR-5W18
  depends_on:
    - PJR-4TTG
  commit_type: docs
---

# PJR-B7KW rulebook の章の形をそろえる（非機能・運用の 15 件）

## 1. 概要

rulebook-authoring-standard の章の名前・推奨 Frontmatter 項目の表・禁止事項の表に合わせて、非機能・運用の rulebook 15 件を書き換える（中身は変えない）

## 2. 入力

- 対象（各 docs/ja/specdojo/rulebooks/`<name>-rulebook.md`）: nfr-availability・nfr-index・nfr-integrity・nfr-maintainability・nfr-operations・nfr-performance・nfr-reliability・nfr-security-safety・nfr-usability・opd-index・opd・opr-index・opr・otp-index・otp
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
| 1   | 入力の rulebook を標準の形に書き換える | DEV                   | done | 15 件を書き換え、整形は `npx prettier --write` で実施                                                                                                               |
| 2   | 差分と検査での確かめと close           | specdojo-orchestrator | done | 形の機械的な照合、対象外のファイルの変更なし、validate:schema・lint:fm・markdownlint の通過を確かめた（2026-12-13）。章の中の置き場の判断が要る残りは後続の todo へ |

## 5. 対応結果

### 5.1. 実施内容

対象は cli の `docs/ja/specdojo/rulebooks/` にある 15 件（統合先は `feature/kata`）。

- 推奨 Frontmatter 項目の章を、共通項目は標準を正本とする 1 文と「項目・値・必須・説明」の表に書き換えた。表の行は `type` の値・`rulebook` の ID・任意項目（`part_of`・`based_on`）の 3 種類に限った。
- 15 件すべてに推奨 Frontmatter 項目の章があり、章を足した rulebook はない。
- 章の名前を `本文構成（標準テンプレ）` から `本文要件` へ変えたのは nfr-integrity・nfr-reliability・opd-index・opd・opr-index の 5 件。同じ rulebook 内で章名を指す箇所（nfr-integrity・nfr-reliability の未決の注記、opd-index・opd・opr-index の「本文構成と記述ガイド」）も合わせた。
- opr の推奨 Frontmatter 項目の 4.1・4.2 の小節を、1 つの表に統合した。otp-index の禁止事項の表の列名を `禁止パターン` から `禁止事項` に直した。otp-index の Frontmatter 記述例のコードブロックは残した。
- 禁止事項の表は 15 件とも「禁止事項・理由」の 2 列で、既存の理由を移すだけで足りた。理由を起こせない行はない。
- 位置づけの章の名前は 15 件とも `位置づけ` または `位置づけと用語定義` で、変更していない。
- 表の `必須` は、`type`・`rulebook` を ○、`part_of`・`based_on` を 任意 とした。既存の文は「〜とする」「〜を置く」と書いていたが、標準が行を任意の項目としているため。必須とすべきだと判断する場合は直す必要がある。
- 既存の `specdojo.id` の指定（nfr-availability の `nfr-availability` など）は、ファイル命名・ID規則の章に同じ内容があるため、表に行を立てなかった。
- 既存の記述と schema の食い違いは確認していない。

### 5.2. 他文書の章名参照（変更していない）

- `docs/ja/specdojo/standards/sample-authoring-standard.md` の 114 行目が、対応 rulebook の `本文構成（標準テンプレ）` に従うと書いている。今回の 5 件は `本文要件` に変わったため、別の項目で直す必要がある。
- `rulebook-authoring-standard.md` の 27 行目と 100 行目の `本文構成（標準テンプレ）` は、例または禁止する名前の例示であり、章の参照ではないので直さない。

### 5.3. CHANGELOG に書く事項

- 区分: なし
- 利用者への影響は無い（rulebook の章の名前と表の形だけを直し、規則の内容は変えていない）。

## 6. 関連ドキュメント

- [[specdojo:rulebook-authoring-standard]]
- [[specdojo:document-metadata-standard]]
