---
specdojo:
  id: prj-0001:pjr-ckch-evidence-version-policy-docs
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: low
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-25T22:04:12Z"
  due_on: "2027-01-05"
  derived_from:
    - PJR-CD9K
  commit_type: docs
  commit_scope: docs
---

# PJR-CKCH 証跡と段の状態の版を上げるときの決まりを、ガイドと仕様に書く

## 1. 概要

版を上げた CLI は旧版と新版の両方を読み、古い記録は変換しないという決定を文書に反映する

## 2. 入力

- indie の決定（2026-12-26、PJR-CD9K）: 任意のキーの追加では版を上げない。意味・型・必須の変更、削除、改名では上げる。版を上げた CLI は新しい版で書き、両方を読む。旧版の読み取りは少なくとも次の minor 版まで残す。終わった run の記録は書き換えない
- 材料は PJR-MY8Z の対応結果の「PJR-CD9K 証跡と段の状態の版の互換性」

## 3. 完了条件

- 記録とイベントの版のガイドの対象に、`pipeline-state.json` と `evidence.json` が入り、決定の内容が日英で書いてある。
- タスク実行のシステム機能仕様の V-15 と「未決事項」が、決定に合わせて直っている。スキーマの版の標準の対象外の説明と食い違わない。
- コードは変えない。実際に版を上げるときに要る作業を、ガイドに短く書く。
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

- 元の項目: [[prj-0001:pjr-cd9k-evidence-schema-version-compat]]
