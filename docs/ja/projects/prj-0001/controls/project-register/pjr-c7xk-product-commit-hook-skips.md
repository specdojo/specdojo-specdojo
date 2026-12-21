---
specdojo:
  id: prj-0001:pjr-c7xk-product-commit-hook-skips
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-21T13:36:23Z"
  due_on: "2026-12-26"
  derived_from:
    - PJR-BQXF
---

# PJR-C7XK プロダクトへの統合の commit で、親の検証で通った全件テストがもう一度流れる

## 1. 課題内容

run の統合で、project 側の commit は通った検査の hook を飛ばすが、プロダクト側の commit には渡していない。cli を変える run ごとに全件テストが重なり、その間ロックを持ってほかの run と記帳を待たせる

## 2. 入力

- 観測（2026-12-21）: PJR-BQXF の統合で、親の検証の `cli:test-unit`・`cli:test-integration` が passed なのに、cli への commit の lefthook が `npm test` を 8 分ほど流した。その間、PJR-C4KY の開始・6 件の起票・guarded-push の確認が待った。`cli:src/exec/repo-integration.ts` の `commitProductWorktree` は hook を飛ばす環境変数を渡していない。project 側は `integrationCommitSkipHooks` で渡している
- indie の依頼（2026-12-21）: Claude に余裕があるので、並列度を上げて進める

## 3. 影響範囲

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 関係者       | _TODO_ |

## 4. 対応方針

| 項目     | 内容                                                             |
| -------- | ---------------------------------------------------------------- |
| 原因     | 入力のとおり                                                     |
| 対応策   | 完了条件の範囲で executor が案を比べて決め、理由を対応結果に書く |
| 依存事項 | なし                                                             |
| 完了条件 | 下の一覧                                                         |

完了条件:

- run の統合で、プロダクトリポジトリへの commit（`cli:src/exec/repo-integration.ts` の `commitProductWorktree`）でも、`pipeline.commit_hook_skips` に従って、親の検証で通った検査と同じ hook を飛ばす。飛ばしたことを、project 側と同じ形でログに出す。
- 飛ばすのは、対応する親の検証がすべて runner の記録で `passed` のときだけとする。`not_applicable`・失敗・記録なしでは飛ばさない。親の検証の後に、そのリポジトリの commit する内容が変わったときも飛ばさない（いまの仕組みで分かる範囲を確かめ、対応結果に書く）。
- どのリポジトリの検証が、どのリポジトリの hook を覆うかを取り違えない。`cli:test-unit` の結果で vscode の hook を飛ばさない。設定の書き方を増やす必要があれば、案を比べて理由を書く。いまの設定のままで cli への commit に効くこと。
- register の run と schedule の run の両方、止まった後の再開でも同じに動く。
- ロックを持つ時間が短くなるほかに、統合の順番・失敗したときの記録は変えない。
- テストで、飛ばす場合・飛ばさない場合・別のリポジトリの検証しか無い場合を確かめる。設定リファレンスの説明を直す。`CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」を書く。
- `.specdojo/exec-defaults.yaml` と `lefthook.yml` は保護された設定のため変えない。要るときは案を対応結果と報告の `handoff` に書く。
- typecheck・lint・関係する単体テストを流す。全件のテストは親の検証で確かめるので、流せないことだけを理由に incomplete にしない。

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
