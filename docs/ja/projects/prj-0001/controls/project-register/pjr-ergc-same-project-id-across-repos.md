---
specdojo:
  id: prj-0001:pjr-ergc-same-project-id-across-repos
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: in-progress
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-13T05:43:14Z"
  due_on: "2026-12-17"
  derived_from:
    - PJR-H9JD
    - PJR-5B42
  commit_type: fix
---

# PJR-ERGC 別のリポジトリに同じ ID の project があると、受信箱と参照で起票元を区別できない

## 1. 課題内容

別のリポジトリの prj-0001 から external_projects の別名で specdojo-specdojo の prj-0001 へ起票すると、origin_project が受け手と同じ ID のため記録されず受信箱に載らない。起票元の項目への --from・wikilink も受け手の項目として読まれる

## 2. 入力

- 2026-12-13 の確認（orchestrator がコードで確かめた）: cli:src/register/create-commands.ts は originProject が受け手の project ID と同じなら add event に `origin_project` を残さない。cli:src/register/inbox.ts の registerItemOriginProjects も受け手と同じ ID を起票元から外す。`derived_from` の `<project>`:PJR-XXXX も project ID だけで判定する
- 既存の設計の確認（2026-12-13）: PJR-5B42 は別名とローカルの project ID の重なりを設定の検証で止めるだけで、起票元と参照の区別は扱っていない。PJR-KGZY の同名 ID の曖昧さの拒否は repos で宣言したリポジトリの doc id が対象で、`external_projects` と手元の同じ名前の project は扱っていない。PJR-H9JD の `origin_project` は project ID だけを持つ
- 利用者の要望（2026-12-13、indie）: 受信箱と参照（--from・`derived_from`・wikilink）でも、2 つの prj-0001 を区別したい。区別の仕方（起票元のリポジトリの識別を記録するなど）は設計で決めてよい
- 実例（2026-12-13）: coderdojo-lessons-specdojo の prj-0001 から起票された PJR-TDCD は受信箱に載らず、起票元は --from を使えないため入力に書かれていた

## 3. 影響範囲

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 関係者       | _TODO_ |

## 4. 対応方針

| 項目     | 内容                                                                                                                                                                          |
| -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 原因     | 起票元（`origin_project`）と参照（`--from`・`derived_from`・wikilink）が project ID だけで項目と文書を指すため、別のリポジトリにある同じ ID の project を受け手と区別できない |
| 対応策   | 起票元と参照に、リポジトリの識別を足す。形と名前は executor が設計で決め、理由を個票の対応結果に書く                                                                          |
| 依存事項 | なし                                                                                                                                                                          |
| 完了条件 | 次の「完了条件」の一覧のとおり                                                                                                                                                |

完了条件:

- 起票元のリポジトリの識別を add event に残し、受け手と同じ ID の project を持つ別のリポジトリから来た項目も、受信箱（`generated/pjr-inbox.md`）に載る。
- `--from` と `derived_from` で、外部の同じ ID の project の項目を、受け手の項目と区別して記録・表示できる。
- wikilink で、外部の同じ ID の project の文書を区別して引ける。引けない場合は曖昧として警告する。
- 今の起票の記録（リポジトリの識別の無いもの）は、今までどおり読める。
- 2 つの一時のリポジトリの両方に prj-0001 を置いた結合テストで、上を確かめる。
- 文書: 登録簿運用ガイドの別リポジトリへの起票・受信箱の節と、設定リファレンスの `external_projects` を新しい形に合わせる。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 親の検証で `typecheck`・`lint-ts`・`test-unit`・`test-integration`（cli）と文書の検査が通る。

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
