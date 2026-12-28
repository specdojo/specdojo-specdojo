---
specdojo:
  id: prj-0001:pjr-hmpa-opr-index-template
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
  registered_at: "2026-12-28T07:17:45Z"
  due_on: "2026-12-30"
  completed_at: "2026-12-28T11:03:54Z"
  conclusion: 運用手順の入口（opr-index）用の template を、日本語版と英語版で作り、rulebook の宣言を合わせた。0.23.0 に入る。
  derived_from:
    - PJR-BDKR
---

# PJR-HMPA 運用手順書の入口（opr-index）用の template を作る

## 1. 概要

分冊用の opr-template は章の構成が合わず、入口の文書には使えない。書き始めの形をそろえるため、opr-index 用の template を新しく作る。

## 2. 入力

- 利用者の決定（2026-12-28）。入口用の template を新しく作る。`opr-template` を兼用に直す案と、`not-needed` のままにする案は採らない
- 同じ日の決定で、影響調査の 4 種の template は今の宣言のままとする（`imp-operations` だけ `not-needed`）。この項目では変えない
- 入れる版は 0.23.0

## 3. 完了条件

- `cli:docs/ja/specdojo/templates/opr-index-template.md` があり、章の構成が `opr-index` の rulebook と sample に合っている。ほかの入口用の template（`*-index-template`）と書き方がそろっている
- `opr-index` の rulebook の `template` の宣言と、template を不要と書いてある本文の文が、新しい template に合っている。recipe の宣言は変えない
- `opr-template` と影響調査の型は変えていない
- 英語版を作り、翻訳元のハッシュと、成果物リファレンスの型の列も合わせてある
- `CHANGELOG.md`・保護された設定・ほかの文書の `status` は変えない。対応結果に「CHANGELOG に書く事項」を書く。検査は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                                                                          | 担当 | 状態 | メモ                                            |
| --- | ----------------------------------------------------------------------------- | ---- | ---- | ----------------------------------------------- |
| 1   | `opr-index` 用の template（日本語版）を作る                                   | ARC  | done | rulebook の本文要件と sample の 12 章に合わせた |
| 2   | `opr-index` の rulebook の `template` の宣言と、template を不要とする文を直す | ARC  | done | recipe の宣言は変えていない                     |
| 3   | 英語版の template を作り、英語版の rulebook を合わせる                        | ARC  | done | 翻訳元のハッシュも合わせた                      |
| 4   | 成果物リファレンス（日本語版・英語版）の型の列に template を足す              | ARC  | done | 英語版の翻訳元のハッシュも合わせた              |

## 5. 対応結果

- `cli:docs/ja/specdojo/templates/opr-index-template.md` と英語版を作った。見出しは rulebook の本文要件と sample の 12 章と同じにし、表の列は sample に合わせた。記入欄・補足コメント・Frontmatter の書き方は `mip-index-template` にそろえた
- 生成する文書の `id` は `_PROJECT_ID_:_LOCAL_ID_` とした。生成の処理が、製品の文書では修飾なし、project の文書では修飾ありの ID に置き換えるため、rulebook の ID の規則に合う。`_LOCAL_ID_` だけでは、project の文書に修飾が付かない
- `opr-index` の rulebook（日本語版・英語版）の `template` を `specdojo:opr-index-template` にし、template を不要とする文を、骨組みは template を正本とする文に置き換えた
- 成果物リファレンス（日本語版・英語版）の `opr-index` の行に template へのリンクを足した
- `opr-template`、影響調査の型、`CHANGELOG.md`、保護された設定、ほかの文書の `status` は変えていない
- 検査は流していない。親の検証で確かめる
- 残課題: なし

CHANGELOG に書く事項（0.23.0）:

- 運用手順の入口（`opr-index`）用の template を、日本語版と英語版で足した。`deliverable scaffold` で `opr-index` を作ると、最小の雛形ではなく、12 章の見出しと記入欄のある雛形ができる。作成済みの文書は変わらない

## 6. 関連ドキュメント

- [[specdojo:opr-index-rulebook]]
- [[specdojo:opr-index-sample]]
- [[specdojo:template-authoring-standard]]
