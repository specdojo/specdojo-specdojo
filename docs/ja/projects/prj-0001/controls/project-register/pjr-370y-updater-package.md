---
specdojo:
  id: prj-0001:pjr-370y-updater-package
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-18T23:29:19Z"
  due_on: "2026-12-24"
  block_reason: "integrate failed: cli: cli: commit failed: markdown: packages/update/README.md 43ms (unchanged); tests/fixtures/d.yaml; Test Files  495 passed / 1 skipped (496); Tests  7442 passed / 5 skipped (7447);…"
  derived_from:
    - PJR-14Z3
---

# PJR-370Y 更新の道具 @specdojo/update を作り、移行をお知らせのデータとして流す

## 1. 概要

PJR-14Z3 の決定による。cli の packages/update に、上げる先の版のお知らせから移行の計画を作り、古い版の段・設定の書き換え・新しい版の導入・新しい版の段の順で流す道具を作る。

## 2. 入力

- 版の計画（indie、2026-12-19）: 0.19.0 に含める。期限は 12/24。間に合わなければ PJR-14Z3 の案 B に切り替える。
- package.json・lockfile・公開の workflow は、オーケストレーターが cli の feature/prj-0001/updater-package に用意した（保護された設定）。

## 3. 完了条件

- PJR-14Z3 の決定に従い、cli の `packages/update` に更新の道具 `@specdojo/update`（コマンド名 `specdojo-update`）を作る。`package.json`・`package-lock.json`・公開の workflow はオーケストレーターが統合先のブランチに用意してある（保護された設定のため executor は変えない。依存を足す必要があれば、案を個票の対応結果と報告の `handoff` に書く）。executor は `bin/`・`src/`・`README.md` とテストを書く。
- 道具は単体で動く（本体の `specdojo` のコードを読み込まない）。Node.js 22.17 以上で、ビルドの段を持たない ES module の JavaScript とする。
- 流れ: 利用リポジトリの今の版（`node_modules/specdojo/package.json`）と上げる先の版（既定 latest、`--to <spec>` で版・タグ・tarball）を比べ、上げる先のパッケージを一時の置き場に取り出して、その版のお知らせ（`templates/notices/*.yaml`）と CHANGELOG を読む。当てはまるお知らせの段から計画を作り、示して確認してから流す。順は「入れる前の段（今の版で流す）→ 設定の書き換え → 新しい版を入れる → 入れた後の段（新しい版で流す）」。最後に、すべきこと（オーケストレーターなどの再起動、配った写しの確かめ）を示す。
- お知らせの段の形を広げる。各段は、流す時（`before_install`・`after_install`）、流す版（`installed`・`target`）、`run`（specdojo のサブコマンドの引数の並び）・`edit_config`（JSON のキーの名前の付け替えなど、許す操作は決めて記録する）・`manual`（人が行う段。示すだけで流さない）のどれか 1 つを持つ。`notice.schema.yaml` を直し、今の文の `steps` は `manual` として読めるようにする（後方互換）。`register-sync-removal-0-19` を新しい形に書き直す（取り込みは installed の `register branch-merge`、設定の書き換えは `edit_config`、ブランチの作成と push・ほかの人との時刻合わせは `manual`）。
- `--dry-run`（計画だけを示し、何も変えない）と `--yes`（確認を省く）を持つ。`manual` の段が残る計画は、`--yes` でもその段の前で止まり、済ませてから流し直すよう示す。途中で失敗したら、それまでに流した段と、戻し方（入れる前なら何も変わっていないこと、入れた後なら前の版に戻すコマンド）を示して終了コード 1 で止まる。
- 配った写しの記録（`.specdojo/distributed-files.json`、PJR-YZEV）は本体の形のまま読み書きでき、更新の後の写しの確かめを道具から本体の `specdojo update --files-only` を呼んで行う。
- `tests/packages/update/` に単体テスト（計画の組み立て、段の順、`manual` での停止、`--dry-run` で何も変えないこと、失敗時の戻し方の表示、お知らせの後方互換）を足し、`npm run test:unit` で流れるようにする。`register_sync` が残る 0.18.0 の試しのリポジトリから新しい版へ上げる結合テストは、オーケストレーターが統合の後に手で流して確かめる。
- `packages/update/README.md` に使い方を書く。`CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」に文案を書く。型検査・テスト・lint は親の検証で通す。
- 本体の `specdojo update` を道具を呼ぶだけにする直しと、文書（コマンドリファレンス・クイックスタート）の直しは、別の todo（この項目の後）で行う。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
