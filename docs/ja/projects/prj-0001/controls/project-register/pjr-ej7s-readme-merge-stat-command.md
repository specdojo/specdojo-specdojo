---
specdojo:
  id: prj-0001:pjr-ej7s-readme-merge-stat-command
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: medium
  registered_at: "2026-12-31T14:21:03Z"
  completed_at: "2026-12-31T14:38:05Z"
  conclusion: README とクイックスタートの 4 か所のコマンドに --first-parent を付けた（hotfix/0.23.4）
---

# PJR-EJ7S README と Quick Start の、変わったファイルを見るコマンドが何も表示しない

## 1. 課題内容

手順の「確かめて close する」にある git log -1 --stat は、run の後の最後の commit が統合の merge のため、変わったファイルを表示しない。初めての利用者が、結果を確かめる所で止まる。

## 2. 入力

- 再現（2026-12-31、0.23.3、Linux）: README の手順どおりに landing-page へ FAQ を加える run を成功させ、git -C ../landing-page log -1 --stat を流すと、merge の commit の題名だけが出て、ファイルの一覧は出ない
- 直し方の案: git -C ../landing-page diff --stat HEAD~1 なら、同じ状態で index.html と style.css の 2 つが表示された
- 同じコマンドがある所: cli の README.md・README.ja.md（どちらも 85 行目）、docs/ja と docs/en の quick-start-guide.md（698 行目・700 行目）
- 仕分け（2026-12-31、specdojo-orchestrator）: 優先度の案は high（今は medium）。理由: 再現した。0.23.4 で直した（--first-parent を付ける）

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

- 原因: `git log -1 --stat` は、最新の commit が統合の merge のとき、既定では変更の一覧を出さない。
- 直し: `README.md`・`README.ja.md` と、日英の `quick-start-guide.md` の 4 か所に `--first-parent` を付けた（`hotfix/0.23.4` の `9cefff46`）。`git diff --stat HEAD~1` は、commit していない変更も混ざるため採らなかった。
- 確認: 一時リポジトリの merge の commit で、直す前は一覧が出ず、直した後は取り込んだファイルだけが出た。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
