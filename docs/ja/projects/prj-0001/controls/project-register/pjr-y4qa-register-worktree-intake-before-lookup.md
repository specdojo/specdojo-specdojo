---
specdojo:
  id: prj-0001:pjr-y4qa-register-worktree-intake-before-lookup
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: medium
  owner: DEV
  registered_at: "2026-12-17T20:32:03Z"
  due_on: null
  completed_at: "2026-12-17T23:38:20Z"
  conclusion: worktree の実行で、項目を探す前に sync ブランチを取り込むようにし、cli の develop へ取り込んだ（a4675b0）。
  derived_from:
    - PJR-CFND
---

# PJR-Y4QA exec run --register --worktree が、sync ブランチの記帳を取り込む前に項目を探して止まる

## 1. 課題内容

起票した直後の項目を --worktree で実行すると、自動の取り込みの前に Register item not found で止まる。register branch-merge を先に流せば動く

## 2. 入力

- 2026-12-18 5:29 に PJR-B8JN の実行で起きた。PJR-CFND は worktree 実行の動きを変えない範囲だったため対象外

## 3. 影響範囲

| 観点         | 影響                                                                               |
| ------------ | ---------------------------------------------------------------------------------- |
| スコープ     | sync が有効な project の `exec run --register`。sync が無効な project は変わらない |
| スケジュール | なし                                                                               |
| コスト       | 起票の直後の実行で、先に `register branch-merge` を流す手間がなくなる              |
| 品質         | 個票の選択・依存・担当の振り分けも、取り込んだ後の個票で決まる                     |
| 関係者       | `exec run --register --worktree` を使う利用者とオーケストレーター                  |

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

### 5.1. 実装

- `cli:src/exec/run/register-command.ts`: worktree 実行でも、項目を探す前に PJR-CFND の `intakeSyncBranchesForRun` を呼ぶ。取り込みの処理は足していない。失敗したときの止まり方と直し方の表示も、in-place の実行と同じになる。
- 手元に項目があるときも始めに取り込む。依存・担当の振り分け・`--register-filter` の選択も個票を読むため。
- 項目ごとの取り込み（worktree の作成前・再開の前・統合の後）は残した。待っている間に入った記帳を拾うため。
- `--dry-run` は、手元にない項目を登録簿の専用ブランチから探し、あれば「取り込めば見つかる」と示して終了コード 0 で終わる。どちらにもなければ今と同じ文言で止まる。専用ブランチは fetch するが、`HEAD` と作業ツリーは変えない。リモートに届かないときは、確かめられない理由を示して終了コード 1 で止まる。in-place の `--dry-run` も同じ動きになる。

### 5.2. 文書

- `command-reference` の「register branch-merge」と `register-operation-guide` の「日々の取り込みと更新」を実装に合わせた。
- `branch-workflow-guide` の取り込みの表にも同じ説明があったため、合わせて直した。

### 5.3. CHANGELOG に書く事項

- 区分: 修正
- 文案: sync（互換の `register_sync`）が有効な project で、起票した直後の項目を `exec run --register <id> --worktree` で実行すると `Register item not found` で止まる問題を直しました。項目を探す前に sync ブランチを取り込みます。取り込めないときは、何も始めずに終了コード 1 で止まります。`--dry-run` は取り込まず、専用ブランチにだけある項目を、取り込めば見つかるものとして示します。

### 5.4. 検証と残課題

- 再発防止として `sync-intake.integration.test.ts` に結合テストを足した。単独・複数・`--parallel`・`--join`・`--resume`・`--register-filter`・`register_sync`・取り込みの失敗・取り込んだ後もない項目・`--dry-run`・sync 無効を確かめる。executor が流し、このファイルの 66 件が通った。項目ごとの agent の実行は代役に置き換えている。
- 型検査・lint・ほかのテストは親の検証に任せる。
- 採点と、実際の実行での確かめはオーケストレーターが行う。
- `--register-filter` と `--dry-run` の組み合わせは、手元の個票だけから選ぶ。専用ブランチにだけある項目は一覧に出ない。

## 6. 関連ドキュメント

- [[prj-0001:pjr-cfnd-sync-auto-intake-all-runs|PJR-CFND]]（始めに取り込む処理を入れた項目）
- [[specdojo:command-reference|コマンドリファレンス]]
- [[specdojo:register-operation-guide|登録簿運用ガイド]]
