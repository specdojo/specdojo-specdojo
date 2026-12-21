---
specdojo:
  id: prj-0001:pjr-hpf7-register-commit-failure-leaves-dirty-worktree
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-21T13:15:08Z"
  due_on: "2026-12-26"
  derived_from:
    - PJR-2SHA
---

# PJR-HPF7 register の commit が hook で失敗すると、書きかけが残ってほかの記帳と run を止める

## 1. 課題内容

commit の失敗の後に sync の専用 worktree へ変更が残り、別の項目の記帳と exec run の始めの記帳が失敗し続ける

## 2. 入力

- 観測（2026-12-21）: PJR-2SHA の update が markdownlint の MD034 で失敗し、個票と event の変更が残った。その後の PJR-ANGJ の update と PJR-C4KY の run の始めの記帳が「Register worktree has uncommitted changes」で止まった。オーケストレーターが手で直して commit し、`register branch-push` で送って戻した
- indie の依頼（2026-12-21）: Claude に余裕があるので、並列度を上げて進める

## 3. 影響範囲

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 関係者       | _TODO_ |

## 4. 対応方針

| 項目     | 内容                                                             |
| -------- | ---------------------------------------------------------------- |
| 原因     | 入力のとおり                                                     |
| 対応策   | 完了条件の範囲で executor が案を比べて決め、理由を対応結果に書く |
| 依存事項 | なし                                                             |
| 完了条件 | 下の一覧                                                         |

完了条件:

- `register add` / `update` / `close` などの `--commit` で、commit が hook（markdownlint など）で失敗したとき、sync の専用 worktree に書きかけの変更を残さない。そのコマンドが変えたファイルだけを、始める前の状態に戻す。ほかの変更や、先に commit 済みで未送信の記帳には触らない。
- 失敗の表示に、hook の指摘（ファイル・行・規則）と、戻したことを出す。直してもう一度流せば通る。
- 戻せなかったときと、すでに書きかけがあるときは、これまでどおり止め、どのファイルかと直し方を示す。
- commit の後の push の失敗の扱いは変えない。sync を有効にしていない project でも、同じ失敗でそのコマンドの変更だけが残らない。もとから利用者が編集していたファイルの内容は失わない。
- テストで、hook の失敗の後に作業ツリーが元のとおりで次の記帳が通ること、利用者の先の編集が残ること、`exec run` の始めの記帳が止まらないことを確かめる。
- 登録簿運用ガイドとコマンドリファレンスの関係する説明を直す。`CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」を書く。
- typecheck・lint・関係する単体テストを流す。全件のテストは親の検証で確かめるので、流せないことだけを理由に incomplete にしない。

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
