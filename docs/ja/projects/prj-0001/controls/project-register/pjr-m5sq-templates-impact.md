---
specdojo:
  id: prj-0001:pjr-m5sq-templates-impact
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: ARC
  registered_at: "2026-12-29T01:32:10Z"
  completed_at: "2026-12-29T05:11:53Z"
  conclusion: 影響調査の型 3 種の template を日英で作り、0.23.0 のブランチへ取り込んだ。template は draft。
  derived_from:
    - PJR-2JGP
  depends_on:
    - PJR-E20X
---

# PJR-M5SQ 影響調査の型 3 種の template を作る

## 1. 概要

確定済みで template の無い型のうち、影響調査の 3 種に日英の template を作る。0.23.0 に入れる

## 2. 入力

- 対象: `imp-business`・`imp-data`・`imp-interface`
- 書き方は、PJR-E20X で作った運用の template 5 種と、今ある template にそろえる
- `imp-operations` は `not-needed` のまま変えない。変更要求ごとの置き方（個別の ID）に合わせる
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

`cli` に次の変更をした。

- `imp-business`・`imp-data`・`imp-interface` の template を `docs/ja/specdojo/templates/` と `docs/en/specdojo/templates/` に追加した（`status: draft`）。3 型とも template が要ると判断した。
- 章と表の列は rulebook にそろえた。成功条件の表の列は sample に従った。I/F の尺度の表は rulebook の定義を載せ、業務名は記入欄にした。
- 日英の rulebook 6 件に `template` の宣言を足した。本文に template に触れた記述はないため、本文は変えていない。
- 日英の成果物リファレンスの 3 行に template へのリンクを足し、英語版の翻訳元のハッシュを更新した。
- `imp-operations` は変えていない。

`deliverable scaffold` は流せていない。executor の実行中は拒否される（`SPECDOJO_AGENT_ROLE` が設定されているため）。使い捨てのリポジトリで人が確かめる。

- 手順: カタログに `imp-business`・`imp-data`・`imp-interface` の行を置き、この変更を含む `cli` で `specdojo deliverable scaffold` を流す。
- 合格の条件: 生成された 3 文書に各 template の 6 章があり、Frontmatter の `id` と `based_on` が置き換わっている。

権限の設定で削除できず、プロジェクト側の `tmp/m5sq/` に確認用のカタログ 1 件が残っている（commit の対象外）。

CHANGELOG に書く事項:

- 影響調査（業務・データ・I/F）の template を日本語版と英語版で追加し、各 rulebook に `template` を宣言した。

## 6. 関連ドキュメント

- [[prj-0001:pjr-2jgp-missing-templates-31]]
- [[prj-0001:pjr-e20x-operations-templates]]
