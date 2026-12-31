---
specdojo:
  id: prj-0001:pjr-t3y9-greeting-local-time
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-31T11:29:52Z"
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

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
