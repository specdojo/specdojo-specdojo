---
specdojo:
  id: prj-0003:xer-pjr-x4xj-20261229t162531z-441d5f26
  type: exec-result
  task_id: PJR-X4XJ
  mode: edit
  status: complete
  project_id: prj-0003
  origin: register
  plan_ref: runs/register/PJR-X4XJ/20261229T162531Z-441d5f26/plan.md
  started_at: "2026-12-29T16:25:48.869Z"
  completed_at: "2026-12-29T16:28:59.055Z"
  agent: opus-executor
  approach: template-authoring
  targets:
    - biz:psd-slidev-template
---

# Edit Result

## 1. 実施内容

- biz:psd-slidev-template を draft で新規作成し、biz:psd-slidev-rulebook の template に ID を記入した。写しは Slidev で 5 ページとも組み立てられた。描いたページの下切れ・重なりは試しておらず、オーケストレーターの確認が残る。

## 2. 変更ファイル

- `docs/ja/specdojo/rulebooks/biz/psd-slidev-rulebook.md`: 変更、+1 / -0 行
- `docs/ja/specdojo/templates/biz/psd-slidev-template.md`: 追加、+109 / -0 行

## 3. 申し送り

- 描いたページの下切れと重なりは試していない。executor はブラウザを起動できないため、雛形を写した 5 ページをオーケストレーターが描いて確かめる。task worktree の `tmp/psd-check/slides.md` に写し、`tmp/psd-check/dist` に組み立て結果がある。
- `tmp/psd-check/` は `rm` が許可されず残っている。描いて確かめた後に消してよい。commit の対象外である。
- 判断: ページごとの設定（`layout` など）は雛形で使わず、付け方だけを案内した。今の markdownlint が、区切りの直後の設定を見出しと読み、`MD003` と `MD022` で止めるため。
- 判断: 各ページの `#` が `MD025` で止まるため、雛形の先頭に `markdownlint-disable MD025` のコメントを置き、写した後に消すよう案内した。
- 判断: `theme` は必須で、空では組み立てられないため `default` を入れ、リポジトリの依存に合わせて替えるよう案内した。
- 判断: 任意の区切りと補足もページとして置き、消す条件を案内した。コメントに隠すと、中に発表者ノートのコメントを入れられないため。
- 判断: `style.css` と画像は付けなかった。資料ごとに要否が違い、無いファイルを参照すると組み立てが止まるため。
- 保護設定の変更案（未変更）: ページごとの設定を使う型を置くときは、`docs/ja/specdojo/{samples,templates}/**/*-slidev-*.md` を対象に、Prettier へ `parser: slidev` と `prettier-plugin-slidev` を足す。markdownlint では `MD003`・`MD022`・`MD025` を外すか、`.markdownlintignore` で対象から外す。`specdojo:kata-guide` の「Slidev を自分で入れる」の手順が外す規則には `MD003` が無い。
- 手本ファイルは無く、参照の付け替えは `biz:psd-slidev-rulebook` の `template`（未記入だった）だけである。
- 適用外の検証: `npx specdojo catalog validate`（prj-0003 の設定に `catalog_path` が無い）
- 適用外の検証: `npm run validate:history-links`（package.json に validate:history-links script が無い）
- 人の確認が必要: `npx slidev export --format png --with-clicks`（未実施。ブラウザが要るため、オーケストレーターが全 5 ページを描いて下切れと重なりを確かめる）

## 4. 進め方と型の適用

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0003:PJR-X4XJ` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository               | integration branch | exec branch                   | state     | PR             | commit snapshot             | recorded at              |
| ------------------- | ------------------------ | ------------------ | ----------------------------- | --------- | -------------- | --------------------------- | ------------------------ |
| `prj-0003:PJR-X4XJ` | `specdojo-presentations` | `develop`          | `feature/psd-slidev-template` | unchanged | not applicable | not applicable (no changes) | 2026-12-29T16:29:07.584Z |

<!-- markdownlint-enable MD013 -->
