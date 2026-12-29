---
specdojo:
  id: prj-0001:pjr-kt96-templates-business-data
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: ARC
  registered_at: "2026-12-29T01:31:58Z"
  completed_at: "2026-12-29T05:49:11Z"
  conclusion: 業務とデータの型 7 種の template を日英で作り、0.23.0 のブランチへ取り込んだ。template は draft。YAML の 2 種（bdd・gl）の先頭の宣言行は、PJR-0EF1 の仕組みが入った後に足す。
  derived_from:
    - PJR-2JGP
  depends_on:
    - PJR-E20X
---

# PJR-KT96 業務とデータの型 7 種の template を作る

## 1. 概要

確定済みで template の無い型のうち、業務とデータの 7 種に日英の template を作る。0.23.0 に入れる

## 2. 入力

- 対象: `bdd`・`bds`・`bes-index`・`cdsd`・`cdt`・`dmd-index`・`gl`
- 書き方は、PJR-E20X で作った運用の template 5 種と、今ある template にそろえる
- YAML の型は YAML の template にする
- 統合先は 0.23.0 のブランチ

## 3. 完了条件

- 対象の型ごとに日英の template があり、見出しの順・必須の章・表の列が rulebook と sample に合う。sample の具体的な値を写していない。template の `status` は `draft` とする
- template が要らないと判断した型は、理由を対応結果に書き、宣言を `not-needed` にする
- rulebook の `template` の宣言と、template に触れた本文が、できた template に合う。ほかの内容と文書の `status` は変えない
- 成果物リファレンスの該当の行と、英語版の翻訳元のハッシュが合っている
- 使い捨てのリポジトリで `deliverable scaffold` を流し、できた template が使われることを確かめてある。流せない場合は、その旨を対応結果に書く
- 対応結果に「CHANGELOG に書く事項」がある。`CHANGELOG.md` は変えない。検査は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                               | 担当 | 状態 | メモ                                       |
| --- | ---------------------------------- | ---- | ---- | ------------------------------------------ |
| 1   | template を日英で作る              | ARC  | done | 章と表の列は rulebook と sample に合わせた |
| 2   | 宣言・本文・リファレンスを合わせる | ARC  | done | 英語版の翻訳元のハッシュも合わせた         |

## 5. 対応結果

- `cli:docs/ja/specdojo/templates/` と `cli:docs/en/specdojo/templates/` に、7 種の template を `draft` で作った。`bds`・`bes-index`・`cdsd`・`cdt`・`dmd-index` は Markdown（順に 9 章・3 章・5 章・4 章・6 章）、`bdd`・`gl` は YAML である
- `bdd` は、その場で定義する形と、正本を参照する形の 2 つを記入欄にした。`gl` は、分類の代表語・用語・関連語の 3 要素を記入欄にした
- 7 種とも template が要ると判断した（`not-needed` にした型はない）
- 7 種の rulebook（日英）に `template` の宣言を足した。`bes-index-rulebook` の「template を持たないため」は削った。ほかの内容と `status` は変えていない
- 成果物リファレンス（日英）の該当の 7 行に template へのリンクを足した
- 英語版の翻訳元のハッシュは、日本語版のファイルの SHA-256 に合わせた。YAML の 2 件は `cli:docs/en/translated-from.yaml` に足した
- **scaffold の確認はできていない**: `deliverable scaffold` の `--dry-run` を 1 度試したが、agent の実行環境でコマンドの承認が得られず動かせなかった。使い捨てのリポジトリも作っていない。コードを読んだ範囲では、rulebook の宣言が指す template を読む作りになっている

残課題:

- agent の外で、使い捨てのリポジトリで `deliverable scaffold` を流し、今回の 7 種の template が使われることを確かめる
- コードを読んだ範囲では、`deliverable scaffold` は YAML を読み込んで書き出し直すため、template のコメントと先頭の modeline が生成物に残らない。`bdd`・`gl` の rulebook は modeline を必須とするので、作成後に足す必要がある。template のコメントにも書いた
- `ready` の rulebook が `draft` の template を指すため、`index kata-column` が 7 種の分の警告を出す。template を確定すると消える

CHANGELOG に書く事項:

- 業務データ辞書（`bdd-<term>`）、帳票仕様（`bds-<term>`）、業務イベント仕様の全体構成（`bes-index`）、概念データストア定義（`cdsd-<term>`）、分類一覧（`cdt-<term>`）、データ移行設計の全体構成（`dmd-index`）、用語集（`gl-<domain>`）の template を、日本語版と英語版で足した。`deliverable scaffold` でこれらの文書を作ると、最小の雛形ではなく、記入欄のある雛形ができる。作成済みの文書は変わらない

## 6. 関連ドキュメント

- [[specdojo:bdd-rulebook]]
- [[specdojo:bds-rulebook]]
- [[specdojo:bes-index-rulebook]]
- [[specdojo:cdsd-rulebook]]
- [[specdojo:cdt-rulebook]]
- [[specdojo:dmd-index-rulebook]]
- [[specdojo:gl-rulebook]]
- [[specdojo:template-authoring-standard]]
