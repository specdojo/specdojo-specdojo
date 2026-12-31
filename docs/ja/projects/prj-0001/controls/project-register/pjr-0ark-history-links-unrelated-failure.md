---
specdojo:
  id: prj-0001:pjr-0ark-history-links-unrelated-failure
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-31T11:47:34Z"
  completed_at: "2026-12-31T13:10:18Z"
  conclusion: agent が流す履歴リンクの検査を、変更したファイルだけに絞った（hotfix/0.23.4）
---

# PJR-0ARK 今回変えていない個票の違反で、実行が最後に止まる

## 1. 課題内容

exec の手順が求める個票のリンクの検査はリポジトリ全体を調べるため、別の個票に違反があると、実装と親の検証が通っていても項目が waiting になる

## 2. 入力

- 0.23.4 に入れる。土台は v0.23.3 の hotfix/0.23.4
- 2026-12-31 に PJR-CFMZ が、触っていない PJR-NJJY の違反で止まった。手順の文は cli の exec-templates の xp-common-conventions-template（日英）、判定は src/exec/reporter-validation-applicability.ts と src/exec/run/agent.ts にある。検査の道具（specdojo-docs-lint history-links）はファイルを引数に取れる

## 3. 影響範囲

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 関係者       | _TODO_ |

## 4. 対応方針

次を満たしたら完了とする。

- 今回変えていない個票に違反があっても、それだけを理由に実行が止まらない。今回変えた個票の違反では、今までどおり止まる。
- 利用者のリポジトリの npm script を変えなくても直る。`@specdojo/docs-lint` の新しい版が要る形にしない。
- 手順の文・agent への案内・runner の判定の 3 つがそろっている。
- 新しい機能は足さない。変えるのは、この不具合に要る範囲だけにする。
- 直した動きの単体テストがある。全件のテストと lint は親の検証で確かめる。executor が流していないコマンドは、報告の `validations` に載せない。リポジトリ全体を調べる history-links の検査は流さない。
- 利用者に見える説明が変わるときは、日本語版と英語版の両方を直す。保護された設定と `CHANGELOG.md` は変えず、文案を個票の対応結果に書く。

## 5. 対応結果

共通手順の日英版と agent の案内を、変更した履歴ファイルのパスを `--data` で指定する検査に揃えた。既存の npm script と docs-lint を使い、削除されたパスも指定して `--allow-empty` で扱う。runner の適用判定が引数付きコマンドにも適用されることと、対象外の違反は影響せず対象の違反は失敗することを単体テストに追加した。全件テストと lint は親 runner が実行する。

### CHANGELOG に書く事項

- 修正: exec の履歴リンク検査を変更したファイルに限定し、無関係な個票の違反で実行が止まる問題を修正。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
