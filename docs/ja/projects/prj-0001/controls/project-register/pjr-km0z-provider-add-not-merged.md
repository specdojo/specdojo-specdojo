---
specdojo:
  id: prj-0001:pjr-km0z-provider-add-not-merged
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: in-progress
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-31T11:45:19Z"
---

# PJR-KM0Z init --exec で後から足した provider が、名簿と実行の設定に入らない

## 1. 課題内容

成功と表示され codex-executor などを使うよう案内されるが、名簿と実行の設定に何も足されず、その agent は使えない

## 2. 入力

- 0.23.4 に入れる。土台は v0.23.3 の hotfix/0.23.4
- npm の 0.23.3 で、claude で init --exec した後に codex を足して確かめた。0.24.0 の PJR-CFMZ（feature/init-exec-b）は config scaffold --provider で追記する形に作り直している。考え方は参考にしてよいが、新しい設定のキーやオプションは持ち込まない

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

- `init --exec --provider <name>` を 2 回目に流すと、その provider の agent・別名・起動の設定が、すでにある名簿と実行の設定に足される。同じ名前のものがあれば変えない。
- 利用者が直した内容・コメント・順序を消さない。難しさごとの割り当て（`routing`）は変えず、足した agent に割り当てる方法を案内する。
- YAML を読めない、または足せないときは、書かずに理由と手で足す方法を示し、成功と表示しない。
- `--dry-run` で、足すものが分かる。
- 新しい機能は足さない。変えるのは、この不具合に要る範囲だけにする。
- 直した動きの単体テストがある。全件のテストと lint は親の検証で確かめる。executor が流していないコマンドは、報告の `validations` に載せない。リポジトリ全体を調べる history-links の検査は流さない。
- 利用者に見える説明が変わるときは、日本語版と英語版の両方を直す。保護された設定と `CHANGELOG.md` は変えず、文案を個票の対応結果に書く。

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
