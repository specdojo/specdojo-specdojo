---
specdojo:
  id: prj-0001:pjr-0899-vscode-table-format-escaped-pipe
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: in-progress
  priority: medium
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-17T10:44:47Z"
  commit_type: fix
  commit_scope: vscode
---

# PJR-0899 VS Code 拡張の表の整形が、セルの中の \| を列の区切りとして扱い表を壊す

## 1. 課題内容

表の整形が行を | で単純に区切るため、エスケープした | を含む表を整形すると列が増えて壊れる

## 2. 入力

- 利用者の承認（indie、2026-12-17）: 起票する。期限は未定
- 原因は src/markdown-table.ts の splitRow が行を | で区切っていること（2026-12-17 にコードで確認）

## 3. 影響範囲

- VS Code 拡張（`specdojo-vscode`）の表の整形のコマンド。セルの中に `\|` を含む表（wikilink の表示名の区切りなど）を整形すると、列が増えて表が壊れる。
- Markdown の記述ルールは、セルの中の `|` を `\|` と書くことと、このコマンドでの整形の両方を勧めているため、ルールどおりに書いた表ほど壊れる。
- 表の外の文と、`\|` を含まない表には影響しない。

## 4. 対応方針

原因は、`src/markdown-table.ts` の `splitRow` が行を `|` で単純に区切り、エスケープを見ていないこと。次を完了条件とする。

- `\|` を列の区切りとして扱わず、セルの中身のまま残す。見出しの行・本文の行・行の末尾のセルのどれでも同じ。
- 整形の前後で、`\|` を含む表の列の数とセルの中身が変わらない。2 回整形しても結果が変わらない。
- 区切りの行と表の行の見分けも、エスケープした `|` を数えない。
- `test/markdown-table.test.ts` に、wikilink の表示名（`[[id\|表示名]]`）、1 つのセルに複数の `\|`、末尾のセルの `\|` のテストがある。今の表のテストの期待値は変えない。
- 拡張の変更の記録に書く文案を、個票の対応結果に書く。依存・`package.json`・保護された設定は変えない。
- 型検査・テスト・lint は親の検証とオーケストレーターで確かめる。

拡張は CLI と別にリリースする。リリースの時期は利用者に確かめる。

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
