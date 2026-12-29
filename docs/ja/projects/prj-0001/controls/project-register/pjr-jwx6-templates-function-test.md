---
specdojo:
  id: prj-0001:pjr-jwx6-templates-function-test
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: ARC
  registered_at: "2026-12-29T01:32:16Z"
  completed_at: "2026-12-29T06:30:38Z"
  conclusion: 機能と技術スタックの型 4 種の template を日英で作り、0.23.0 のブランチへ取り込んだ。template は draft。
  derived_from:
    - PJR-2JGP
  depends_on:
    - PJR-E20X
---

# PJR-JWX6 システム機能とテスト設計の型 4 種の template を作る

## 1. 概要

確定済みで template の無い型のうち、システム機能とテスト設計の 4 種に日英の template を作る。0.23.0 に入れる

## 2. 入力

- 対象: `sf-index`・`sf`・`tsd-index`・`tsd`
- 書き方は、PJR-E20X で作った運用の template 5 種と、今ある template にそろえる
- `sf-index` の事業の仕様との対応の表の列を落とさない
- 統合先は 0.23.0 のブランチ

## 3. 完了条件

- 対象の型ごとに日英の template があり、見出しの順・必須の章・表の列が rulebook と sample に合う。sample の具体的な値を写していない。template の `status` は `draft` とする
- template が要らないと判断した型は、理由を対応結果に書き、宣言を `not-needed` にする
- rulebook の `template` の宣言と、template に触れた本文が、できた template に合う。ほかの内容と文書の `status` は変えない
- 成果物リファレンスの該当の行と、英語版の翻訳元のハッシュが合っている
- 使い捨てのリポジトリで `deliverable scaffold` を流し、できた template が使われることを確かめてある。流せない場合は、その旨を対応結果に書く
- 対応結果に「CHANGELOG に書く事項」がある。`CHANGELOG.md` は変えない。検査は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                               | 担当 | 状態 | メモ |
| --- | ---------------------------------- | ---- | ---- | ---- |
| 1   | template を日英で作る              | ARC  | done | -    |
| 2   | 宣言・本文・リファレンスを合わせる | ARC  | done | -    |

## 5. 対応結果

`cli` リポジトリの `docs/{ja,en}/specdojo/` を次のとおり変えた。

- `sf-index`・`sf`・`tsd-index`・`tsd` の template を日英で追加した（`status` は `draft`）。`not-needed` にした型はない。
- `sf-index` は、事業の仕様との対応の表（`業務プロセス仕様` の列を含む標準 6 列）と、機能構成の 5 列をそのまま持つ。
- `tsd` は rulebook が章の構成を固定していないため、章の順と表の列を sample に合わせた。
- 4 種の rulebook に `template` の宣言を足した。template に触れた本文はなく、本文と `status` は変えていない。
- 成果物リファレンスの 4 行に template へのリンクを足し、英語版の翻訳元のハッシュを更新した。

`deliverable scaffold` は流せていない。executor の権限では、使い捨てのディレクトリでの実行に承認が要り、worktree 内に使い捨ての `.specdojo/` の設定も書けなかった。できた template が使われることは未確認である。

再開後の対応:

- 親の検証 `cli:lint-fm-changed` で止まった、日英の `sf-index-template.md` と `tsd-template.md` の HTML コメント 4 か所を、山括弧を使わない書き方に直し、英語版の翻訳元のハッシュを更新した。
- 統合先の版を取り込んだ日英の `deliverables-reference.md` に、4 種の template へのリンクを足し直し、英語版の翻訳元のハッシュを更新した。`index kata-column` は権限で実行できず、手で編集した。

CHANGELOG に書く事項: システム機能一覧・システム化機能仕様・技術スタック一覧・技術スタック詳細定義の template（日本語・英語）を追加した。`deliverable scaffold` は、この 4 種の文書を template から作る。

残課題: `deliverable scaffold` を流し、4 種とも template から文書ができることを確かめる。

## 6. 関連ドキュメント

- [[specdojo:sf-index-rulebook|システム化機能一覧 作成ルール]]
- [[specdojo:sf-rulebook|システム化機能仕様 作成ルール]]
- [[specdojo:tsd-index-rulebook|技術スタック一覧 作成ルール]]
- [[specdojo:tsd-rulebook|技術スタック詳細定義 作成ルール]]
