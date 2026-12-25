---
specdojo:
  id: prj-0001:pjr-6jdc-onboarding-first-run-fixes
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-25T22:00:03Z"
  due_on: "2026-12-28"
  derived_from:
    - PJR-PZVF
  commit_type: fix
  commit_scope: init
---

# PJR-6JDC 初めての導入で、案内どおりに進めない所を直す

## 1. 概要

init の一括の設定でニックネームが保存されない、案内するブランチの名前が違う、次の手順の順が逆、という 3 つと軽い文の誤りを直す

## 2. 入力

- 2026-12-26 の監査で見つかり、indie が同じ日に起票と対応を承認した
- PZVF の No 1（npm の 0.21.0 で再現済み）: `init --yes --nickname <名前>` の後も `orchestrator brief` が `missing-nickname` を出す
- No 2（再現済み）: README と Quick Start は `git init -b develop` で始めるが、brief は `project/prj-0001/develop` を作るよう案内する。`init` は `integration_branch` を書かない
- No 3（再現済み）: init の「次の手順」は commit より起動を先に案内する。commit の無いまま brief の案内に従うと、ブランチの作成が失敗する
- 軽い指摘は PZVF の対応結果の表の No 6〜17 にある

## 3. 完了条件

- No 1: 一括の設定でも、渡したニックネームを手元の設定に保存し、直後の brief が注意を出さない。既にある手元の設定のほかの値は消さない。
- No 2: README・Quick Start・init・brief の案内するブランチが 1 つにそろう。どちらにそろえるかは、既存の利用者の設定を変えない方を選び、理由を書く。複数の project を同じリポジトリに置く場合も説明できる形にする。
- No 3: 「次の手順」は commit を先に案内する。commit が無いときの brief は、先に commit することを案内する。
- 軽い指摘のうち、文を直すだけで済むものを日英で直し、直したもの・見送ったものを表にする。No 5（英語の設定での置き場）は動きを変えず、置き場と理由を英語の README と Quick Start に 1 文足す。
- 一時のリポジトリで `init --yes` から `register add` まで日英で流し、案内どおりに進めることを確かめる統合テストがある。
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

- 元の項目: [[prj-0001:pjr-pzvf-trial-0210-first-user]]
