---
specdojo:
  id: prj-0001:pjr-y4qa-register-worktree-intake-before-lookup
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: waiting
  priority: medium
  owner: DEV
  registered_at: "2026-12-17T20:32:03Z"
  due_on: null
  block_reason: "parent validation failed: cli:typecheck"
  derived_from:
    - PJR-CFND
---

# PJR-Y4QA exec run --register --worktree が、sync ブランチの記帳を取り込む前に項目を探して止まる

## 1. 課題内容

起票した直後の項目を --worktree で実行すると、自動の取り込みの前に Register item not found で止まる。register branch-merge を先に流せば動く

## 2. 入力

- 2026-12-18 5:29 に PJR-B8JN の実行で起きた。PJR-CFND は worktree 実行の動きを変えない範囲だったため対象外

## 3. 影響範囲

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 関係者       | _TODO_ |

## 4. 対応方針

原因は、`exec run --register ... --worktree` が、項目ごとの sync ブランチの取り込みより前に、手元の個票から項目を探すこと。次を完了条件とする。

- sync（互換の `register_sync` を含む）が有効な project で、専用ブランチにだけある項目を `exec run --register <id> --worktree` で実行すると、先に取り込み、止まらずに始まる。複数の項目・`--parallel`・`--join`・`--resume` でも同じ。
- 取り込みは lifecycle のロックの中で行い、PJR-CFND の処理（`src/exec/run/sync-intake.ts`）を使う。同じ処理を 2 つ持たない。項目ごとの今の取り込みと、実行中のほかの run の扱いは変えない。
- 取り込みに失敗したら、agent を起動せず、記帳も残さずに終了コード 1 で止まり、直し方を示す。取り込んだ後も項目がなければ、今と同じ文言で止まる。
- `--dry-run` は取り込まない。項目が手元になく専用ブランチにあるときは、取り込めば見つかることが分かる。
- sync が無効な project の動きは変えない。
- 上の場合の結合テストがある。`command-reference` と `register-operation-guide` の説明を合わせている。
- `CHANGELOG.md`・依存・`package.json`・保護された設定は変えない。対応結果の「CHANGELOG に書く事項」に区分と文案を書く。
- 型検査・テスト・lint は親の検証で確かめる。executor は、流していないコマンドを検証の欄に書かない。採点と実際の実行での確かめはオーケストレーターが行う。

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
