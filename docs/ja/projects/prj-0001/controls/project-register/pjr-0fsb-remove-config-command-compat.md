---
specdojo:
  id: prj-0001:pjr-0fsb-remove-config-command-compat
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  owner: DEV
  registered_at: "2026-12-17T21:25:27Z"
  due_on: "2026-12-24"
  block_reason: "executor reported incomplete: Removed register_sync, the legacy agent-settings locations, and exec scaffold in 0.19.0; each now stops with an error that says what to do instead. Kept the compat that r…"
  derived_from:
    - PJR-XFVY
---

# PJR-0FSB 設定とコマンドの互換の名前を外し、案内付きのエラーにする

## 1. 概要

register_sync・旧設定の置き場・exec scaffold を 0.19.0 で外す。記録を読む互換は残す

## 2. 入力

- 利用者の決定（indie、2026-12-18）: 設定とコマンドの互換は 0.19.0 で外し、記録を読む互換は残す

## 3. 完了条件

PJR-XFVY の決定 2 に従う。外すのは設定とコマンドの互換だけで、記録を読む互換は残す。

- `register_sync` が設定にあると、共有の設定・手元の設定のどちらでも、読み込みがエラーで止まる。文言に、`sync` への書き換え方と移行の手順の場所がある。`sync` の動きは変えない。
- 0.19.0 へ上げた後でも、利用者が案内だけで `register_sync` から `sync` へ移れる。未送信・未取り込みの記帳を失わない手順であることを、使い捨てのリポジトリを使うテストか手順の照合で確かめる。0.19.0 だけでは移せない段があれば、上げる前に済ませる手順として文書とお知らせに書く。
- 旧設定の置き場（`legacyAgentConfigPath`・`loadLegacyRateLimitPolicy` が読むもの）は読まない。旧の置き場にファイルがあれば、黙って既定値で動かず、移す先を示してエラーで止まる。
- `exec scaffold` は動かず、代わりの `config scaffold` のコマンドを示してエラーで止まる。
- 残す互換（旧 result の見出し、旧 event、旧 run 名、小文字の `pjr-` の run ID、旧 task ID、旧の記録の移行の道具）は、今のテストのまま通る。`register_sync` を使っていた時期の記録も読める。
- 移行のお知らせ（`templates/notices/`）に、当てはまる利用者だけに出る項目がある。`doctor` か `notice list` が、設定がエラーの状態でも原因と直し方を示せる。
- schema・設定リファレンス・コマンドリファレンス・ガイド・標準・hook の雛形（`cli:templates/lefthook/`）・テストから、外した互換の説明と分岐を除いている。`register-operation-guide` の移し替えの手順は、移行の道として残す。
- オーケストレーターの指示の本文（`cli:.agents/`・写し）と配布する skill の `register_sync` の記述は、executor が変えず、直す文案を対応結果に書く。
- 区分は「破壊的変更」とし、移行の手順を CHANGELOG の文案に含める。
- `CHANGELOG.md`・依存・`package.json`・保護された設定は変えない。対応結果の「CHANGELOG に書く事項」に区分と文案を書く。
- 型検査・テスト・lint は親の検証で確かめる。executor は、流していないコマンドを検証の欄に書かない。採点と実際の実行での確かめはオーケストレーターが行う。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
