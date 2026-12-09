---
specdojo:
  id: prj-0001:pjr-30w3-migration-entry-symlink-noop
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
  registered_at: "2026-12-08T14:50:58Z"
  block_reason: "parent validation failed: cli:test-integration"
  derived_from:
    - PJR-NTFS
---

# PJR-30W3 移行の入口が symlink 経由の起動で何もせずに終わる

## 1. 概要

migrate-records.js の入口の判定（import.meta.url と process.argv[1] の比較）が、node_modules/specdojo が symlink（npm link・pnpm）のときに一致せず、出力なし・終了コード 0 で何もしない。お知らせの案内どおりに流すと、移したと誤解する。

## 2. 入力

- 2026-12-08 に specdojo-specdojo で npm link した CLI に対し、node `node_modules/specdojo/dist/migrations/migrate-records.js` --project prj-0001 --dry-run を流すと、出力が空で終了コード 0 だった。readlink -f した実体のパスから流すと JSON の報告が出た
- 入口の判定は cli:src/migrations/migrate-records.ts の末尾の if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href)。同じ形の判定が他の `migrate-*.ts` にもあるかは未確認

## 3. 完了条件

- 配布する移行の入口（`cli:src/migrations/` の `migrate-records.ts`・`migrate-run-records.ts`・`migrate-record-layout.ts`・`migrate-trial-records.ts`）は、`node_modules/specdojo` が symlink（npm link・pnpm）を通して起動されても、実体のパスから起動したときと同じに動く。入口の判定は両方のパスの実体（`realpath`）で比べる。判定を 1 か所の関数にまとめるかは executor が決め、理由を個票の対応結果に書く。
- import されただけのとき（テストや別の入口から読み込まれたとき）は、今までどおり本処理を動かさない。
- 統合テストで、一時ディレクトリに作った symlink を通して `migrate-records.js --dry-run` を起動すると JSON の報告が出て、実体のパスから起動したときと同じ内容になることを確かめる。ほかの 3 つの入口も同じ形で確かめる。
- `cli:tools/` の `.mjs`（`check-register-push.mjs` など同じ形の判定を持つもの）は、symlink を通して起動される使い方があるかを確かめ、直すか直さない理由を個票の対応結果に書く。
- 移行のお知らせや移行の手順を書いた文書に、symlink の環境では実体のパスで流すよう案内している箇所があれば、新しい振る舞いに合わせる。
- 型検査・lint・単体テストを作業の中で流し、親の検証を通す。executor が手元で流す単体テストは、`SPECDOJO_REPO_` で始まる環境変数を外して流す（PJR-4FZY の SPL-07）。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作って区分と行の文案を書く（prj-0001 の運用メモの決まり）。
- 統合の後、オーケストレーターが dist を作り直し、specdojo-specdojo で `node node_modules/specdojo/dist/migrations/migrate-records.js --project prj-0001 --dry-run`（symlink を通す起動）が JSON の報告を出すことを確かめる。

## 4. 作業内容

| No  | 作業                                                                     | 担当                  | 状態 | メモ |
| --- | ------------------------------------------------------------------------ | --------------------- | ---- | ---- |
| 1   | 移行の入口 4 つの判定を実体のパスで比べる形に直す                        | executor              | open | -    |
| 2   | symlink を通した起動の統合テストを足す                                   | executor              | open | -    |
| 3   | `tools/` の同じ形の判定を確かめ、直すか理由を書く                        | executor              | open | -    |
| 4   | 統合の後に symlink を通した起動で `--dry-run` の報告が出ることを確かめる | specdojo-orchestrator | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
