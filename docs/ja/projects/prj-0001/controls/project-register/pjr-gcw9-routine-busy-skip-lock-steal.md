---
specdojo:
  id: prj-0001:pjr-gcw9-routine-busy-skip-lock-steal
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-25T21:59:12Z"
  due_on: "2026-12-28"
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

| No  | 作業                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------- | ---- | ---- | ---- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | open | -    |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | open | -    |
| 3   | 検証し、対応結果にまとめる                   | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-xaw2-audit-register-and-routine-spec-conformance]]
