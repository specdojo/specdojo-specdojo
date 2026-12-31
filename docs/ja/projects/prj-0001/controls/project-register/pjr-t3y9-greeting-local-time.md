---
specdojo:
  id: prj-0001:pjr-t3y9-greeting-local-time
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-31T11:29:52Z"
  completed_at: "2026-12-31T13:09:48Z"
  conclusion: 起動の合図に現地の日時と時間帯の区分を入れ、時刻に合う挨拶を選べるようにした（hotfix/0.23.4）
---

# PJR-T3Y9 起動時の挨拶を、起動した時刻に合わせる

## 1. 概要

npm run orch:opus で起動すると、時刻によらず「おはようございます」で始まる。合図に現地の時刻を入れ、時刻に合う挨拶にする

## 2. 入力

- indie の依頼（2026-12-31）
- 変える場所は cli の src/orchestrator/greeting.ts・launch.ts と src/shared/messages の orchestrator.greetingInstruction。今の合図の文に時刻は入っていない
- 0.23.4 に入れる（indie の合意、2026-12-31）

## 3. 完了条件

- `orchestrator launch`・`attach` の起動の合図に、起動した時の現地の日時と曜日が入る。時間帯は project の設定（`run.register_date_timezone`）を使い、無いか project が無いときは実行した環境の時間帯を使う。
- 合図の文が、時刻に合う挨拶を選ぶことと、時刻が分からないときや迷うときは時刻に依らない挨拶にすることを、日本語と英語で伝えている。
- 朝・昼・夕方・夜の境目の時刻と、時間帯が違う場合の単体テストがある。テストは今の時刻に左右されない。
- 合図は今までどおり 1 行で、`[specdojo]` で始まる。`--no-greeting` と、前の会話を続ける起動では何も渡さない。Windows で最初の指示を 1 行にまとめる場合も動く。
- コマンドリファレンスの説明が、日英とも動きに合っている。オーケストレーター本文に変更が要るときは、文案を個票の対応結果と報告の `handoff` に書き、保護された設定は変えない。
- 全件のテストは親の検証で確かめる。executor が流していないコマンドは、報告の `validations` に載せない。`CHANGELOG.md` は変えず、個票の対応結果に区分と文案を書く。

## 4. 作業内容

| No  | 作業                                             | 担当 | 状態 | メモ                                                      |
| --- | ------------------------------------------------ | ---- | ---- | --------------------------------------------------------- |
| 1   | 合図の文に現地の日時・曜日・時間帯の区分を入れる | DEV  | done | `greeting.ts`・`launch.ts`・`messages`（日英）            |
| 2   | 区分の境目と時間帯の違いの単体テストを足す       | DEV  | done | `greeting.test.ts`・`launch.test.ts`（対象の 2 本は通過） |
| 3   | コマンドリファレンス（オーケストレーター）を直す | DEV  | done | 日英。`attach` の節は `launch` と同じという記述のまま     |
| 4   | オーケストレーター本文の変更の要否を確かめる     | DEV  | done | 変更不要                                                  |

## 5. 対応結果

- `orchestrator launch`・`attach` の起動の合図に、起動した時の現地の日付・曜日・時刻（時間帯の名前つき）と時間帯の区分を入れ、時刻に合う挨拶を選び、分からないときや迷うときは時刻に依らない挨拶にするよう日英で伝えた。
- 時間帯は対象 project の `run.register_date_timezone` を使う。無いとき・使えない名前のとき・project が無いときは、実行した環境の時間帯を使う（使えない名前でも起動は止めない）。
- _ASSUMPTION_: 区分の境目は、朝 05:00〜10:59、昼 11:00〜16:59、夕方 17:00〜18:59、夜 19:00〜04:59 とした。指定が無かったため。違う境目にするときは `greetingPeriod` とコマンドリファレンスの表を直す。
- オーケストレーター本文は、合図の文が挨拶の選び方を伝えるため変更不要と判断した。保護された設定は変えていない。
- `CHANGELOG.md` は変えていない。0.23.4 の節への文案は次のとおり。
  - 区分: 不具合修正
  - 文案: `orchestrator launch`・`attach` の起動時の挨拶が、起動した時刻に合わないことがある問題を直しました。起動の合図に現地の日時と曜日を入れます。時間帯は `run.register_date_timezone`、無ければ実行した環境の時間帯です（PJR-T3Y9）。

## 6. 関連ドキュメント

- [[specdojo:command-reference-orchestrator|CLIコマンドリファレンス（オーケストレーター）]]
