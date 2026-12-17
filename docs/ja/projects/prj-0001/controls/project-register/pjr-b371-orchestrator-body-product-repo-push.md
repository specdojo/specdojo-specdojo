---
specdojo:
  id: prj-0001:pjr-b371-orchestrator-body-product-repo-push
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: medium
  registered_at: "2026-12-16T15:12:54Z"
  completed_at: "2026-12-17T22:04:20Z"
  conclusion: 指示の本文に、承認つきで guarded-push --repo を使えることと、複数人の運用の条件を入れ、cli の develop へ取り込んだ（d9bfe0d）。
---

# PJR-B371 配布するオーケストレーターの指示が、guarded-push --repo でのプロダクトリポジトリへの push を認めていない

## 1. 課題内容

標準（git-branching-standard 5.2）とオーケストレーター運用ガイドは、宣言したプロダクトリポジトリへの guarded-push --repo を承認つきで認めているが、配布する指示は「push は行わず、利用者へ引き渡す」と書いているため、利用側のオーケストレーターが送れない。

## 2. 入力

- 利用側（coderdojo-lessons-specdojo の prj-0001）のオーケストレーターからの報告（2026-12-17）: 0.18.0 の scaffold で作り直した 6 個の指示のすべてで、送れるブランチに --repo の記載がなく、repos の項に「そのリポジトリへの push は行わず、利用者へ引き渡す」とあることを確かめた
- guarded-push --project prj-0001 --repo coderdojo-lessons --branch develop --dry-run は 0.17.1 で通った。止めているのは CLI ではなく指示の文である
- 起票元の直し方の案: 指示の「自分の push」の項に --repo で送れるブランチを足し、repos の項を「dry-run で範囲を示し、送信ごとに承認を得て guarded-push --repo で送る」に改める

- 版の計画（indie、2026-12-17）: 0.19.0 に含める

## 3. 影響範囲

| 観点         | 影響                                                                                                        |
| ------------ | ----------------------------------------------------------------------------------------------------------- |
| スコープ     | 配布する指示の本文の正本と、その写し（Claude・Codex・OpenCode・Antigravity・Copilot）。CLI の動きは変えない |
| スケジュール | 0.19.0 に含める                                                                                             |
| コスト       | 小さい。本文の 2 項目の書き換えと、写しのそろえ直し                                                         |
| 品質         | 標準・ガイドと指示の食い違いがなくなる。今は CLI が通す送信を、指示が止めている                             |
| 関係者       | 配布した指示を使う利用者。0.19.0 へ上げた後に `config scaffold` で指示を更新する                            |

## 4. 対応方針

| 項目     | 内容                                                                                                                                 |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| 原因     | `guarded-push --repo` を足したときに、標準とガイドだけを直し、本文の「自分の push」と `repos` の項を古いまま残した                   |
| 対応策   | 下の文案 1・2 を本文の正本へ入れ、写しをそろえる。文案 3 は、複数人の運用の条件が本文にない点（PJR-EK56 の申し送り）を同じ機会に直す |
| 依存事項 | 配布する本文のため、利用者の承認を得てから feature ブランチで変える                                                                  |
| 完了条件 | 下の「完了条件」                                                                                                                     |

### 4.1. 文案（2026-12-18、利用者の承認待ち）

文案 1: 「自分の push」の項の、送れるブランチの文。

> 送れるのは `project/<project-id>/develop` と `feature/<project-id>/*`、`--repo <name>` で指したプロダクトリポジトリではその統合ブランチ・`feature/<project-id>/*`・`feature/<topic>`・`hotfix/<topic>` で、fast-forward に限る。

文案 2: `repos` で宣言したプロダクトリポジトリの項の「そのリポジトリへの push は行わず、利用者へ引き渡す。」を置き換える。

> そのリポジトリへの push は、利用者が求めたときに `guarded-push --repo <name>` で行う。`--dry-run` で範囲を示し、送信ごとに承認を得ることは「自分の push」の項と同じとする。

文案 3: commit 先のブランチの項に足す。

> 複数人の運用（`develop` を保護した project）では、`develop` へ直接 commit・統合しない。`exec run` は `develop` から切った feature ブランチで流し、Pull Request で統合する。登録簿の記帳は `sync` を有効にして専用ブランチへ載せる。手順はブランチワークフローガイドの「複数人の運用で exec の成果を Pull Request で統合する」に従う。

### 4.2. 完了条件

- 承認された文案が本文の正本（`cli:.agents/specdojo-orchestrator.agent.md`）に入り、写しとの一致を確かめるテストが通る。
- 本文の中に、プロダクトリポジトリへの push を一律に利用者へ引き渡すという文が残っていない。
- `git-branching-standard` とオーケストレーター運用ガイドの説明と食い違わない。運用ガイドの「`--repo` を付ける push は、現在の指示本文ではオーケストレーターが行わず」という説明も合わせて直す。
- 指示を更新する手順（`config scaffold` で差を取り込む方法）を、CHANGELOG の文案に書く。
- プロジェクトリポジトリ（prj-0001）の本文の写しは、別の機会にそろえてよい。0.19.0 の配布とは分ける。

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
