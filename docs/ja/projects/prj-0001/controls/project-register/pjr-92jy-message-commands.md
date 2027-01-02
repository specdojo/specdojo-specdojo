---
specdojo:
  id: prj-0001:pjr-92jy-message-commands
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2027-01-02T04:26:48Z"
  block_reason: "parent validation failed: cli:lint-md-changed"
  derived_from:
    - PJR-V63J
  depends_on:
    - PJR-8WQ9
---

# PJR-92JY 伝言のコマンド orchestrator message を作る

## 1. 概要

送る・聞く・返す・読む・一覧・閉じる・消すの 7 つを、上限・期限・根拠・相手の状態の検査とともに作る

## 2. 入力

- 設計: PJR-EYM2 の対応結果（5.1〜5.13）と、決定 PJR-7T8H・PJR-69MN の 7。PJR-EYM2 の「indie が決めること」は、お勧めのとおり承認された
- 対象は cli だけ。0.25.0 向けなので、0.24.0 の CHANGELOG には混ぜない（CHANGELOG は develop へ取り込むときに書く）

## 3. 完了条件

- 設計の 5.2 の 7 つのコマンドがあり、安定度は `experimental`。`--user-record` は 6 段目で作るため、まだ受け付けない。
- 往復 3 回と 4 回目の拒否、期限切れ、二重の最終の返事の拒否、相手の不在（終了コード 3）、統括の返事の根拠の必須（`--basis` か `--needs-user`）が、設計の 5.5〜5.7 のとおりで、テストがある。
- `read` は、本文を引用の印つきで出し、制御文字を除き、承認ではないと添える。出し終えてから既読にする。
- executor・reporter の環境では使えない。登録簿・Git・実行には何も書かない。テストで確かめている。
- コマンドリファレンス（日本語・英語）に書いてある。全テストは親の検証で確かめる。

## 4. 作業内容

| No  | 作業                           | 担当 | 状態 | メモ |
| --- | ------------------------------ | ---- | ---- | ---- |
| 1   | コマンドを作る                 | DEV  | open | -    |
| 2   | 上限・期限・拒否のテストを書く | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
