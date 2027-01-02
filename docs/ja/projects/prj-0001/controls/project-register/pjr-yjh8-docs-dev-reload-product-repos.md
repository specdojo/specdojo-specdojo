---
specdojo:
  id: prj-0001:pjr-yjh8-docs-dev-reload-product-repos
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2027-01-02T08:54:29Z"
---

# PJR-YJH8 文書サイトの dev で、別リポジトリのプロダクト文書の編集をその場で反映する

## 1. 概要

repos で宣言したプロダクト文書は起動時に 1 回写すだけで、編集・追加・削除が開発用の表示に反映されない。元のフォルダを監視して写す

## 2. 入力

- indie の依頼（2027-01-02）: 統括で `npm run docs:dev` を流すと、管理するすべての個別の project とプロダクトの文書を表示でき、編集がその場で反映されるようにする。0.24.0 に入れる
- 確かめた事実（cli の develop `1658529a`）: `packages/docs-site/.vitepress/mermaid-auto-generate.ts` が監視して `syncFile` で写すのは、自分のリポジトリの `docs/` だけ。`product-repos.ts` の取り込みは起動時だけ
- 次の項目（管理する project の文書の表示）が、同じ監視と写しの仕組みを使う

## 3. 完了条件

- `dev` の間、`repos` と `SPECDOJO_DOCS_PRODUCT_REPOS` で宣言したリポジトリの文書の編集・追加・削除が、起動し直さずに表示へ反映される。文書サイトが自動で用意した入口のページを含め、起動時の写しと同じ結果になる。
- 元のフォルダと写し先の組を複数扱える形で、次の項目から使える。自分のリポジトリの文書の反映は今までどおり動く。
- 実行の記録・ロック・一時のファイルなど、起動時に写さないものは監視でも写さない。書き込み途中や直後に消えたファイルで止まらない。宣言したリポジトリの側には何も書き込まない。
- Mermaid と D2 の図を含む文書の編集でも、図が作り直される。
- 起動し直しが要る変化（サイドバーの項目の増減、新しい ID への wikilink など）が残るなら、自動で作り直すか、そう示す。どちらにしたかと理由を対応結果に書いてある。
- `build` の結果は変わらない。
- 編集・追加・削除の反映をテストで確かめている。リファレンスか package の README と `CHANGELOG.md` に書いてある。全テストは親の検証で確かめる。

## 4. 作業内容

| No  | 作業                         | 担当 | 状態 | メモ |
| --- | ---------------------------- | ---- | ---- | ---- |
| 1   | 監視と写しを複数の元に広げる | DEV  | open | -    |
| 2   | テストと説明を直す           | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
