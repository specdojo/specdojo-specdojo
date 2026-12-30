---
specdojo:
  id: prj-0001:pjr-f2y6-bench-project
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  owner: PM
  registered_at: "2026-12-30T00:05:04Z"
  derived_from:
    - PJR-KD66
  depends_on:
    - PJR-KD66
    - PJR-CT5Q
---

# PJR-F2Y6 prj-0004 と specdojo-bench を用意し、Muse の評価の一式を移す

## 1. 概要

ローカル LLM のベンチを、課題・環境・道具・結果をまとめて残せる専用のリポジトリと project に移す

## 2. 入力

- indie の依頼（2026-12-30）。「テスト環境やデータなどもそちらに保存できるので、プロジェクトリポジトリの肥大化を回避できるのではと思います」
- 移す素材は `tmp/orchestrator/muse15/`（道具を除いて 2.3 MB、Git の外）と、使い捨ての `worktrees/muse15-bench`・`worktrees/muse15-bench2`
- 課題に実際の実行記録を使っている。公開すると、モデルが正解を学習するおそれもあるため、最初は非公開にする
- GitHub のリポジトリを作る操作は indie が行う

## 3. 完了条件

- `specdojo-bench` が GitHub に非公開であり、課題と正解、環境の作り方、agent の設定、採点の道具、モデルごとの結果と集計を置く場所が決まっている
- `prj-0004` の登録簿・名簿・設定があり、`orchestrator brief` と `register add --dry-run` が動く
- Muse の評価の一式が入り、書いてある手順のとおりに 1 課題を測り直せる
- 認証情報や個人の情報が入っていない
- 公開の登録簿と実行記録に、課題の正解が書かれていない。`specdojo-bench` を公開するときに、正解を公開する範囲が決めてある
- 過去の gemma・qwen の評価の個票（PJR-HTAP・PJR-VQB5・PJR-WJPX・PJR-0ZAS・PJR-ZSJQ）を、結果の一覧から参照できる
- PJR-WQ29 には結論と参照先だけが残っている

## 4. 作業内容

| No  | 作業                                            | 担当 | 状態 | メモ         |
| --- | ----------------------------------------------- | ---- | ---- | ------------ |
| 1   | GitHub にリポジトリを作る                       | PO   | open | indie が行う |
| 2   | フォルダの構成を決め、prj-0004 の設定を用意する | PM   | open | -            |
| 3   | Muse の評価の一式を移し、1 課題を測り直す       | DEV  | open | -            |
| 4   | 過去の評価の一覧を作り、個票の参照先を直す      | PM   | open | -            |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
