---
specdojo:
  id: prj-0001:xer-pjr-jwx6-20261229t040134z-1d87c746
  type: exec-result
  task_id: PJR-JWX6
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-JWX6/20261229T040134Z-1d87c746/plan.md
  started_at: "2026-12-29T04:14:31.812Z"
  completed_at: "2026-12-29T04:21:20.978Z"
  agent: sonnet-executor
  block_reason: "parent validation failed: cli:lint-fm-changed"
---

# Edit Result

## 1. 実施内容

- `sf-index`・`sf`・`tsd-index`・`tsd` の template を日本語版と英語版で追加した（計 8 ファイル、status は `draft`）。
- 各 rulebook に template の宣言を足し、成果物リファレンスの該当行に template へのリンクを追加した。英語版は翻訳元のハッシュも更新した。
- 親の検証では、cli の `npm run lint:fm:changed` が、template の未エスケープの山括弧プレースホルダによる 4 件のエラーで失敗した。
- `deliverable scaffold` は実行していないため、追加した template から文書が作られることは未確認である。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/deliverables-reference.md`: 該当する 4 種の行に template へのリンクを追加し、翻訳元のハッシュを更新した。
- `cli:docs/en/specdojo/rulebooks/sf-index-rulebook.md`: template の宣言を追加し、翻訳元のハッシュを更新した。
- `cli:docs/en/specdojo/rulebooks/sf-rulebook.md`: template の宣言を追加し、翻訳元のハッシュを更新した。
- `cli:docs/en/specdojo/rulebooks/tsd-index-rulebook.md`: template の宣言を追加し、翻訳元のハッシュを更新した。
- `cli:docs/en/specdojo/rulebooks/tsd-rulebook.md`: template の宣言を追加し、翻訳元のハッシュを更新した。
- `cli:docs/ja/specdojo/references/deliverables-reference.md`: 該当する 4 種の行に template へのリンクを追加した。
- `cli:docs/ja/specdojo/rulebooks/sf-index-rulebook.md`: システム化機能一覧の template の宣言を追加した。
- `cli:docs/ja/specdojo/rulebooks/sf-rulebook.md`: システム化機能仕様の template の宣言を追加した。
- `cli:docs/ja/specdojo/rulebooks/tsd-index-rulebook.md`: 技術スタック一覧の template の宣言を追加した。
- `cli:docs/ja/specdojo/rulebooks/tsd-rulebook.md`: 技術スタック詳細定義の template の宣言を追加した。
- `cli:docs/en/specdojo/templates/sf-index-template.md`: システム化機能一覧の英語版 template を新規に追加した。章の見出しと記入欄を持ち、章の順と表の列は rulebook と sample に合わせた。
- `cli:docs/en/specdojo/templates/sf-template.md`: システム化機能仕様の英語版 template を新規に追加した。章の見出しと記入欄を持ち、章の順と表の列は rulebook と sample に合わせた。
- `cli:docs/en/specdojo/templates/tsd-index-template.md`: 技術スタック一覧の英語版 template を新規に追加した。章の見出しと記入欄を持ち、章の順と表の列は rulebook と sample に合わせた。
- `cli:docs/en/specdojo/templates/tsd-template.md`: 技術スタック詳細定義の英語版 template を新規に追加した。rulebook が章の構成を固定していないため sample の構成に沿い、該当しない章は削除できる旨を注記した。
- `cli:docs/ja/specdojo/templates/sf-index-template.md`: システム化機能一覧の日本語版 template を新規に追加した。章の見出しと記入欄を持ち、章の順と表の列は rulebook と sample に合わせた。
- `cli:docs/ja/specdojo/templates/sf-template.md`: システム化機能仕様の日本語版 template を新規に追加した。章の見出しと記入欄を持ち、章の順と表の列は rulebook と sample に合わせた。
- `cli:docs/ja/specdojo/templates/tsd-index-template.md`: 技術スタック一覧の日本語版 template を新規に追加した。章の見出しと記入欄を持ち、章の順と表の列は rulebook と sample に合わせた。
- `cli:docs/ja/specdojo/templates/tsd-template.md`: 技術スタック詳細定義の日本語版 template を新規に追加した。rulebook が章の構成を固定していないため sample の構成に沿い、該当しない章は削除できる旨を注記した。

## 3. 申し送り

- cli の `npm run lint:fm:changed` の失敗（4 件）を解消する必要がある。出力で確認できる指摘には、`docs/en/specdojo/templates/sf-index-template.md` の 51 行目の `&lt;NN&gt;`、`docs/en/specdojo/templates/tsd-template.md` の 98 行目の `&lt;TOKEN&gt;`、`docs/ja/specdojo/templates/tsd-template.md` の 94 行目の `&lt;TOKEN&gt;` がある。残る 1 件は出力が省略されておりファイル名を確認できないため、親の検証ログ `parent-validation-attempt-1-cli_lint-fm-changed.log` を参照する。該当箇所はインラインコードで囲む。
- deliverable scaffold は流せていない（使い捨てのディレクトリでの実行に承認が要り、worktree 内に使い捨ての .specdojo/ の設定も書けなかった）。sf-index・sf・tsd-index・tsd の 4 種が template から作られることを、使い捨てのリポジトリで確かめる。
- CHANGELOG に書く事項: システム機能一覧・システム化機能仕様・技術スタック一覧・技術スタック詳細定義の template（日本語・英語）を追加した。deliverable scaffold は、この 4 種の文書を template から作る。

## 4. 進め方

章の順と表の列を各 rulebook と sample に合わせて、4 種の template を日英で作成した。あわせて rulebook の template 宣言と成果物リファレンスを更新した。
