---
specdojo:
  id: prj-0001:pjr-mz88-init-exec-default-scope
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: decision
  item_status: open
  priority: high
  owner: PO
  registered_at: "2026-12-31T10:16:22Z"
---

# PJR-MZ88 init で agent の実行の設定を最初から入れる範囲を決める

## 1. 背景

init の直後は agent に実行を任せる設定が無く、使いたいときに init --exec の追加が要る。最初から入れる provider の範囲を決める

## 2. 入力

- indie の提案（2026-12-31）: 使いたいときにすぐ使えるように、全ての agent の設定を初期で入れておいたほうがよいのではないか
- PJR-EVNR の決定（2026-12）: init は provider とニックネームだけを聞き、ほかは要るときに足す
- 0.23.3 と 0.24.0 の開発版で確かめた: 選んだ provider の agent の定義と権限の設定は、今の init でも入る。足りないのは .specdojo/agent-members.yaml と .specdojo/exec-defaults.yaml の 2 ファイル
- 全 provider を入れると、難しい作業は claude、中くらいは codex、簡単な作業は opencode に振り分けられる。使わない道具にも仕事が回り、実行が止まる
- 後から 2 つ目の provider を init --exec で足しても、すでにある 2 ファイルには何も足されない。どの案でも直す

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
