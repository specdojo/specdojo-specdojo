---
specdojo:
  id: prj-0001:pjr-0etk-agent-cli-role-guard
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
  registered_at: "2026-12-25T21:58:24Z"
  due_on: "2026-12-28"
  derived_from:
    - PJR-E5GJ
  commit_type: fix
  commit_scope: exec
---

# PJR-0ETK agent が specdojo のコマンドから commit や状態遷移をできないようにする

## 1. 概要

executor などの agent が specdojo git・register・exec run を通じて、許されない commit・別リポジトリの操作・状態遷移をできる穴を、CLI の入口で塞ぐ

## 2. 入力

- 2026-12-26 の監査で見つかり、indie が同じ日に起票と対応を承認した
- E5GJ の F-01（確認済み）: `src/git/git.ts` は `SPECDOJO_AGENT_ROLE` を見ない。agent が commit・reset・config などと、`-C` で作業の場所の外のリポジトリの操作をできる
- E5GJ の F-06（推測）: agent が register close・register add --commit・register branch-push・exec run・config scaffold --force などを実行できる。拒むのは `guarded-push` と同期ブランチの取り込みだけ
- `specdojo git` は worktree で並行して動く run と同じロックに並べるための入口で、オーケストレーターは使い続ける

## 3. 完了条件

- `SPECDOJO_AGENT_ROLE` がある環境では、`specdojo git` は読み取りのコマンドだけを通し、書き込みのコマンドと、`-C`・`-c`・`--git-dir`・`--work-tree` による別の場所・設定の指定を拒む。拒む文に理由と、runner が commit することを書く。
- 同じ環境で、登録簿の状態遷移・起票・push、exec の実行と記帳、設定の書き出しなど、runner が担う操作を CLI の入口で拒む。読み取りと検査（`exec validate`・`index`・`kata show`・`trace` の読み取りなど）は通す。
- 先に、agent の環境で今使われている書き込みのコマンドを plan・agent の定義・skill・Job・hook・runner の子プロセスから洗い出して対応結果に一覧にし、正しい使い方（個票の本文の記入、runner が agent の環境を引き継いで起動する処理など）を壊さない。
- 新しいコマンドが増えたときに既定で拒む形にするか、一覧に足す形にするかを選び、理由を書く。
- 拒む場合と通す場合のテストがある。`SPECDOJO_AGENT_ROLE` が無い人とオーケストレーターの操作は変わらない。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 保護された設定の変更が要るときは、案を対応結果に書き、報告の `handoff` にも書く。
- 日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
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

- 元の項目: [[prj-0001:pjr-e5gj-audit-agent-permission-guards]]
