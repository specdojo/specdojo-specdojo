---
specdojo:
  id: prj-0001:pjr-wdh0-regrade-fix-kata
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-24T22:08:42Z"
  due_on: "2027-01-05"
  derived_from:
    - PJR-TZA8
  commit_type: docs
  commit_scope: docs
---

# PJR-WDH0 採点の指摘の直し: rulebook・recipe・カタログのひな形

## 1. 概要

事実の台帳の扱いの分け方、カタログのひな形に抜けている項目と依存など、照合で当たっていた型の誤りを直す

## 2. 入力

- 2026-12-25 に indie が、直しの一覧を見た上で、型・仕様とガイド・完成例の順に直すことと、PJR-GVMG の Q-08・Q-09・Q-15 を除く問いをお勧めの案で進めることを承認した
- cli の変更は feature/regrade-1225-fixes に入れる

## 3. 完了条件

- [[prj-0001:pjr-f5cm-tza8-triage-kata]] の「直しの一覧」の R-01・R-02・R-03・R-04・R-05・R-06・R-07・R-08・R-09・R-10・R-11・R-12・R-13・R-14・R-15・R-16・R-17・R-18・R-19・R-20・R-21・R-22 を、書いてあるとおりに直してある。
- [[prj-0001:pjr-f5cm-tza8-triage-kata]] の「判断が要るもの」の Q-01・Q-02 を、「お勧めと理由」の案で直してある。
- [[prj-0001:pjr-4zz7-tza8-triage-samples]] の「判断が要るもの」の Q-12 を、「お勧めと理由」の案で直してある。
- PJR-4ZZ7 の Q-12 は `pm-orchestrator-playbook-rulebook` の 1 行を直す案である。
- prj-0001 のカタログに写っている同じ文は変えず、合わせる候補を対応結果に書く。
- 直す前に、指摘の箇所を今の本文・参照先・実装ともう一度照らしてある。もう直っているもの、前提が変わったものは直さず、理由を対応結果に書く。
- 一覧にない直しをしない。事実を新しく決めない。一覧の案どおりに直せないときは、直さずに理由と案を対応結果に書く。
- `ready` の文書を直すことは、一覧の範囲に限り indie が承認している。`status` は変えない。
- 実装は変えない。文書や型の内容を固定したテストが直しで落ちるときだけ、そのテストを合わせてある。
- 英語版がある日本語の文書を変えたら、同じ箇所の英語版も訳し直し、`translated_from` を更新する。`index stale-translations` で古い翻訳が 0 件になる。訳を直さずにハッシュだけを合わせない。
- 1 件ごとに、番号・直した文書と章・結果（直した・一部・見送り）を対応結果の表に書いてある。「CHANGELOG に書く事項」の小節に、利用者に配る型やガイドの変更の行の文案を書く。
- 保護された設定（`package.json`・`lefthook.yml`・`.specdojo/`・`pm-members.yaml` など）と `CHANGELOG.md` は変えない。
- 変えた範囲の整形・lint と、関係する単体テストが通る。全件のテストは親の検証で、`docs:build` と採点は統合の後にオーケストレーターが確かめる。

## 4. 作業内容

| No  | 作業                                             | 担当 | 状態 | メモ |
| --- | ------------------------------------------------ | ---- | ---- | ---- |
| 1   | 直す箇所を今の本文・参照先と照らし直す           | DEV  | open | -    |
| 2   | 番号ごとに直し、英語版と関係するテストをそろえる | DEV  | open | -    |
| 3   | 検証し、対応結果の表にまとめる                   | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-tza8-regrade-changed-deliverables]]
