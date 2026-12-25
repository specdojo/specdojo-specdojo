---
specdojo:
  id: prj-0001:pjr-ac7b-resume-executor-unchanged-repos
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
  registered_at: "2026-12-25T22:00:31Z"
  due_on: "2026-12-28"
  derived_from:
    - PJR-29J1
  commit_type: fix
  commit_scope: exec
---

# PJR-AC7B --resume-from executor が、統合していない run でも断られるのを直す

## 1. 概要

プロダクトのリポジトリを宣言した project で、変更の無いプロダクトを統合済みと数え、executor からのやり直しを断る不具合を直す

## 2. 入力

- 2026-12-26 の監査で見つかり、indie が同じ日に起票と対応を承認した
- 29J1 の No.1（コードで確かめた）: 統合の事前検査が `unchanged`・`branch-only` を記録し、`integratedRepoNames`（`src/exec/pipeline-state.ts`）がそれを統合済みに数えるため、`already integrated repositories` で断る。PJR-TJ56 で足した機能が効かない
- 29J1 の No.2（推測）: プロダクトの merge の直後に runner が落ちると記録が `pending` のまま残り、統合済みの run を executor へ戻せてしまう
- 29J1 の No.3: プロダクトを宣言したリポジトリでのテストが無い

## 3. 完了条件

- `repos` を宣言した project で、まだ何も統合していない run は、`--resume-from executor` で executor からやり直せる。
- 実際に取り込みが済んだリポジトリがある run は、記録が `pending` のままでも、これまでどおり理由を示して断る。Git の状態で確かめる。
- `integrate.repos` を読むほかの処理（統合だけの再開・後片付けなど）の動きを変えない。
- プロダクトを宣言したリポジトリで、変更の無いプロダクト・一部だけ統合済み・merge の直後に落ちた場合の統合テストがある。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 保護された設定の変更が要るときは、案を対応結果に書き、報告の `handoff` にも書く。
- 日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------- | ---- | ---- | ---- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | open | -    |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | open | -    |
| 3   | 検証し、対応結果にまとめる                   | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-29j1-audit-0210-code-changes]]
