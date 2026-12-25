---
specdojo:
  id: prj-0001:pjr-0s6x-grade-kata-exclude-deprecated
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-25T00:16:23Z"
  due_on: "2027-01-05"
  derived_from:
    - PJR-4ZZ7
  commit_type: fix
  commit_scope: grade
---

# PJR-0S6X grade で型をまとめて選ぶとき、非推奨の文書を対象から外す

## 1. 概要

非推奨の型は手本に使わず直さないため、型をまとめて採点するときや要修正を選ぶときの対象から外す。名指しすれば採点できる

## 2. 入力

- indie が 2026-12-25 に、PJR-4ZZ7 の Q-11 をお勧めの案 (a)（非推奨の完成例は直さず、採点の対象から外す）で進めることを承認した。変更は `cli` の feature ブランチに入れる
- `src/grade/target-discovery.ts` では、`--doc-type` と `--standard-changed` は非推奨の文書を除くが、型をまとめて選ぶときは除かない。`grade list --target kata --verdict needs-work` に `atc-index-sample`・`atc-sample`・`imp-test-sample` が出る

## 3. 完了条件

- 型（`--target kata`）を `--path`・`--kata` で名指しせずに選ぶとき、`specdojo.status` が `deprecated` の文書を対象にしない。`grade list`・`grade plan`・`grade run` のほか、同じ選び方を使う絞り込み（`--changed-only`・`--verdict` など）でも同じになる。YAML の型も含める。
- `--path` か `--kata` で名指しした非推奨の文書は、これまでどおり選べる。
- 除いた文書があることを、件数と名指しの方法が分かる形で標準エラー出力に 1 行で知らせる。`grade list` の標準出力（パスの一覧）と機械可読の出力は変わらない。
- 成果物（`--target deliverable`）の選び方と、保存済みの採点の結果は変えない。ダッシュボードなど、採点の結果を集計する所に非推奨の型が残るかを確かめ、残るなら直さずに対応結果に書く。
- 再現するテストを先に足し、直す前に落ちて直した後に通ることを、対応結果に書く。
- コマンドリファレンス（grade）の説明を日英とも合わせ、`index stale-translations` で古い翻訳が 0 件になる。
- `CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」の小節に、区分と行の文案を書く。保護された設定は変えない。
- 変えた範囲の整形・lint・型検査と、関係する単体テストが通る。全件のテストは親の検証で、`docs:build` は統合の後にオーケストレーターが確かめる。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------- | ---- | ---- | ---- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | open | -    |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | open | -    |
| 3   | 検証し、対応結果にまとめる                   | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- 元の問いとお勧めの案: [[prj-0001:pjr-4zz7-tza8-triage-samples]] の Q-11
