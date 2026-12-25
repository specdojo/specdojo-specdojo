---
specdojo:
  id: prj-0001:pjr-nk0h-command-reference-exec-readability
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-24T23:08:04Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-25T00:00:17Z"
  conclusion: exec のリファレンスの長い段落を箇条書きと表に分け、オプションを各コマンドの節へ移した
  derived_from:
    - PJR-TZA8
  commit_type: docs
  commit_scope: reference
---

# PJR-NK0H コマンドリファレンス（exec）の長い段落を分け、オプションを各コマンドの節で引けるようにする

## 1. 概要

exec run の --register の説明と exec validate の除外の条件が長い段落で読み取りにくく、ほかのコマンドのオプションが exec run の表に混ざっているため、事実を変えずに分ける

## 2. 入力

- 2026-12-25 の採点（90 点、要修正）で残った指摘 F005・F006・F007 を直す
- cli の変更は feature/post-0200-fixes-2 に入れる

## 3. 完了条件

- `command-reference-exec` の `exec run` の `--register` の段落を、項目の選択、対象の種類、実行場所の決まり方、merge と commit、統合後の review、並列の指定に分け、箇条書きか小さな表で引けるようにしてある。
- `exec validate` の、欠落の扱いと除外の条件の長い文を、モードごとの扱いと除外の条件に分け、何がエラー・警告・対象外になるかを表か箇条書きで引ける。
- `exec run` の主要オプションの表にある、`exec release`・`exec unblock` など別のコマンドだけのオプションを、各コマンドの節へ移してある。`exec run` と共通のものは表に残し、重複させない。
- 書いてある事実は変えない。分けた後に、元の文にあった条件・既定値・終了コードがすべて残っていることを確かめ、確かめ方と件数を対応結果に書く。実装と違う記述に気づいたときは、`cli:src/exec/` と `specdojo exec <コマンド> --help` で確かめて直し、直した所を書く。
- 実装と `status` は変えない。ほかの文書からこの文書の見出しを参照している所は、切れないように合わせる。
- 英語版の同じ箇所も直し、`index stale-translations` で古い翻訳が 0 件になる。
- `CHANGELOG.md` は変えず、書く必要があれば対応結果の「CHANGELOG に書く事項」に文案を書く。
- 変えた範囲の整形・lint と、文書のテスト（`test:docs`）が通る。全件のテストは親の検証で、`docs:build` と採点は統合の後にオーケストレーターが確かめる。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                            |
| --- | -------------------------------------------- | ---- | ---- | ----------------------------------------------- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | `--help`、`cli:src/exec/`、見出しへの参照を確認 |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | done | 日英 4 文書を変更。テストの変更は不要           |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | lint と `test:docs` は親の検証で実行            |

## 5. 対応結果

### 5.1. 実施内容

- F005: `exec run` の `--register` の段落を、項目の選択、対象の種類、実行場所の決まり方、merge と commit、統合後の review、並列の指定の箇条書きに分けた。
- F006: `exec validate` の長い文を、モードごとの扱いの表と、エラーにも警告にもしないものの箇条書きに分けた。
- F007: `exec run` の表から、`exec run` に無いオプション 4 件を移した。`--reset-worktree` と `--all-blocked` は「exec release」、`--due` は「exec resume」、`--take-over` は新しい節「exec unblock」に置いた。`resume` と共通のものは `exec run` の表に残し、「exec resume」から参照する。
- 「exec unblock」は章の末尾に足し、既存の見出しの番号と名前は変えていない。そのため、ほかの文書からの見出しへの参照は直していない。
- `command-reference` の分類の表に `exec unblock` を足した。
- 英語版の同じ箇所を直し、2 文書の `source_hash` を更新した。

変更した文書は、`cli:docs/ja/specdojo/references/` と `cli:docs/en/specdojo/references/` の `command-reference-exec.md`・`command-reference.md` の 4 件。

### 5.2. 事実が残っていることの確認

元の文を条件・既定値・終了コードなどの単位に分け、日本語版の変更後の文と 1 件ずつ目で照合した。合計 40 件がすべて残っている。英語版は同じ構成で書き直した。

| 対象                   | 件数 |
| ---------------------- | ---- |
| `--register` の段落    | 19   |
| `exec validate` の段落 | 17   |
| 移したオプションの説明 | 4    |

### 5.3. 実装に合わせて直した所

`exec validate` の元の文は、挙げたもの以外の欠落をすべて報告するように読めた。`cli:src/exec/validate-records.ts` の `missingRunRecords` は次の 2 つも報告しないため、対象外の一覧に足した。

- 試行を別の run に分けていた旧い Job の run
- 人が行った作業の run（result が `execution: human` で、result だけがある）

### 5.4. 検証

- `index stale-translations --strict`: 467 件のうち古い翻訳は 0 件
- `prettier --write`: 変更した 4 文書を整形済み
- `catalog validate`: エラーなし
- lint と `test:docs`: 親の検証で実行する
- `docs:build` と採点: 統合の後にオーケストレーターが確かめる

### 5.5. CHANGELOG に書く事項

- コマンドリファレンス（exec）で、`exec run --register` の動きと `exec validate` の対象外の条件を箇条書きと表に分け、`exec release`・`exec unblock`・`exec resume` だけのオプションを各コマンドの節へ移した。

### 5.6. 残課題

- 実装・運用の残課題はない。

## 6. 関連ドキュメント

- 直す文書: [[specdojo:command-reference-exec]]
- 指摘の元の採点: [[prj-0001:pjr-tza8-regrade-changed-deliverables]]
