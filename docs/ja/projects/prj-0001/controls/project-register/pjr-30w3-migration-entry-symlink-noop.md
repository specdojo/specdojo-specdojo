---
specdojo:
  id: prj-0001:pjr-30w3-migration-entry-symlink-noop
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-08T14:50:58Z"
  completed_at: "2026-12-09T12:07:57Z"
  conclusion: 移行の入口 4 つの判定を実体のパスで比べる形にした。specdojo-specdojo の node_modules/specdojo の symlink を通した起動で --dry-run の報告が出ることを確かめ、specdojo-cli の develop へ取り込んだ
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

| No  | 作業                                                                     | 担当                  | 状態 | メモ                                           |
| --- | ------------------------------------------------------------------------ | --------------------- | ---- | ---------------------------------------------- |
| 1   | 移行の入口 4 つの判定を実体のパスで比べる形に直す                        | executor              | done | `cli:src/shared/is-main-module.ts` に集約      |
| 2   | symlink を通した起動の統合テストを足す                                   | executor              | done | 手元では未実行（親の検証で流す）               |
| 3   | `tools/` の同じ形の判定を確かめ、直すか理由を書く                        | executor              | done | 直さない。理由は対応結果                       |
| 4   | 統合の後に symlink を通した起動で `--dry-run` の報告が出ることを確かめる | specdojo-orchestrator | done | symlink を通した起動で報告が出ることを確かめた |

## 5. 対応結果

### 5.1. 実施内容

- 判定を `cli:src/shared/is-main-module.ts` の `isMainModule(import.meta.url)` にまとめた。`process.argv[1]` と モジュール自身のパスを両方 `realpathSync` で実体にして比べ、解決できないときは `false`（本処理を動かさない）にする。入口 4 つが同じ判定を持っていたため、1 か所にして食い違いを防ぐ。
- `migrate-records.ts`・`migrate-run-records.ts`・`migrate-record-layout.ts`・`migrate-trial-records.ts` の末尾の判定をこの関数に置き換え、不要になった `pathToFileURL` の import を外した。
- 統合テスト `cli:tests/src/migrations/migration-entry-symlink.integration.test.ts` を足した。一時ディレクトリに symlink を作り、4 つの入口の `--dry-run` が実体のパスからの起動と同じ内容（入口のパス表記を除く）の報告を出すこと、import されただけでは本処理が動かないことを確かめる。executor の手元ではコマンド実行の承認が得られず未実行で、親の検証（型検査・lint・単体・統合）に任せる。
- `cli:tools/` の `.mjs`（`check-register-push.mjs` 系・`protect-main-push.mjs` など）は同じ形の判定を持つが、`package.json` の `files` に含まれず配布されない。リポジトリの checkout から hook や npm script で直接起動する開発用で、`node_modules/specdojo` の symlink を通す使い方がないため直さない。
- 文書: 実体のパスで流すよう案内する箇所は、履歴の個票 `pjr-ntfs-notice-records-migration-0-15`（2026-12-09 時点の実行記録）にだけあり、過去の事実の記録なので変えない。お知らせ・手順の文書に該当箇所は見つからなかった。

### 5.2. CHANGELOG に書く事項

- 区分: Fixed
- 文案: 移行の入口（`migrate-records.js` ほか 3 つ）が、`node_modules/specdojo` が symlink（npm link・pnpm）のとき何も出力せず終了コード 0 で終わる問題を修正した。入口の判定を実体のパスで比べるようにした。

### 5.3. 残課題

- 作業 4: 統合後にオーケストレーターが dist を作り直し、specdojo-specdojo で symlink を通した `--dry-run` を確かめる。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
