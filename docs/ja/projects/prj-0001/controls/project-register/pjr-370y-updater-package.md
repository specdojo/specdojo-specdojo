---
specdojo:
  id: prj-0001:pjr-370y-updater-package
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-18T23:29:19Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-19T01:30:05Z"
  conclusion: cli の packages/update に更新の道具 @specdojo/update（specdojo-update）を作った。上げる先の版のお知らせから計画を作り、dry-run・yes・manual での停止・done・失敗時の戻し方の表示を持つ。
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

| No  | 作業                                                                                                                 | 担当               | 状態 | メモ                                                                                    |
| --- | -------------------------------------------------------------------------------------------------------------------- | ------------------ | ---- | --------------------------------------------------------------------------------------- |
| 1   | お知らせの段の形を広げる（`notice.schema.yaml`、本体の `src/notice/notice.ts` の表示）                               | DEV                | done | 文字列の段は `manual` として読む（後方互換）                                            |
| 2   | `register-sync-removal-0-19` を新しい形に書き直す                                                                    | DEV                | done | 取り込みは `run`、設定は `edit_config`、push・時刻合わせは `manual`                     |
| 3   | `packages/update` の `bin/`・`src/` を作る（計画・段の順・`--dry-run`・`--yes`・`--done`・戻し方・配った写しの記録） | DEV                | done | 本体のコードを読み込まない ES module の JavaScript                                      |
| 4   | `tests/packages/update/` の単体テストと、本体の `noticeStepText` のテスト                                            | DEV                | done | executor の sandbox ではスクリプトを起動できず未実行。親の検証（`test:unit`）で確かめる |
| 5   | `packages/update/README.md` に使い方を書く                                                                           | DEV                | done | -                                                                                       |
| 6   | 0.18.0 の試しのリポジトリから新しい版へ上げる結合テスト                                                              | オーケストレーター | open | 統合の後に手で流す（完了条件どおり。executor は実行できない）                           |

## 5. 対応結果

完了条件を作業の基準にした。cli の変更は次のとおり。

- `docs/specdojo/schemas/v1/notice.schema.yaml`: `steps` の各項目を「文字列」または段の object にした。段は `when`（`before_install`・`after_install`）、`version`（`installed`・`target`）、`description` と、`run`・`edit_config`・`manual` のどれか 1 つを持つ。`run` は `version` が要り、入れる前は `installed`、入れた後は `target` に限る。`edit_config` は `before_install` だけで `version` を持たない。
- `edit_config` で許す操作は `move`・`copy`・`delete`・`require_missing` の 4 つに決めた（任意の値を書き込む操作は持たない）。キーは project の設定の中の `.` 区切り。`move`・`copy` は元が無ければ何もせず、先に違う値があれば止まる。`require_missing` はキーがあれば書き換え全体をやめて `message` を示す。操作は写しの上で順に当て、すべて通ったときだけ 1 回書く。
- `templates/notices/register-sync-removal-0-19.yaml`: 時刻合わせ・古いブランチへの公開（`manual`）→ `register branch-merge`（`run`・installed）→ 統合ブランチのリモートへの反映と `sync` のブランチの作成と push（`manual`）→ `register_sync` を `sync` へ（`edit_config`。`register_sync.branch` があれば `require_missing` で止める）→ `register branch-push --dry-run`（`run`・target）→ commit と後片付け（`manual`）の 6 段にした。
- `src/notice/notice.ts`: `NoticeStep` 型と `noticeStepText` を足し、`update` の止まるときの手順と `notice apply` の作業内容の表で段の object を文にする。
- `packages/update/`: `bin/specdojo-update.js` と `src/`（`cli.js`・`run.js`・`plan.js`・`notices.js`・`edit-config.js`・`distributed-files.js`・`package-manager.js`・`version.js`・`system.js`）、テストが読む型の `.d.ts`、`README.md`。
  - 終了コードは 0（終わった・`--dry-run`）、1（失敗・計画を流せない）、2（人が行う段の前で止まった・確認が無い）とした。
  - 人が行う段は、端末では済ませたかを聞き、`--yes` や端末でないときは止まって `--done <project>:<notice>#<n>` で流し直すコマンドを示す。
  - `before_update` のお知らせが今の版で既に範囲に入って当てはまるときは、計画を流さずに古い版へ戻すよう示す。
  - 入れた後に本体の `specdojo update --files-only` を呼ぶ（`--yes` か端末でないときは `--no-interactive`）。その失敗は警告にとどめる。
- `tests/packages/update/`: `notices`・`plan`・`edit-config`・`distributed-files`・`run` の単体テスト。`tests/src/notice/notice.test.ts` に `noticeStepText` のテストを足した。
- `package.json`・`package-lock.json`・公開の workflow・`CHANGELOG.md` は変えていない。

CHANGELOG に書く事項（文案。`[Unreleased]` の「追加」と「変更」へ）:

- 追加: 更新の道具 `@specdojo/update`（コマンド `specdojo-update`）を足しました。`npx @specdojo/update@latest` で、上げる先の版の移行のお知らせから移行の計画を作って示し、確認してから「入れる前の段（今の版）→ 設定の書き換え → 新しい版を入れる → 入れた後の段（新しい版）→ 配った写しの確かめ」の順に流します。`--dry-run` で計画だけを示し、`--yes` で確認を省きます。人が行う段は流さずに止まり、済ませた後に `--done` で流し直します。途中で失敗したときは、流した段と戻し方を示して終了コード 1 で止まります（PJR-370Y）。
- 変更: 移行のお知らせの段（`steps`）に、流す時・流す版と、specdojo のサブコマンド（`run`）・設定のキーの付け替え（`edit_config`）・人が行う段（`manual`）を書けるようにしました。これまでの文字列の段は人が行う段として読みます。`register-sync-removal-0-19` は、記帳の取り込みと設定の書き換えを `@specdojo/update` が流す形にしました（PJR-370Y）。
- 0.18.0 から 0.19.0 へ上げるときは、0.18.0 の `specdojo update` ではなく `npx @specdojo/update@latest` を流してください（1 回だけ。0.18.0 の `update` は新しい形の段を読めず、入れる前に止まります）。

残課題（報告の `handoff` にも書いた）:

- `packages/update/bin/specdojo-update.js` の実行の属性（`755`）を sandbox で付けられなかった。npm は入れるときに bin へ付けるが、`docs-lint` にそろえるなら統合の後に `git update-index --chmod=+x` で付ける。
- 公開の workflow（`publish-update.yml`）の注記「bin は tsx 経由で実行する」は実装（ビルドの段を持たない JavaScript）と合わない。保護された設定のためオーケストレーターが直す。
- 0.18.0 の `specdojo update` は、0.19.0 のお知らせの段の object を文にできず「Cannot evaluate the migrations」で入れる前に止まる（入れずに止まるため安全）。リリースノートで `npx @specdojo/update` を案内する。
- 本体の `specdojo update` を道具を呼ぶだけにする次の todo では、`--files-only` を本体に残す（道具が呼ぶため。残さないと呼び合いになる）。
- 流し直すと計画の最初から流すため、`run` の段は流し直せる前提（`register branch-merge` は取り込み済みなら何もしない想定。結合テストで確かめる）。入れた後の人が行う段で止まり、流し直したときにお知らせが当てはまらなくなっていれば残りの段は計画に出ないため、止まるときに残りの段を示している。
- `edit_config` は設定を 2 つの空白の字下げの JSON で書き直す（元の字下げが違えば差分が広がる）。
- executor の sandbox では node のスクリプトを起動できず、単体テスト・型検査は親の検証に任せた。
- 結合テスト（作業内容の 6）は統合の後にオーケストレーターが流す。

オーケストレーターの確かめ（2026-12-19、`tmp/orchestrator/updater-trial/trial.sh`）: feature/prj-0001/updater-package から版を 0.19.0 にした tarball を作り、specdojo@0.18.0 と `register_sync` の残る試しのリポジトリで `specdojo-update` を流した。`--dry-run` は、当てはまるお知らせ、入れる前の段（0.18.0 で流す branch-merge と人の段）、設定の書き換え、導入、入れた後の段（0.19.0 で流す branch-push --dry-run と人の段）、配った写しの確かめの 8 段の計画を示し、何も変えなかった。`--yes` は 1 段目（人の段）で止まり、`--done <id>` で確かめる方法を示した（終了コード 2）。`--done` を渡すと 2 段目の branch-merge を 0.18.0 で流し、試しのリポジトリに古い専用ブランチのリモートが無いため失敗し、入れていないこと・設定を書き換えていないこと・残りの段を示して終了コード 1 で止まった。古い専用ブランチをリモートに置く準備は push が要り、オーケストレーターの権限で行えないため、設定の書き換え・導入・入れた後の段まで通す確かめは残る（単体テストでは確かめている）。

## 6. 関連ドキュメント

- 根拠: PJR-14Z3（更新の道具を別のパッケージにする決定）、PJR-YZEV（配った写しの記録と入れる前の確かめ）
- 影響先: cli の `docs/specdojo/schemas/v1/notice.schema.yaml`、`templates/notices/register-sync-removal-0-19.yaml`、`packages/update/`
- 追跡先: 本体の `specdojo update` を道具を呼ぶだけにする直しと、コマンドリファレンス・クイックスタートの直し（この項目の後の todo）
