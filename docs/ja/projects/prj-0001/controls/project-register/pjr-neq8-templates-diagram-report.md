---
specdojo:
  id: prj-0001:pjr-neq8-templates-diagram-report
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: ARC
  registered_at: "2026-12-29T01:32:22Z"
  completed_at: "2026-12-29T05:49:52Z"
  conclusion: 概念クラス図・議事録・進捗報告の template を日英で作り、0.23.0 のブランチへ取り込んだ。template は draft。
  derived_from:
    - PJR-2JGP
  depends_on:
    - PJR-E20X
---

# PJR-NEQ8 図の記法と進捗報告の型 3 種の template を作る

## 1. 概要

確定済みで template の無い型のうち、図の記法と進捗報告の 3 種に日英の template を作る。0.23.0 に入れる

## 2. 入力

- 対象: `ccd-mermaid`・`mm`・`pr`
- 書き方は、PJR-E20X で作った運用の template 5 種と、今ある template にそろえる
- 図の記法は、書き始められる最小の図と記入欄にする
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

- `cli:docs/ja/specdojo/templates/` と `cli:docs/en/specdojo/templates/` に、`ccd-mermaid`・`mm`・`pr` の template を `draft` で作った。章は順に 5 章・5 章・5 章である
- `ccd-mermaid` の図は、主キーだけを持つ 3 クラスと、親子・参照の 2 本の線を持つ最小の `classDiagram` にした
- `ccd-mermaid` の生成物の Frontmatter には `based_on` を置いていない。rulebook が任意とし、`depends_on` の代用にしないと定めるためで、辞書を根拠にした場合に足すことをコメントに書いた
- 3 種とも template が要ると判断した（`not-needed` にした型はない）
- 3 種の rulebook（日英）に `template` の宣言を足した。`pr-rulebook` の「template を持たないため」は削った。ほかの内容と `status` は変えていない
- 成果物リファレンスの該当の 3 行に template へのリンクを足した。日本語版は `index kata-column` で生成し（`--check` で最新）、英語版は手で合わせた
- 英語版の翻訳元のハッシュは、日本語版のファイルの SHA-256 に合わせた
- **scaffold の確認はできていない**: `deliverable scaffold` は agent の実行中は CLI が拒むため（`SPECDOJO_AGENT_ROLE`）、`--dry-run` も流せなかった。コードを読んだ範囲では、rulebook の宣言が指す template を読む作りになっている

残課題:

- agent の外で、使い捨てのリポジトリで `deliverable scaffold` を流し、今回の 3 種の template が使われることを確かめる
- `ready` の rulebook が `draft` の template を指すため、`index kata-column` が 3 種の分の警告を出す。template を確定すると消える

CHANGELOG に書く事項:

- 概念クラス図（`ccd-<term>`、Mermaid）、議事録（`mm`）、進捗報告（`pr`）の template を、日本語版と英語版で足した。`deliverable scaffold` でこれらの文書を作ると、最小の雛形ではなく、章の見出しと記入欄のある雛形ができる。作成済みの文書は変わらない

## 6. 関連ドキュメント

- [[specdojo:ccd-mermaid-rulebook]]
- [[specdojo:mm-rulebook]]
- [[specdojo:pr-rulebook]]
- [[specdojo:template-authoring-standard]]
