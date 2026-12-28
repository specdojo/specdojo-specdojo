---
specdojo:
  id: prj-0001:pjr-65df-register-read-only-items
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-28T00:34:02Z"
  due_on: null
  commit_type: feat
  commit_scope: exec
---

# PJR-65DF 調べるだけの register 項目を、変更の対象と区別して流せるようにする

## 1. 概要

個票に読む場所を書くと変更の対象と読まれ、並列に流せず、最後に「変更が無い」で止まる。

## 2. 入力

- 由来: 2026-12-28、indie が「オーケストレーターが script を書いて実行している部分は specdojo コマンドに取り込んだほうがいい」と述べ、案を承認した
- 入れる版: 0.23.0
- 起きたこと: 型を読むだけの項目（PJR-5WRB・RS77 など）で、読む場所として書いた製品のフォルダと、バッククォートで囲んだフォルダの名前が、変更の範囲と読まれた。並べた run が 1 件ずつの待ちになり、終わった run は `no product changes in cli although the plan targets it` で止まった
- 今の回避: 個票からパスの記法を外して書き直している

## 3. 完了条件

- 起票と更新で、項目を「調べるだけ」と宣言できる（案: `register add --read-only`、`register update` での付け外し）。宣言は個票の Frontmatter に残り、schema にある。
- 宣言した項目の run は、個票に書いた場所を変更の範囲と読まず、ほかの run と並べて流せる。
- 宣言した項目の run は、製品の変更が無いことを理由に止まらない。対応結果が書かれていないときは、今までどおり止まる。
- 宣言した項目の agent が、個票と run の記録のほかのファイルを変えたら、統合の前に止まり、変えたファイルを示す。
- plan と agent への案内に、調べるだけで変えないことが出る。
- 宣言の無い項目の動きは変わらない。
- 機能の名前・引数は案である。今あるコマンドの作りと名前の付け方に合わせて決め、変えた場合は理由を対応結果に書く。
- コマンドリファレンス（日本語と英語）とヘルプに書いてある。英語版の翻訳元のハッシュを更新してある。
- 上の場合分けを、テストで確かめてある。使い捨てのリポジトリで実際に動かした結果を、対応結果に書いてある。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ |
| --- | -------------------------------------- | ---- | ---- | ---- |
| 1   | 由来の項目の対応結果を読み、再現を試す | DEV  | open | -    |
| 2   | 直してテストを足す                     | DEV  | open | -    |
| 3   | 対応結果にまとめる                     | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
