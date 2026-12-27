---
specdojo:
  id: prj-0001:pjr-h0dq-guard-ignored-agent-local-settings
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
  registered_at: "2026-12-27T18:23:22Z"
  due_on: null
  derived_from:
    - PJR-T9D1
  commit_type: fix
  commit_scope: exec
---

# PJR-H0DQ git の除外の対象でも、agent が手元の設定を変えたら見つける

## 1. 概要

除外済みの .claude/settings.local.json に agent が hook や許可を書いても、保護の検査に出ない。0.23.0 で除外が既定になるため直す。

## 2. 入力

- 由来: PJR-T9D1 の対応結果の「残る注意」。オーケストレーターが cli の `src/exec/agent-protected-config.ts` を読み、`GENERATED_PATHS` に手元の設定が入り、git の除外の対象なら保護の検査から外れることを確かめた（2026-12-28）。実行での再現はしていない
- PJR-T9D1 で、新しく導入するリポジトリではこのファイルの除外が既定になった。0.23.0 の公開の前に直す
- claude が自分でこのファイルを書く場面（承認の記憶など）があるため、今は外している。公式の文書で確かめる
- 入れる版: 0.23.0

## 3. 完了条件

- agent が `.claude/settings.local.json` に hook や許可を作る・変えると、git の除外の対象でも、次の agent を起動する前に止まるか、書いた内容が効かない状態になる。
- provider 自身が実行のたびに書く、設定として働かない変化では止まらない。何を書くかを公式の文書か実際の実行で確かめ、根拠を対応結果に書く。
- `.github/copilot/settings.local.json` と、`GENERATED_PATHS` のほかのファイルについても、設定として働くかを確かめ、同じ基準で扱う。
- 人が起動の前から置いていたファイルが変わらないだけなら止めない。
- テストで、作る・変える・起動の前からある・provider が書く場合を確かめてある。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。保護された設定と配布する許可の設定の変更が要るときは、差分の案を対応結果と報告の `handoff` に書く。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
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
