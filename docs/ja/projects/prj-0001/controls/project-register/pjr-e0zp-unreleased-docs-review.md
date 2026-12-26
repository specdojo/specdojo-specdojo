---
specdojo:
  id: prj-0001:pjr-e0zp-unreleased-docs-review
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: hard
  owner: QA
  registered_at: "2026-12-26T13:50:09Z"
  due_on: "2027-01-05"
  block_reason: "executor reported incomplete: 未公開の変更の文書と変更履歴を、導入済みの公開版 0.21.0 の package と比べて見直し、問題 6 件（高 1、中 2、低〜中 1、低 1、ごく低 1）と起票の候補を個票に記載した。問題はすべてコードと文書を読んで見つけたもので、再現の実行はしていない。README と Quick Start の実走は、一時のリポジトリを作る …"
  commit_type: docs
  commit_scope: release
---

# PJR-E0ZP 未公開の変更の文書と変更履歴を、公開の前に厳しく見直す

## 1. 概要

変更履歴・ガイド・英語版が実装と合うかと、初めての人が文書だけで進めるかを確かめる

## 2. 入力

- indie が 2026-12-26 夜に、朝まで自律的に進めることを任せた。その範囲でオーケストレーターが起票した

## 3. 完了条件

- 対象は `v0.21.0` から今の統合先の先端までの、変更履歴の Unreleased と、変えた文書（日英）である。
- 変更履歴の各項目が実装の動きと合うか、移行の注意に抜けが無いか、英語版が日本語版と同じ内容か、分けたガイドの行き先が正しいかを確かめてある。
- 初めて使う人が README と Quick Start だけで、`main` で始めて最初の起票まで進めるかを、文のとおりに試してある。
- 忖度なしに評価する。問題は 1 件ずつ、重さ・場所・起きる条件・確かめ方（コードを読んだ、動かした）・直し方のお勧めを表に書く。確かめていない見込みは、そう書く。問題が無い所を無理に挙げない。
- 直しは行わない。個票のほかのファイルは変えない。起票の候補を、重い順に書く（起票はしない）。
- 動かして確かめるときは、一時のリポジトリだけを使う。push・公開・利用者の設定の変更はしない。

## 4. 作業内容

| No  | 作業                             | 担当 | 状態 | メモ |
| --- | -------------------------------- | ---- | ---- | ---- |
| 1   | 差分と根拠を集める               | QA   | open |      |
| 2   | 確かめて、問題を重い順にまとめる | QA   | open |      |
| 3   | 対応結果に書く                   | QA   | open |      |

## 5. 対応結果

### 5.1. 結論

公開の前に直すことを勧める、重さ「高」の問題が 1 件ある。README と Quick Start の実走は行えておらず、完了条件はまだ満たしていない。直しと起票は行っていない。

### 5.2. 確かめ方と基準

- 比べた基準は、導入済みの公開版 0.21.0 の package の中身である。`cli` の Git の履歴は読めなかったため、tag の `v0.21.0` とは直接比べていない。
- 手元で動く `specdojo` は 0.21.0 で、未公開の実装ではない。下の表の問題は、すべてコードと文書を読んで見つけた。再現の実行はしていない。
- `specdojo index stale-translations` は、翻訳 469 件がすべて fresh だった。これはハッシュの一致だけを示し、訳の内容は示さない。

### 5.3. 問題

パスは `cli` リポジトリの中のものである。

| No  | 重さ   | 場所                                                                                                                            | 問題と起きる条件                                                                                                                                                                                                                                                                                                                                                               | 確かめ方                                                    | 直し方のお勧め                                                                                                                                                                                                       |
| --- | ------ | ------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 高     | `src/shared/agent-role.ts` の許可一覧、`src/shared/messages/ja.ts`・`en.ts` の `plan.catalog.*`・`plan.strategy.*`、Quick Start | plan と Quick Start が executor に流させる `catalog plan prompt`・`catalog plan scaffold`・`catalog scaffold`・`schedule strategy generate`・`schedule build` が、agent の環境では拒まれる。`catalog-planning` と `strategy-planning` の todo を `exec run` で agent に流すと、完了条件の手順を進められない見込み。0.21.0 にはこの拒否が無く、変更履歴にも影響が書かれていない | コードを読んだ                                              | 5 つを許可一覧に足すか、runner が生成する形に変える。plan の文に出るコマンドがすべて許可されることをテストで固定し、リファレンスの一覧もそろえる                                                                     |
| 2   | 中     | `CHANGELOG.md` の「移行の注意」                                                                                                 | PJR-0ETK の注意が無い。自作の Job・recipe・個票の指示で agent に `register add`・`deliverable scaffold`・`grade run` などを流させている利用者は、更新の後に拒まれる。書かれているのは「変更」の節だけである                                                                                                                                                                    | コードと文書を読んだ                                        | 拒まれるコマンドの例と、人・オーケストレーター・runner に移すことを、移行の注意に足す                                                                                                                                |
| 3   | 中     | `CHANGELOG.md` の「移行の注意」の PJR-7FAS の項                                                                                 | 案内の `config scaffold --lefthook --force` は `lefthook.yml` と `tools/` の配布ファイルを上書きし、手直しが消える。`--protect-main` を付け直さないと、`main` の保護の検査も外れる。GitHub Actions だけで検査する利用者も同じスクリプトを使うが、対象に書かれていない                                                                                                          | コードを読んだ                                              | hook の利用者には `update --files-only` を案内する（差分ごとに選べ、`--protect-main` も保つ）。Actions だけの利用者は、これではスクリプトの差分が出ないため、`config scaffold --github-actions --force` を書き分ける |
| 4   | 低〜中 | `README.ja.md`・`README.md` の手順 7                                                                                            | 「個票に `_TODO_` が残っていると close は止まる」とあるが、止まるのは「作業内容」の表の行だけで、ほかの章は警告だけで close が進む。Quick Start の説明とも違う。0.21.0 から残る文である                                                                                                                                                                                        | コードを読んだ（`src/register/work-table.ts`・`update.ts`） | Quick Start の説明に合わせる                                                                                                                                                                                         |
| 5   | 低     | `CHANGELOG.md` の「不具合修正」の PJR-KYX0 の項                                                                                 | 「Slidev（`full` か `--slidev`）」とあるが、同じ版の PJR-DRY5 で `full` は Slidev を足さなくなった                                                                                                                                                                                                                                                                             | コードを読んだ（`src/init/init.ts`）                        | `--slidev` だけにする                                                                                                                                                                                                |
| 6   | ごく低 | `src/init/messages/ja.ts` の `next.bootstrap`、`src/init/init.ts` のコメント                                                    | 案内の 3 番目が `3.オーケストレーターが` と空白が抜ける。コメントに、README の手順は `develop` で始めるという古い説明が残る。動作に影響は無い                                                                                                                                                                                                                                  | コードを読んだ                                              | ついでのときに直す                                                                                                                                                                                                   |

確かめていない見込みが 1 件ある。README と Quick Start は、対話で始めると project の設定をオーケストレーターが統合ブランチに commit すると書く。一方、配布する `specdojo-onboarding` の skill にはその commit の手順が無く、オーケストレーターの本文には設定の変更を `feature` ブランチに commit する決まりがある。対話の実際の動きは試していない。

### 5.4. 起票の候補

重い順に並べる。起票はしていない。

1. `catalog-planning`・`strategy-planning` の plan が使うコマンドを、agent の環境で通す（問題 1。公開の前）
2. 移行の注意に PJR-0ETK を足し、PJR-7FAS の更新の手順を直す（問題 2・3。公開の前）
3. README の close の説明と、変更履歴の PJR-KYX0 の項を直す（問題 4・5。公開の前にまとめて直せる）
4. 対話で始めたときの project の設定の commit 先を、実際の対話で確かめる（確かめていない見込み）
5. `init` の案内の空白とコメントを直す（問題 6。任意）

### 5.5. 問題が見つからなかった範囲

- `main` で始める案内: `init` の「次の手順」、`orchestrator brief` の段階 1、`integration_branch` の書き込みは、README・Quick Start・変更履歴の記述とコードが合う。`tests/src/init/init-first-run.integration.test.ts` にも、`main` から最初の起票までのケースがある。テストは読んだだけで流していない。README の手で行う手順とは、ブランチを作る順序が違う。
- 分けたガイドの行き先: 日本語版で、章名の参照に行き先の無いものは無い。
- 保護された設定の一覧（PJR-94X6）と、リファレンスにある agent の許可一覧（PJR-0ETK）は、コードと一致する。
- 日英の内容: README・Quick Start・分けた 2 つのガイド・Git ブランチ運用標準を読み比べ、「SpecDojo の考え方」と review ガイドは変更部分だけを比べた。食い違いは見つからなかった。

### 5.6. 確かめていない範囲

- README と Quick Start の実走。一時のリポジトリを作る操作が許可されなかった。
- 変更履歴のうち、上に確かめたと書いていない項目の実装の動き。PJR-AC7B・PJR-S7X7・PJR-FCG1・PJR-V67A・PJR-A7JR・PJR-ACZD・PJR-3XEB・PJR-B8M4・PJR-7TJR・PJR-NM1Q・PJR-K609 などで、文書の記述や該当コードの有無を見ただけである。
- exec 設定・exec 運用・型の活用・register・routine・全体概要などのガイドの、日英の文の突き合わせ。
- `vscode` と `packages/` の変更の中身。

### 5.7. 申し送り

残りの実走は、一時ディレクトリを作れる環境で次の順に行う。`<tgz>` は、統合先の先端の `cli` を `npm pack` したファイルである。`init` は日本語と英語で 1 回ずつ試す。

```sh
mkdir landing-page landing-page-specdojo
cd landing-page-specdojo
git init -b main
npm init -y
npm install --save-dev <tgz>
npx specdojo init
git add .
git commit -m "chore: initialize SpecDojo"
git switch -c project/prj-0001/develop main
npx specdojo init --exec --provider claude --project prj-0001
git add .
git commit -m "chore: add project prj-0001"
npx specdojo register add --project prj-0001 --type todo \
  --title "よくある質問（FAQ）セクションを追加する" --topic add-faq-section --commit
```

各コマンドが文のとおりに通ること、`main` が最初の commit のままであること、起票が統合ブランチに commit されることを確かめる。Quick Start の手順も同じ環境でたどる。

### 5.8. オーケストレーターが実物で足した確認（2026-12-27）

executor の権限では作れなかった使い捨てのリポジトリで、統合先の先端（`cf87386f`）を `npm pack` したものを入れて試した。

- README の手順を、日本語と英語で 1 回ずつ通した。`main` での最初の commit、`git switch -c project/prj-0001/develop main`、project の追加、起票の commit まで、どの段も終了コード 0 だった。`main` は最初の commit のままで、起票は統合ブランチに入った。対話の Quick Start（claude を起動する部分）は試していない。
- 問題 1 は再現した。agent の環境の目印を付けると、`catalog plan prompt`・`catalog plan scaffold`・`catalog scaffold`・`schedule strategy generate`・`schedule build` の 5 つとも拒まれる。
- 「5.6. 確かめていない範囲」のうち、変更履歴の各項目の実装の動きは、それぞれの項目を close するときに実物で確かめてある。例外は、実機の確認を待つ PJR-A7JR・PJR-ACZD・PJR-XDGK である。
- 日英の文の突き合わせは、5.5 に挙げた文書だけで行った。ほかのガイドは翻訳元のハッシュの一致までである。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
