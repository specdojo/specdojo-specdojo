---
specdojo:
  id: prj-0001:pjr-k34b-agent-guard-responsibility-and-criteria
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: decision
  item_status: open
  priority: high
  owner: PO
  registered_at: "2026-12-28T17:48:37Z"
  due_on: "2027-01-05"
  derived_from:
    - PJR-C1BV
---

# PJR-K34B agent の実行の守りの受け持ちと、新しい抜け道への対応の基準を決める

## 1. 背景

PJR-C1BV の案を採るか。SpecDojo は開発の過程の整合性、実行環境は agent のできること、利用者は環境の選択を受け持つ。守りを 4 種類に限り、直す・書く・何もしないを選ぶ基準を持つ

## 2. 入力

- 案の全文は PJR-C1BV の対応結果。オーケストレーターのお勧めは次のとおり
- 分担と 4 種類を採り、ガイドの差分の案 1〜4 を 0.23.0 に入れる
- 判断の基準は、開発の側の文書として specdojo-cli の CONTRIBUTING.md に置き、SECURITY.md に報告の対象を書く
- やめてよいものの候補（stash の比較・core.fsmonitor の無効化）は、確かめる項目を起票し、結果を見て決める
- まとめる実装 3 件（provider の設定の置き場の宣言・拒否の一覧の生成・specdojo git の通す形の一覧）は 0.23.0 に入れず、後の版で設計から始める
- 各 run が commit と統合の直前に Git の設定を比べ直す案（PJR-2R1E の案 B）は、種類 A に当たるため採り、0.23.0 で実装する

## 3. 検討した選択肢

| 選択肢 | 内容   | 利点   | 懸念   |
| ------ | ------ | ------ | ------ |
| A      | _TODO_ | _TODO_ | _TODO_ |

## 4. 決定内容

_TODO_: 採択した内容を明確に記載する。

## 5. 採択理由

- _TODO_: 判断根拠を記載する。

## 6. 承認

| 項目     | 内容   |
| -------- | ------ |
| 決定者   | _TODO_ |
| 決定日   | _TODO_ |
| 承認方式 | _TODO_ |
| 証跡     | _TODO_ |

- 承認方式は `commit` または `PR` を記載する。`PR` の場合は証跡に PR URL と merge SHA を本文テキストで記載する。
- 不可逆・高リスク・framework schema 破壊的変更に該当する決定は `PR` 方式で承認する。

## 7. 影響範囲とフォローアップ

| 項目       | 内容   |
| ---------- | ------ |
| 影響範囲   | _TODO_ |
| 必要な対応 | _TODO_ |
| 追跡先     | _TODO_ |

## 8. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
