---
specdojo:
  id: prj-0001:pjr-wgpz-mixed-version-and-history-guide
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: low
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-27T14:08:01Z"
  due_on: null
  completed_at: "2026-12-27T16:58:19Z"
  conclusion: 複数の環境で版をそろえる理由と手順、途中の commit の残し方をガイドに書き、変更履歴の 0.22.0 の日付を直した
  derived_from:
    - PJR-D0KX
  commit_type: docs
  commit_scope: guides
---

# PJR-WGPZ 版の混在と途中の commit の扱いをガイドに書き、0.22.0 の日付を直す

## 1. 概要

版をそろえる理由と、統合の後に途中の commit の実体が消えうることをガイドに書く。変更履歴の 0.22.0 の日付を実際の公開日に直す。

## 2. 入力

- 由来: indie が 2026-12-27 に共有した、ChatGPT による v0.22.0 のレビュー。オーケストレーターが指摘を実物で確かめ、indie が起票を承認した
- 版の混在: 0.21.0 は 0.22.0 の統合の形を読めず、統合済みの run を未統合とみなす。変更履歴の「移行の注意」には書いてあるが、ガイドには 0.22.0 の移行の案内が見当たらない（2026-12-27 に確認）
- 途中の commit: `exec run --register --worktree` の 1 件の統合では、exec ブランチの先端が統合先の祖先にならない。ブランチを消すと、途中の commit の実体は Git の掃除でいずれ消えうる。取り込んだ内容と、途中の commit の題名は残る。ガイドには、実体が消えうることが書かれていない
- 日付: `CHANGELOG.md` の 0.22.0 の日付は 2026-12-28 だが、npm の公開は日本時間の 2026-12-27 20:00 だった

## 3. 完了条件

- 版の更新を扱う既存のガイドに、複数の環境で版をそろえる理由と、そろえる手順がある。変更履歴の「移行の注意」へ案内し、同じ説明を重ねない。
- exec の worktree のガイドに、1 件の統合の後で途中の commit の実体が消えうること、残るもの、残したいときの方法（ブランチや tag を残すなど）がある。方法は、使い捨てのリポジトリで試して確かめてある。
- `CHANGELOG.md` の 0.22.0 の節は、日付だけを 2026-12-27 に直す。公開済みの節なので、ほかの行は変えない。
- 日本語と英語の文書をそろえ、翻訳元のハッシュを更新する。
- 日付のほかに変更履歴へ書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作って書く（無ければ「なし」）。
- 保護された設定と文書の `status` は変えない。
- 全件の lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                               | 担当 | 状態 | メモ                                                                                 |
| --- | ---------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------ |
| 1   | 書く場所を選び、残す方法を試す     | DEV  | done | tag を付ける方法は、オーケストレーターが 2026-12-28 に使い捨てのリポジトリで確かめた |
| 2   | ガイドの日英と変更履歴の日付を直す | DEV  | done | 翻訳元のハッシュと日付も更新した                                                     |
| 3   | 対応結果にまとめる                 | DEV  | done | -                                                                                    |

## 5. 対応結果

実施内容（`cli` リポジトリ）:

- `docs/ja/specdojo/guides/quick-start-guide.md` と英訳: 複数の環境で版をそろえる理由と手順を足し、変更履歴の「移行の注意」へ案内した。
- `docs/ja/specdojo/guides/exec-worktree-guide.md` と英訳: 1 件の commit の統合の後で途中の commit の実体が消えうること、残るもの、`Integrated-Exec-Commit:` の ID へ tag かブランチを付けて残す方法を足した。
- `CHANGELOG.md`: 0.22.0 の日付だけを 2026-12-27 に直した。

残す方法の確認（オーケストレーターが 2026-12-28 に使い捨てのリポジトリで実施。executor は再実行していない）:

- squash で統合して exec branch を消し、reflog を消して `gc` すると、tag を付けない方の途中の commit は消えた。
- `Integrated-Exec-Commit:` の先端に tag を付けた方は、先端より前の途中の commit も差分つきで残った。
- ブランチを付ける方法は、この確認では試していない。

残課題:

- 畳んでから `--no-ff` で merge する形（Schedule タスクなど）の、畳む前の commit の扱いは、今回のガイドの追記の対象にしていない。

### 5.1. CHANGELOG に書く事項

なし

## 6. 関連ドキュメント

- `specdojo:quick-start-guide`
- `specdojo:exec-worktree-guide`
