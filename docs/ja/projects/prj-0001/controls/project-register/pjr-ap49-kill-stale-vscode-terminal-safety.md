---
specdojo:
  id: prj-0001:pjr-ap49-kill-stale-vscode-terminal-safety
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-20T12:50:44Z"
  due_on: "2026-12-26"
  derived_from:
    - PJR-12WY
---

# PJR-AP49 kill-stale-vscode.sh がターミナルで流している実行を止めうる

## 1. 課題内容

古い VS Code Server の子孫をまとめて止めるため、古いウィンドウのターミナルや Claude 拡張で流している exec run などを、通信していない瞬間に止めうる。自動で流すときは server と拡張のホストだけを止め、ターミナルの下は一覧に出すだけにする。

## 2. 入力

- 外部のレビュー（ChatGPT による 0.19.1 のリリースレビュー、2026-12-20）の改善提案。オーケストレーターが cli の develop の実物と照らし合わせて当たっていると確かめ、indie が起票を承認した。
- 確かめたこと: 止める対象に子孫をまとめて入れ、守りは子孫の通信の接続（ss）の有無だけ。postAttachCommand で接続のたびに自動で流れる。Claude 拡張の claude は ~/.vscode-server/extensions/ の下にあり、親を失うと vscode-server 系と判定される。tmux から起動したものは対象にならない（このセッションの親で確かめた）。
- indie の情報: 最近は tmux でつなぐため問題は起きていない。止めないと一時期プロセスがどんどん溜まった。VS Code 側で直ったという情報は見つからず、止める処理は残す。

## 3. 影響範囲

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 関係者       | _TODO_ |

## 4. 対応方針

| 項目     | 内容   |
| -------- | ------ |
| 原因     | _TODO_ |
| 対応策   | _TODO_ |
| 依存事項 | _TODO_ |
| 完了条件 | _TODO_ |

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
