---
specdojo:
  id: prj-0001:pjr-d0aa-dry-run-items-on-sync-branch
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-30T00:56:19Z"
  block_reason: "parent validation failed: cli:test-integration"
---

# PJR-D0AA register の --dry-run が、専用ブランチにだけある項目を見つけられずに止まる

## 1. 概要

sync を有効にした project で、起票したばかりの項目を --from や --depends-on に指定して --dry-run を流すと「見つからない」と誤って止まる。--commit では正しく動く

## 2. 入力

- 2026-12-30 に prj-0001 で起きた。PJR-KD66 を起票した直後に、`register add --batch <file> --dry-run`（`from: [PJR-KD66]`）が `Derived-from item not found` で止まり、同じファイルを `--commit` で流すと通った
- `--commit` は登録簿の専用ブランチの作業ツリーで記帳し、`--dry-run` は今の作業ツリーの登録簿を読むためと見られる。判定は `cli:src/register/derivation.ts` の `configuredItemIds` にある
- 0.23.1 に入れる。`hotfix/0.23.1` へ統合する

## 3. 完了条件

- sync を有効にした project で、専用ブランチにだけある項目を `--from`・`--depends-on` に指定した `register add --dry-run`（1 件と `--batch` の両方）が、`--commit` と同じ判定で通る
- どこにも無い項目を指定したときは、今までどおり止まる
- `register update --dry-run`・`register close --dry-run` など、項目を探すほかの `--dry-run` に同じ食い違いが無いかを確かめ、あれば直してある。範囲と結果を報告に書いてある
- `--dry-run` は、ファイル・ブランチ・専用の作業ツリーのどれも変えない
- sync が無効の project の動きは変わらない
- 上を自動テストで確かめてある。全体の検査は親の検証で確かめる
- CHANGELOG は変えず、載せる文案を申し送りに書いてある

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ |
| --- | -------------------------------------- | ---- | ---- | ---- |
| 1   | 判定の食い違いを直し、自動テストを足す | DEV  | open | -    |
| 2   | ほかの `--dry-run` を確かめる          | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
