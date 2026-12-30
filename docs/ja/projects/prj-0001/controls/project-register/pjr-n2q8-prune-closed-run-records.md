---
specdojo:
  id: prj-0001:pjr-n2q8-prune-closed-run-records
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-30T06:29:39Z"
  due_on: null
  completed_at: "2026-12-30T09:05:05Z"
  conclusion: 閉じて指定した日数がたった実行の記録をツリーから外す exec records prune を作った。cli の feature/lighten-run-records に統合した（未送信）。prj-0001 への適用は PJR-KFGX で行う
  derived_from:
    - PJR-KFGX
  depends_on:
    - PJR-VFGP
---

# PJR-N2Q8 閉じて指定した日数がたった実行の記録を、ツリーから外すコマンドを作る

## 1. 概要

PJR-A623 の案 B1。既定では動かない小さなコマンドにとどめ、採点の書き手の根拠になる記録は残す

## 2. 入力

- 決定は PJR-KD66、残す条件は PJR-A623 の「案 B」にある。2026-12-30 に indie が、記録の軽量化を勧めの案で進めることを承認した
- PJR-A623 の見込みでは、書き手の根拠を残しても増えるのは約 660 ファイルなので、索引は作らず、記録を残す形にする
- 統合先は cli の feature/lighten-run-records。コマンド名の例は exec records prune

## 3. 完了条件

- 項目が閉じて指定した日数がたった実行の記録を、作業ツリーと Git の追跡から外すコマンドがある。日数は引数で指定でき、commit は人が行う
- `--dry-run` で、何も変えずに、対象の項目・ファイルの件数・残す項目とその理由の件数を見られる
- 次の記録は外さない: 閉じていない項目、止まっていて再開できる run、作業ツリーが残っている run、今ある文書を最後に書いた run を持つ項目、文書ごとの最新の condense の結果を持つ項目、job・trial・CBT・`exec/events/`・`grade/`
- 閉じた時刻や、残す条件を確かめられない項目は外さず、理由を示す
- commit していない変更がある記録は外さず、理由を示す
- 外した後も、採点で書き手を探す処理の結果が変わらない。記録の検査・ダッシュボード・再開・監視がエラーにならない
- 外すと変わるもの（ダッシュボードの件数など）と、外した記録を Git の履歴から読む方法が、日本語と英語のガイドとコマンドリファレンスにある
- 上を自動テストで確かめてある。全体の検査は、親の検証で確かめる
- prj-0001 の記録は外さない。適用は PJR-KFGX で、対象を示して承認を得てから行う
- CHANGELOG は変えず、個票の対応結果の「CHANGELOG に書く事項」に区分と文案を書いてある

## 4. 作業内容

| No  | 作業                               | 担当 | 状態 | メモ                                                         |
| --- | ---------------------------------- | ---- | ---- | ------------------------------------------------------------ |
| 1   | 対象を選ぶ処理とコマンドを作る     | DEV  | done | `src/exec/records-prune.ts` に `exec records prune` を作った |
| 2   | 自動テストを足す                   | DEV  | done | テストは書いた。実行の結果は親の検証で確かめる               |
| 3   | ガイドとコマンドリファレンスを直す | DEV  | done | 日本語と英語の両方と、exec の画面仕様の文書を直した          |

## 5. 対応結果

### 5.1. 実施内容

- `exec records prune --older-than <days>` を足した。register の項目と schedule のタスクについて、閉じて指定した日数がたった記録を、作業ツリーと Git の追跡から外して stage する。commit はしない。
- 外す単位は項目とした。外してよいと確かめられない項目は残し、理由ごとに項目とファイルの件数を示す。`--dry-run` では何も変えない。
- 残す理由は、閉じていない・閉じた時刻が分からない・日数がたっていない・専用ブランチの記帳を取り込んでいない・作業ツリーが残る・commit していない変更がある・記録を読めない・再開できる・今ある文書を最後に書いた・書き換えたリポジトリが手元にない・文書ごとの最新の condense の結果を持つ、とした。
- `exec run` の実行中は、`--dry-run` を除いて止まる。
- 「今ある文書」に、登録簿の個票と実行の記録は数えない。どの run も個票を書くため、数えるとほとんどの項目が残る。個票と実行の記録は採点しないため、採点の対象になる文書の書き手は変わらない。
- 書き手を探す処理、condense の最新の結果を選ぶ処理、閉じた時刻を読む処理は、今の採点・型の改善・ログの削除と同じものを使う。索引は作っていない。
- 外すと変わることと、Git の履歴から読む方法を、ライフサイクルガイドとコマンドリファレンスの日本語と英語に書いた。
- prj-0001 の記録は外していない。

### 5.2. CHANGELOG に書く事項

- 区分: Added
- 文案（日本語）: `exec records prune --older-than <days>` を足した。閉じて指定した日数がたった項目の実行記録を、作業ツリーと Git の追跡から外す。人が呼んだときだけ動き、commit はしない。採点・型の改善・再開に要る記録は残し、理由を示す。`--dry-run` で対象を確かめられる。
- 文案（英語）: Added `exec records prune --older-than <days>`, which removes the execution records of items closed a given number of days ago from the working tree and Git tracking. It runs only when called and does not commit. Records that grading, kata improvement, or a resume still needs are kept, with the reason shown. Use `--dry-run` to check the targets first.

### 5.3. 残課題

- prj-0001 への適用は PJR-KFGX で、対象を示して承認を得てから行う。オーケストレーターが prj-0001 の写しで `--older-than 7 --dry-run` を流し、対象・件数・残す理由が出て、何も変わらないことは確かめてある。

## 6. 関連ドキュメント

- [[prj-0001:pjr-kfgx-lighten-run-records|PJR-KFGX]]: 元の項目。prj-0001 への適用を扱う
- [[prj-0001:pjr-a623-run-records-usage-survey|PJR-A623]]: 残す条件の調査
- [[prj-0001:pjr-kd66-project-repository-layout|PJR-KD66]]: 記録を減らす決定
- [[prj-0001:pjr-vfgp-expire-local-run-logs|PJR-VFGP]]: 閉じた時刻の数え方をそろえた、ログと計測の削除
- [[specdojo:plan-result-lifecycle-guide|plan/resultライフサイクルガイド]]: 手順、外すと変わること、履歴からの読み方
- [[specdojo:command-reference-exec|CLIコマンドリファレンス（exec）]]: コマンドの書式と動き
