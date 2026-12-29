---
specdojo:
  id: prj-0001:pjr-0ef1-templates-interface-ui
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: ARC
  registered_at: "2026-12-29T01:32:04Z"
  completed_at: "2026-12-29T06:11:34Z"
  conclusion: 接続と画面の型 5 種の template を日英で作り、YAML の雛形から先頭の宣言行と x-spec-meta を出せるようにした。template は draft。
  derived_from:
    - PJR-2JGP
  depends_on:
    - PJR-E20X
---

# PJR-0EF1 外部接続・画面・CLIの型 5 種の template を作る

## 1. 概要

確定済みで template の無い型のうち、外部接続・画面・CLIの 5 種に日英の template を作る。0.23.0 に入れる

## 2. 入力

- 対象: `ifx-api`・`ifx-file`・`ifx-msg`・`uis`・`clis`
- 書き方は、PJR-E20X で作った運用の template 5 種と、今ある template にそろえる
- `uis-index`・`clis-index` の ID は予約だけで、この項目では作らない
- 統合先は 0.23.0 のブランチ

## 3. 完了条件

- 対象の型ごとに日英の template があり、見出しの順・必須の章・表の列が rulebook と sample に合う。sample の具体的な値を写していない。template の `status` は `draft` とする
- template が要らないと判断した型は、理由を対応結果に書き、宣言を `not-needed` にする
- rulebook の `template` の宣言と、template に触れた本文が、できた template に合う。ほかの内容と文書の `status` は変えない
- 成果物リファレンスの該当の行と、英語版の翻訳元のハッシュが合っている
- 使い捨てのリポジトリで `deliverable scaffold` を流し、できた template が使われることを確かめてある。流せない場合は、その旨を対応結果に書く
- 対応結果に「CHANGELOG に書く事項」がある。`CHANGELOG.md` は変えない。検査は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                               | 担当 | 状態 | メモ                                                                                             |
| --- | ---------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------------------ |
| 1   | template を日英で作る              | ARC  | done | 5 種を日英で作り、章・表の列・必須の項目を rulebook と sample に合わせた。生成処理も対応させた。 |
| 2   | 宣言・本文・リファレンスを合わせる | ARC  | done | 宣言、成果物リファレンスの 5 行、翻訳元のハッシュを合わせた。直す本文は無かった。                |

## 5. 対応結果

- `ifx-api`・`ifx-file`・`ifx-msg`・`uis`・`clis` の template を日英で作った。`status` は `draft`。template が要らないと判断した型は無い。
- 外部連携 3 種は、メタ情報を `metadata_template` の中の `x-spec-meta` に置いた。書く人への案内は、生成物に残る `description` などの値と、先頭のコメントに置いた。
- YAML の template に、任意の項目 `leading_comment_template` を足した。`#` を除いた文を書くと、生成物の先頭にコメントとして出る。項目の無い template の出力は変わらない。書き方は `document-metadata-standard` に日英で足した。
- `deliverable scaffold --target` は、生成の後にルートへ `id` などを書き、先頭のコメントを落としていた。`x-spec-meta` があればその中へ書き、先頭のコメントを残すようにした。
- `docs-lint` の `type` の照合は `metadata_template` の直下だけを見ていたため、`x-spec-meta` の中も見るようにした。
- 専用の schema が無い 3 種は、template の先頭を `# specdojo-schema: none reason=template` とした。`validate=false` は schema の modeline が無いと検査に通らない。
- 使い捨てのリポジトリでの `deliverable scaffold` は、executor の中では流せないため未実施。代わりに、同梱の template 10 件を展開の関数に通す単体テストを足した。テストの実行は親の検証、実物の確認はオーケストレーターが行う。
- 既存の `bdd-template`・`gl-template` は、生成の後に modeline の行を手で足す案内を持つ。`leading_comment_template` で置き換えられるが、この項目の範囲外のため変えていない。

CHANGELOG に書く事項:

- 追加: 外部 API・外部ファイル・外部メッセージ連携、画面、CLI の仕様の template を日英で足した。`deliverable scaffold` がこれらの型で template を使う。
- 追加: YAML の template で、生成物の先頭へ出すコメントを `leading_comment_template` に書けるようにした。
- 修正: `deliverable scaffold --target` が、メタ情報を `x-spec-meta` に置く YAML のルートへ `id`・`status`・`rulebook` を書き足さないようにした。
- 修正: `specdojo-docs-lint yaml-schema` が、template の `metadata_template` の中の `x-spec-meta` の `type` も rulebook の宣言と照合するようにした。

## 6. 関連ドキュメント

- [[specdojo:document-metadata-standard|ドキュメントメタ情報標準]]
- [[specdojo:deliverables-reference|成果物リファレンス]]
- [[specdojo:ifx-api-rulebook|外部API仕様 作成ルール]]
- [[specdojo:ifx-file-rulebook|外部ファイル連携仕様作成ルール]]
- [[specdojo:ifx-msg-rulebook|外部メッセージ仕様 作成ルール]]
- [[specdojo:uis-rulebook|画面仕様（UIS）作成ルール]]
- [[specdojo:clis-rulebook|CLI仕様（CLIS）作成ルール]]
