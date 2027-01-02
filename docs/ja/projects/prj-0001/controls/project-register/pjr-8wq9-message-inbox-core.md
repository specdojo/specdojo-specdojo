---
specdojo:
  id: prj-0001:pjr-8wq9-message-inbox-core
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
  registered_at: "2027-01-02T04:25:33Z"
  derived_from:
    - PJR-V63J
---

# PJR-8WQ9 伝言の受信箱・宛先・設定の部品を作る

## 1. 概要

統括のリポジトリの Git の共通ディレクトリに置く受信箱の読み書きと、宛先の決め方、設定 coordinator.messages を作る

## 2. 入力

- 設計: PJR-EYM2 の対応結果（5.1〜5.13）と、決定 PJR-7T8H・PJR-69MN の 7。PJR-EYM2 の「indie が決めること」は、お勧めのとおり承認された
- 対象は cli だけ。0.25.0 向けなので、0.24.0 の CHANGELOG には混ぜない（CHANGELOG は develop へ取り込むときに書く）

## 3. 完了条件

- 設定 `coordinator.messages.enabled`（既定 `false`）が schema と型にあり、書かない project の動きは変わらない。
- 受信箱の置き場・形式・権限（`0700`・`0600`）・版の扱いが設計の 5.3 のとおりで、本文を後から書き換える関数が無い。
- 宛先は設計の 5.4 のとおり、統括の `manages` と個別の `coordinated_by` の両方がそろうときだけ決まる。同じ ID の別のリポジトリを取り違えない。個別どうしには送れない。
- 結合テストで、作業ツリー 2 つ・リポジトリ 2 つ・同時の書き込み（同じ通し番号を 2 者が取る）・書きかけの JSON・知らない版を確かめている。
- コマンドはまだ足さない。コマンドリファレンスの設定の章（日本語・英語）に「試験的」と書いてある。全テストは親の検証で確かめる。

## 4. 作業内容

| No  | 作業             | 担当 | 状態 | メモ |
| --- | ---------------- | ---- | ---- | ---- |
| 1   | 部品と設定を作る | DEV  | open | -    |
| 2   | 結合テストを書く | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
