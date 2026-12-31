---
specdojo:
  id: prj-0001:pjr-cs0z-brief-first-commit-scope
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-31T09:47:09Z"
  derived_from:
    - PJR-T9Q7
---

# PJR-CS0Z 導入の直後の案内を、project の文書を main に入れない手順にそろえる

## 1. 概要

init の直後に orchestrator brief が config init を案内し、続く git add . で project の文書まで main に入る。設定だけを main に置く決定に合わせる

## 2. 入力

- PJR-SQMZ の通しの確かめで見つけた。0.24.0 に入れる
- 変える場所は src/orchestrator/brief.ts の、段階 0 と最初の commit の案内
- validate:history-links は今の specdojo-specdojo に無い script のため流さない（PJR-JR7E）

## 3. 完了条件

- project がまだ無い設定で、今のブランチが `develop` 以外のとき、`orchestrator brief` の次の一手が `npx specdojo project add --project <project-id> --name <name>` を案内する。`develop` のときは今の `config init` のまま。
- `main` の最初の commit を案内するとき、project の `base_path` に文書があれば、`git add . ":(exclude)<base_path>"` を案内する。無ければ今の `git add .` のまま。`integration_branch` が今のブランチと同じ設定では除かない。
- 統括を宣言した設定の案内（`project-setup`）は変わらない。
- 上の場合分けの単体テストがある。全件のテストは親の検証で確かめる。executor が流していないコマンドは、報告の `validations` に載せない。
- 日英の案内文と、`brief` の出力を説明するリファレンス（日本語版と英語版）が動きに合っている。
- 保護された設定（`.agents/`・`.claude/`・`.specdojo/`・`package.json` など）と `CHANGELOG.md` は変えない。`CHANGELOG.md` に書く事項は、個票の対応結果に区分と文案を書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
