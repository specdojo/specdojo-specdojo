---
specdojo:
  id: prj-0001:pjr-ac7b-resume-executor-unchanged-repos
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-25T22:00:31Z"
  due_on: "2026-12-28"
  completed_at: "2026-12-25T23:37:36Z"
  conclusion: 何も統合していない run は、変更の無いプロダクトがあっても executor からやり直せる。取り込み済みは Git の状態で確かめて断る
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

| No  | 作業                                         | 担当 | 状態 | メモ                                                                   |
| --- | -------------------------------------------- | ---- | ---- | ---------------------------------------------------------------------- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | 登録簿とスケジュールの両方の経路に影響することを確かめた               |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | done | 統合テスト 2 ファイルを追加し、ガイド 2 件を日英で更新した             |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | 変えた範囲のテストが成功した。全件のテストと lint は親の検証で確かめる |

## 5. 対応結果

### 5.1. 実施内容

- `--resume-from executor` を断る判定で統合済みに数えるのを、`merged` の記録だけにした。`unchanged` と `branch-only` は数えない。`integratedRepoNames` は変えず、`mergedRepoNames` を `cli:src/exec/pipeline-state.ts` に足した。
- 記録が `pending` のままでも、プロダクトの exec branch が統合先に入っていれば、リポジトリ名と次の操作を示して断る（`cli:src/exec/repo-integration.ts` の `productWasIntegrated`）。登録簿とスケジュールで共通の検査から呼び、`--dry-run` でも同じ理由を示す。
- executor へ戻すときは、`unchanged` のプロダクトにも統合先を取り込んでから始める。スケジュールの run では、前の試行の `integrate.repos` を消す。
- 統合だけの再開と後片付けの判定は変えていない。
- ガイド 2 件（[[specdojo:exec-operation-guide|exec運用ガイド]]、[[specdojo:multi-repository-guide|複数リポジトリの運用ガイド]]）を日英で直し、翻訳元のハッシュを更新した。

### 5.2. 検証

- 統合テストを追加した。登録簿は `cli:tests/src/exec/register-resume-from-integration-repos.integration.test.ts`、スケジュールは `cli:tests/src/exec/pipeline-e2e-resume-repos.integration.test.ts` にある。変更の無いプロダクト、`branch-only`、一部だけ統合済み、merge と `ff` の直後に落ちた場合を確かめる。
- 再開・複数リポジトリに関わる統合テスト 126 件と、単体テスト 87 件が成功した。

### 5.3. 判断の理由

- 落ちた run を一度 `--resume` すると、取り込みで exec branch が統合先まで早送りされ、merge 済みのプロダクトが `unchanged` に見える。統合だけの再開の動きを変えない条件があるため取り込みは直さず、exec branch の reflog に残る以前の先端で見分けた。reflog を無効にしたリポジトリでは、この場合だけ見分けられない。
- プロジェクトの `merged` の記録と、統合の段が `succeeded` の run は、これまでどおり断る。

### 5.4. 残課題

- merge の直後に落ちた run を `--resume` で完了すると、上の早送りのため、merge 済みのプロダクトが `unchanged` と記録される。取り込んだ内容は失われないが、記録と trace は実際と食い違う。直すには統合だけの再開の動きを変える必要があるため、この項目では扱わない。別の項目での対応を判断する。

### 5.5. CHANGELOG に書く事項

- 区分: Fixed
- 文案: `repos` を宣言した project で、変更の無いプロダクトや `branch-only` のプロダクトがあると、何も統合していない run でも `--resume-from executor` が断られる不具合を直した。プロダクトの merge の直後に止まった run は、記録が `pending` のままでも Git の状態で確かめて断る。

### 5.6. 保護された設定の変更

- なし

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-29j1-audit-0210-code-changes]]
