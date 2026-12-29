---
specdojo:
  id: prj-0001:pjr-7qg0-security-guard-design
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: hard
  owner: ARC
  registered_at: "2026-12-29T00:08:34Z"
  due_on: "2027-01-12"
  derived_from:
    - PJR-K34B
  depends_on:
    - PJR-C8SB
---

# PJR-7QG0 agent の実行の守りの設計を sysd-execution-security に書く

## 1. 概要

守りの仕組みと理由、脅威・要件・守り・テスト・コードの対応、残る弱点を 1 冊にまとめる

## 2. 入力

- 要件は `nfr-security-safety`、仕様は `sf-execution-guard`。カタログの項目は `dct-system-design` の `sysd-execution-security`
- 複数の設計にかかる必須・禁止の規則は `sysd-cross-cutting-policy` が正本。`sysd-agent-settings` の provider 別の設定と重ねない

- `sf-execution-guard` の「未決事項」の Q-01・Q-02・Q-04 と、PJR-C8SB の対応結果「実装と食い違う点」の 6 件を照合する。直すか、要件の範囲を決め直すかの案を件ごとに書く。実装と要件の文書は、この項目では変えない
- 要件 18 件のうち、守りかテストの対応が無いものを、対応結果に一覧で書く

## 3. 完了条件

- `cli:docs/ja/product/040-system-design/sysd-execution-security.md` があり、`sysd-rulebook` の観点を満たす。`sysd-index` から辿れる
- 脅威・要件 ID・守り・テスト・コードの対応表があり、対応する守りかテストの無い要件が「未対応」と分かる
- 守りごとに、採った理由・止めない変化・残る範囲がある。残る弱点は種類と対策までにとどめる
- 検査は親の検証で確かめる

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ |
| --- | -------------------------------------- | ---- | ---- | ---- |
| 1   | 実装とテストを読み、設計と対応表を書く | ARC  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
