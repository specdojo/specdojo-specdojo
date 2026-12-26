---
specdojo:
  id: prj-0001:pjr-qffb-agent-scenario-relative-dates
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: low
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-26T13:49:09Z"
  due_on: "2027-01-05"
  derived_from:
    - PJR-QRCH
  commit_type: test
  commit_scope: orchestrator
---

# PJR-QFFB オーケストレーターの試験のシナリオの期日を、流した日からの相対の日付にする

## 1. 概要

期日が 2026-11-30 に固定され、どの回も期日切れの確認が挟まるのを直す

## 2. 入力

- indie が 2026-12-26 夜に、朝まで自律的に進めることを任せた。その範囲でオーケストレーターが起票した
- PJR-QRCH の対応結果の直す候補 2

## 3. 完了条件

- オーケストレーターの試験（`test:agent`）のシナリオの期日が、流した日からの相対の日付になり、いつ流しても過去にならない。日付の境目（月末・年末・時差）で結果が変わらない。
- シナリオの意図（何を試すか）と、合格の判定は変えない。
- 日付の計算の部分に、agent を起動しないテストがある。実際の agent の試験は executor では流さず、未確認と書けばよい。
- 変更履歴のファイル・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 保護された設定の変更が要るときは、案を対応結果に書き、報告の `handoff` にも書く。
- 日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ                                            |
| --- | -------------------------------------- | ---- | ---- | ----------------------------------------------- |
| 1   | 今の動きを確かめ、直し方を決める       | DEV  | done | 期日は利用者の発言と期待値の 2 か所に固定だった |
| 2   | 直して、テストと文書（日英）をそろえる | DEV  | done | 文書は変更不要と判断した（理由は対応結果）      |
| 3   | 検証し、対応結果にまとめる             | DEV  | done | テスト・型検査・lint の実行は親の検証で確かめる |

## 5. 対応結果

### 実施内容

- `cli:tests/agent/helpers/orchestrator-scenario.ts`: 期日を、流した時刻の UTC の日付の 30 日後とした。1 回の実行ごとに一度だけ計算し、利用者の発言と個票の期待値で同じ値を使う。
- `cli:tests/agent/orchestrator-quick-start.agent.test.ts`: 実行ごとにシナリオを作り、その期待値を判定に渡す。
- `cli:tests/agent/helpers/orchestrator-scenario.test.ts`: agent を起動しないテストを足した。年末・短い月・うるう日・UTC の日付の境目と、UTC-12 から UTC+14 までの時差で期日が過去にならないこと、発言と期待値の期日が一致することを確かめる。

期日のほかの発言、判定する項目、合格の条件は変えていない。

### 選んだ理由

- 30 日後: 時差や日付をまたぐ実行でも過去にならない余裕があるため。
- 発言には計算済みの日付を書く: 「30 日後」と書くと、agent の日付の計算まで試すことになり、シナリオの意図が変わるため。
- Quick Start ガイドの期日は変えない: 対話の記録の例であり、試験はガイドの文を読み込まないため。

### 検証

- 実際の agent の試験（`npm run test:agent`）は流しておらず、期日切れの確認が挟まらなくなることは未確認である。
- 変えた TypeScript の 3 ファイルと個票は、Prettier の整形に合っている。`specdojo catalog validate` はエラーなし（今回の変更と関係のない警告だけ）。
- テスト・型検査・lint は executor では流していない。親の検証で確かめる。

### CHANGELOG に書く事項

なし（試験だけの変更で、利用者から見える動きは変わらない）。

### 保護された設定の変更

なし。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-qrch-orchestrator-agent-test-adoption]]
