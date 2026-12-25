---
specdojo:
  id: prj-0001:pjr-gcw9-routine-busy-skip-lock-steal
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
  registered_at: "2026-12-25T21:59:12Z"
  due_on: "2026-12-28"
  completed_at: "2026-12-25T23:37:17Z"
  conclusion: busy で飛ばした回に完了の印を付けず次の回が流すようにし、長い実行のロックが奪われないようにした。状態はほかの実行の記録を消さずに書く
  derived_from:
    - PJR-XAW2
  commit_type: fix
  commit_scope: routine
---

# PJR-GCW9 定期実行の、流し直されない skip とロックの奪い合いを直す

## 1. 概要

同期を使う project で busy の skip に完了の印が付いて流し直されない不具合と、1 時間を超える実行のロックが奪われる不具合を直す

## 2. 入力

- 2026-12-26 の監査で見つかり、indie が同じ日に起票と対応を承認した
- XAW2 の I1: `src/routine/routine.ts` は busy の skip の回でも `publishRoutineOccurrence` を呼び、lease に `state: done` を書いて push する。次の回が「済んだ回」とみなして流し直さない（コードで確かめた。再現は未実施）
- XAW2 の I2: `acquireRoutineLock` は作成から 1 時間を超えたロックを、持ち主が生きていても奪う。先の実行が起動時の状態を書き戻し、後の実行の記録が消える
- 再現の手順は PJR-XAW2 の対応結果の「重いものの再現の手順」にある

## 3. 完了条件

- I1・I2 を再現するテストを先に書き、直す前に落ち、直した後に通ることを確かめる。
- busy の skip で流し直しを待つ回には完了の印を付けず、次の `routine run --due` がその回を流す。上限の回数に達して諦めた回の扱いは今の決まりのままとする。ほかの clone との二重の起動を防ぐ働きは保つ。
- 長い実行が続いている間は、ロックを古いとみなして奪わない。持ち主のプロセスが落ちたロックは、これまでどおり回収できる。Windows でも判定できる方法にする。
- 状態の書き込みが、ほかの実行の記録を消さない。
- XAW2 の軽い指摘のうち、定期実行ガイドと食い違う I3・I7 は、直すなら同じ範囲で直し、残すなら理由を書く。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 保護された設定の変更が要るときは、案を対応結果に書き、報告の `handoff` にも書く。
- 日本語の文書を直して英訳があれば `docs/en` も同じ内容に直し、翻訳元のハッシュを更新する。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                                                                   |
| --- | -------------------------------------------- | ---- | ---- | -------------------------------------------------------------------------------------- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | I1・I2 を再現するテストを先に書き、直す前に 2 件とも落ちることを確かめて直し方を決めた |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | done | I1・I2・I3 を直し、I7 は文書を実装に合わせた。ガイドとリファレンスの日英をそろえた     |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | 変えた範囲のテスト・型検査・整形を流した。全件のテストと lint は親の検証で確かめる     |

## 5. 対応結果

### 5.1. 実施内容

I1・I2 を再現するテストを先に書き、直す前に落ち、直した後に通ることを確かめた。

| 指摘 | 直す前に起きたこと（再現した）                                                                                   | 直し方                                                                                                                                                                                                                      |
| ---- | ---------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| I1   | busy の skip の後、リモートの lease が `state: done`・`result: skipped` になった                                 | 流し直しを待つ回（`retry_pending`）は完了の印を出さず、取った実行中の印を消す commit を push する（`releaseRoutineLease`）。上限に達した回・precondition の skip・`missed_run: skip` の回は今までどおり完了の印を付ける     |
| I2   | 作成から 2 時間たった lock を、持ち主が生きているのに 2 つ目の `routine run` が奪い、同じ routine を並行に流した | lock を共有の `cross-process-lock` に替えた。持ち主の PID と token を `owner.json` に持ち、別プロセスの heartbeat が 5 秒ごとに更新する。更新が 30 秒止まった lock だけを回収する                                           |
| I2   | 長い実行が終わりに起動時の状態を丸ごと書き戻し、その間にほかの実行が書いた routine の記録が消えた                | 状態は書く直前に読み直し、対象の routine の記録だけを差し替えて、一時ファイル経由で置き換える（`writeRoutineStateEntry`）。lock を取った後に状態を読み直して回を選び直し、直前の実行が済ませた回をもう一度流さない          |
| I3   | `routine validate` が最上位・`trigger`・`policy` の知らないキーを通した（コードで確かめた）                      | 3 か所の知らないキーを検証エラーにした。プロジェクトと cli の `rtn-*.yaml` 15 件に該当するキーは無い                                                                                                                        |
| I7   | `policy.overlap` はどこからも読まれない                                                                          | 実装は変えず、文書を実装に合わせた。ガイドの表と本文を「予約のキーで動きは変わらない。重複起動は lock が常に防ぐ」に直し、schema に同じ説明を足した。キーを消すと既存の 13 件の定義が検証エラーになるため、受け付けは残した |

Windows での判定: lock の生死は、heartbeat のプロセスが持ち主の PID を `process.kill(pid, 0)` で確かめ、lock のディレクトリの更新時刻を進めることで見る。どちらも Node が Windows で同じに扱い、`exec run` の実行ロックが既に同じ仕組みで動いている。Windows の実機では流していない。

ほかの clone との二重の起動: 取った回は実行の間、実行中の印で守られる。busy の skip で印を消した後は、その回は誰も流していないため、ほかの clone が取って流してよい。ほかの clone が先に完了した回は、次の `routine run --due` が完了の印を見て済んだ回とする（今までどおり）。

### 5.2. 迷った点と選んだ理由

- busy の skip の印: 「印を消す」と「印に流し直し待ちを書く」のうち、消す方を選んだ。印の状態を増やすと、古い版の clone が知らない状態を読むことになる。消せば「印が無い回は空いている」という今の決まりだけで全 clone が正しく動く。
- 印を消す push の失敗: 警告と履歴の `reason` を残して続ける。印は `policy.lease_ttl`（既定 6 時間）で期限が切れ、その後に取り直せる。手元の `busy_skip_count` は進むため、流し直しは続く。
- lock の古さの判定: 持ち主の PID の生死を直接見る方法は、PID が使い回されると落ちた持ち主の lock を回収できない。heartbeat の更新時刻で見る方法は `exec run` の実行ロックと同じで、PID の使い回しに影響されない。
- 0.21.0 までの lock（`owner.json` が無い）: 旧版の実行が残っている間に奪わないよう、当時と同じ 1 時間の決まりを当てる。
- I3 は直す方を選んだ。`routine.schema.yaml` が既に禁じているキーであり、綴りを誤った `policy` が黙って既定の動きで流れる方が害が大きい。

### 5.3. 成果物

- `cli:src/routine/routine.ts`: lock の取り方、状態の書き込み、lock の後の選び直し、busy の skip で印を返す処理。
- `cli:src/routine/sync.ts`: `releaseRoutineLease` を足した。
- `cli:src/routine/definition.ts`: 知らないキーの検証。
- `cli:tests/src/routine/routine-sync.integration.test.ts`: I1・I2 を CLI で再現するテスト 2 件。
- `cli:tests/src/routine/run-lock.test.ts`: lock（持ち主の記録、長い実行、落ちた持ち主の回収、旧版の lock）、状態の書き込み、知らないキーの単体テスト 7 件。
- `cli:docs/specdojo/schemas/v1/routine.schema.yaml`: `policy.overlap` の説明。
- [[specdojo:routine-operation-guide|routine運用ガイド]] と [[specdojo:command-reference-exec|CLIコマンドリファレンス（exec）]] の日本語と英語。英語の `translated_from.source_hash` と `date` を更新した。

### 5.4. 検証

- 直す前: 新しい統合テスト 2 件が落ちた。I1 はリモートの lease が `state: done`・`result: skipped`、I2 は 2 つ目の実行が `Another routine run is in progress` で止まらずに Job を流した。
- 直した後: `npx vitest run --config vitest.integration.config.ts tests/src/routine/routine-sync.integration.test.ts` が 13 件通った。`npx vitest run --config vitest.unit.config.ts tests/src/routine` が 77 件通った。
- `npm run typecheck` は通った。`npx eslint src/routine tests/src/routine` はエラー 0 件（関数の行数の警告 2 件は、直す前からある `registerRoutineCommands` とその中の action）。変えたファイルは `npx prettier --write` で整形した。
- 全件のテスト・lint・文書の検査は親の検証で確かめる。

### 5.5. CHANGELOG に書く事項

- Fixed: 同期を使う project で、busy で skip した routine の回に完了の印が付き、どの clone でも流し直されなかった不具合を直した。流し直しを待つ回は印を外し、次の `routine run --due` が流す。
- Fixed: 1 時間を超える `routine run` の lock が奪われ、routine が並行に流れて状態の記録が消える不具合を直した。lock は実行中のプロセスが更新し続け、落ちたプロセスの lock は 30 秒後に回収する。状態は routine ごとに書く。
- Changed: `routine validate` と routine の読み込みが、`rtn-*.yaml` の最上位・`trigger`・`policy` にあるスキーマにないキーを検証エラーにする。該当する routine は直すまで実行されない。

### 5.6. 残課題

- 保護された設定の変更は要らない。
- I1 が起きるのは、busy で skip する Job（`task.command` の command Job と agent の Job）である。`task.steps` の Job は project の lock を待つため、もともと busy の skip にならない。ガイドの「due判定と実行」の「待機せず」の説明はこの違いを書いていない。今回の範囲の外として残した。
- Windows の実機と、実際の 1 時間を超える実行では確かめていない。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-xaw2-audit-register-and-routine-spec-conformance]]
