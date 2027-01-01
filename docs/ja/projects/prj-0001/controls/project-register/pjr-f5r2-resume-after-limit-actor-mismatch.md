---
specdojo:
  id: prj-0001:pjr-f5r2-resume-after-limit-actor-mismatch
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: medium
  owner: DEV
  registered_at: "2027-01-01T07:19:55Z"
  completed_at: "2027-01-01T13:33:06Z"
  conclusion: 上限で止まったタスクの再開で、担当の食い違いと記録の消失を直した
---

# PJR-F5R2 上限で止まった schedule のタスクが、引き継ぎ先の重なりや停止の解除の後に再開できない

## 1. 課題内容

引き継ぎ先が元の担当と同じだと再開の準備で止まり、上限の記録も失う。別の者が停止を解除して再開すると、agent の作業の後で担当の食い違いになり、統合されずに残る

## 2. 入力

- 2027-01-01 の full-docs で、5 件が上限の解除の後に約 2 時間仕上がらなかった

## 3. 影響範囲

| 観点         | 影響                                                       |
| ------------ | ---------------------------------------------------------- |
| スコープ     | schedule のタスクの `exec resume` と `exec unblock`        |
| スケジュール | 0.24.0 の候補                                              |
| コスト       | 再開のやり直しで agent の利用枠を余分に使う                |
| 品質         | 上限で止まったタスクが、記録と担当の食い違いで仕上がらない |
| 関係者       | 上限のある agent で schedule を流す利用者                  |

## 4. 対応方針

| 項目     | 内容                                                                                                                                                                                                                                                                                                                         |
| -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 原因     | (1) `--fallback-executor-by` が元の担当と同じだと、上限の記録を消して止める。(2) 止まった段の記録が無いため、`--resume-from executor` が断られる。(3) 別の者が `exec unblock` した後の `exec resume` が、担当の照合に claim の持ち主でなく最後の記録の名前を使い、仕上げの前に止まる（`src/exec/run/lifecycle-commands.ts`） |
| 対応策   | 引き継ぎ先が元の担当と同じときは、引き継ぎなしで再開する。担当の照合は claim の持ち主で行う                                                                                                                                                                                                                                  |
| 依存事項 | なし                                                                                                                                                                                                                                                                                                                         |
| 完了条件 | 次の一覧のすべてを満たす                                                                                                                                                                                                                                                                                                     |

完了条件:

- `exec resume --due --on-rate-limit fallback --fallback-executor-by <nickname>` の対象に、引き継ぎ先と同じ担当のタスクが混じっていても、そのタスクは元の担当のまま再開する。使えない引き継ぎ先だったことを端末に示す。
- 準備の段で止まったときも、上限の記録と止まった段の記録を失わず、次の `exec resume --due` か `--task` で再開できる。
- claim の持ち主と違う者が `exec unblock` した後に `exec resume` すると、持ち主の担当のまま executor・reporter・統合・完了まで進む。`--take-over` の動きは変えない。
- 仕上げの前に担当の食い違いで止まるときは、`doing` のまま残さず block を記録し、再開の仕方を示す。
- 変えた動きのテストがあり、関係するテストが通る。全件のテストは親の検証で確かめる。
- `CHANGELOG.md` は変えず、利用者への影響を「CHANGELOG に書く事項」として対応結果に書く。

## 5. 対応結果

解決内容（`cli`）:

- 引き継ぎ先の重なり: schedule の `exec resume` では、`--fallback-executor-by`・`--fallback-reporter-by` が元の担当と同じタスクだけ、引き継ぎなしで元の担当のまま再開する。使えない引き継ぎ先だったことを `[fallback] Ignoring requested ...` の 1 行で示す。`exec run` で同じ agent を明示したときは、今までどおりエラーで止まる。
- 準備の段の停止: 再開のために解除した block を、上限と止まった段の記録ごと戻す。`--due` と `--task` のどちらでも、次の再開の対象になる。担当の指定の誤りのように例外を出さずに準備が失敗したときも、`doing` のまま残さない。
- 別の者の `exec unblock`: 再開した run は、最後の記録の名前ではなく claim の持ち主として完了まで進む。`--take-over` の判定は変えていない。
- 仕上げの前の担当の食い違い: 今の claim の持ち主の名前で block を記録し、再開のコマンドを理由に示す。pipeline のタスクは統合の段の記録を残すため、`exec resume --task` で agent を動かし直さずに統合から続けられる。

確認結果:

- 完了条件ごとのテストを `pipeline-e2e-resume-limit.integration.test.ts` と `pinned-rate-limit.test.ts` に足した。
- テスト・型検査・lint は executor では流していない。親の検証（`cli:test-integration`・`cli:test-unit`・`cli:typecheck`・`cli:lint-ts`）の結果で確かめる。

残る注意:

- 準備の失敗の原因が直らない間は、定時の `exec resume --due` が毎回同じタスクを試して失敗する。上限の記録を残して再開できるようにしたためで、agent は起動しない。
- この直しより前に上限の記録を失って `blocked` になったタスクは、自動では戻らない。

CHANGELOG に書く事項（不具合修正）:

- `exec resume` で `--fallback-executor-by`・`--fallback-reporter-by` が元の担当と同じタスクが混じると、そのタスクが再開できず、上限の記録も失う問題を直しました。そのタスクは案内を出し、引き継ぎなしで再開します。
- `exec resume` が agent の起動前に止まったとき、上限と止まった段の記録を残し、もう一度再開できるようにしました。
- claim の持ち主と違う人や agent が `exec unblock` した後の `exec resume` が、agent の作業の後で止まって統合されない問題を直しました。
- agent の実行中に claim の持ち主が変わって統合の前に止まったとき、`doing` のまま残さず、block と再開の仕方を記録するようにしました。

オーケストレーターの確かめと取り込み（2027-01-01）:

- block の復元・claim の持ち主・食い違いの記録・引き継ぎ先の扱いを 1 つずつ外すと、対応するテストが落ちた。
- 全テスト 12,529 件・型・lint の合格を確かめ、`f4b1dabe` で specdojo-cli の `develop` へ取り込んだ。0.24.0 に入る。

## 6. 関連ドキュメント

- [[prj-0001:pjr-1hkx-full-docs]]: 5 件のタスクで起きた作業
