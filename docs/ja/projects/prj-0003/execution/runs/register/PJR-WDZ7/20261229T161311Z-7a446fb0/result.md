---
specdojo:
  id: prj-0003:xer-pjr-wdz7-20261229t161311z-7a446fb0
  type: exec-result
  task_id: PJR-WDZ7
  mode: edit
  status: complete
  project_id: prj-0003
  origin: register
  plan_ref: runs/register/PJR-WDZ7/20261229T161311Z-7a446fb0/plan.md
  started_at: "2026-12-29T16:14:21.335Z"
  completed_at: "2026-12-29T16:18:23.267Z"
  agent: opus-executor
  approach: recipe-authoring
  targets:
    - biz:psc-recipe
---

# Edit Result

## 1. 実施内容

- biz:psc-recipe を draft で新規作成し、biz:psc-rulebook の Frontmatter に recipe を追加した。個票の対応結果に、迷って決めたことと残る確認を記録した。手本ファイルは無く、specdojo-presentations は変更していない。

## 2. 変更ファイル

- `docs/ja/specdojo/rulebooks/biz/psc-rulebook.md`: 変更、+1 / -0 行
- `docs/ja/specdojo/recipes/biz/psc-recipe.md`: 追加、+344 / -0 行

## 3. 申し送り

- 判断: recipe の記述標準は本文に rulebook への参照や照合の指示を置かないとしているため、完了条件の「参照している」は、Frontmatter の `rulebook` と、正本はそこに示した型だという本文の 1 行で満たした。wikilink は置いていない。
- 判断: 手順は決める順、文書の章は並べる順で違うため、「各章の書き方」は決める順に並べ、文書の並びは「全体の作成手順」に示した。
- 判断: 例は架空の美容室の発表にした。最初のシナリオや rulebook の例を写さず、段ごとの例を 1 つの筋でつなげるためである。
- 判断: 一番伝えたいことは、理由か良くなることが読み取れれば、呼びかけの形でもよいとした。
- 要判断: 質疑を会場が別に取るときは質疑を除いた時間を持ち時間とする、共通の問い合わせ先は質問の章の頭に 1 回だけ書く、とした。`biz:psc-rulebook` は持ち時間を「質疑や準備を含む全体の時間」、問い合わせ先を「答えに添える」としているため、この 2 つを認める文を rulebook に足すかを決める。今回は範囲外のため本文を変えていない。
- 次の作業: `biz:psc-sample` がまだ無いため、recipe の Frontmatter に `sample` を書いていない。sample ができたら足す。
- 残る確認: PM が実物を読んで確かめる（個票の作業 2）。この手順で新しいシナリオを書いて試すことは、まだしていない。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に validate:history-links script が無い）
- 適用外の検証: `npx specdojo catalog validate`（prj-0003 の設定に `catalog_path` が無い）

## 4. 進め方と型の適用

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0003:PJR-WDZ7` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository               | integration branch | exec branch          | state     | PR             | commit snapshot             | recorded at              |
| ------------------- | ------------------------ | ------------------ | -------------------- | --------- | -------------- | --------------------------- | ------------------------ |
| `prj-0003:PJR-WDZ7` | `specdojo-presentations` | `develop`          | `feature/psc-recipe` | unchanged | not applicable | not applicable (no changes) | 2026-12-29T16:19:06.758Z |

<!-- markdownlint-enable MD013 -->
