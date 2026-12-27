---
specdojo:
  id: prj-0001:pjr-3d06-agent-guidance-path-quoting
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: low
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-27T18:03:54Z"
  due_on: null
  derived_from:
    - PJR-MAJ5
  commit_type: fix
  commit_scope: exec
---

# PJR-3D06 agent への案内のパスの引用と、環境ごとの文をそろえる

## 1. 概要

git の例が空白を含むパスを引用せず、環境変数の扱いも食い違う。Windows では root 向けの直し方が出うる。

## 2. 入力

- 由来: 0.22.1 の監査（PJR-MAJ5、2026-12-28）の指摘 4・5・9
- 根拠の場所と再現の手順は、PJR-MAJ5 の対応結果にある
- 入れる版: 0.23.0

## 3. 完了条件

- 案内の `npx specdojo git -- -C <path>` の例も、空白や `\` を含むパスを npm の例と同じ形で引用する。テストで確かめてある。
- 案内が、環境変数 `SPECDOJO_REPO_<NAME>` の使い所（検証の報告の照合など）と、コマンドには実際のパスを書くことを、食い違わない文で分けている。
- 置き場に書けないときの文が、持ち主の uid を取れない環境（Windows）では、root の説明と `sudo chown` を出さない。テストで確かめてある。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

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
