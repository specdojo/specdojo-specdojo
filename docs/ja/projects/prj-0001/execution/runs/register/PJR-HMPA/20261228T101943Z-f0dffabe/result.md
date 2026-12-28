---
specdojo:
  id: prj-0001:xer-pjr-hmpa-20261228t101943z-f0dffabe
  type: exec-result
  task_id: PJR-HMPA
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-HMPA/20261228T101943Z-f0dffabe/plan.md
  started_at: "2026-12-28T10:22:38.219Z"
  completed_at: "2026-12-28T10:32:40.299Z"
  agent: opus-executor
  block_reason: "parent validation failed: cli:lint-fm-changed"
---

# Edit Result

## 1. 実施内容

- 運用手順書の入口（`opr-index`）用の template を、日本語版と英語版で新しく作った。章の見出しは、`opr-index` の rulebook の本文要件と sample の 12 章に合わせた。
- rulebook の `template` の宣言と本文、成果物リファレンスの型の列を直し、英語版と翻訳元のハッシュも合わせた。executor は個票の作業内容と対応結果を記入したと報告している。
- 親の検証では、cli リポジトリの `npm run lint:fm:changed` が失敗した。新しい template の日本語版と英語版の両方で、山括弧プレースホルダ `&lt;term&gt;` がエスケープされていないと検知された。cli の `lint:md:changed`、`lint:mermaid`、`lint:d2`、`test:docs`、`validate:schema` は成功した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/deliverables-reference.md`: 英語版の成果物リファレンスで、`opr-index` の行の型の列に template へのリンクを足した。
- `cli:docs/en/specdojo/rulebooks/opr-index-rulebook.md`: 英語版の rulebook で、`template` の宣言を直し、template を不要とする文を、骨組みは template を正本とする文に置き換えた。
- `cli:docs/ja/specdojo/references/deliverables-reference.md`: 日本語版の成果物リファレンスで、`opr-index` の行の型の列に template へのリンクを足した。
- `cli:docs/ja/specdojo/rulebooks/opr-index-rulebook.md`: 日本語版の rulebook で、`template` の宣言を直し、template を不要とする文を、骨組みは template を正本とする文に置き換えた。
- `cli:docs/en/specdojo/templates/opr-index-template.md`: `opr-index` 用の英語版の template を新しく作った。親の検証の `lint:fm:changed` は、23 行目の未エスケープの `&lt;term&gt;` をエラーにしている。
- `cli:docs/ja/specdojo/templates/opr-index-template.md`: `opr-index` 用の日本語版の template を新しく作った。親の検証の `lint:fm:changed` は、19 行目の未エスケープの `&lt;term&gt;` をエラーにしている。

## 3. 申し送り

- cli の `npm run lint:fm:changed` の失敗が残っている。`docs/ja/specdojo/templates/opr-index-template.md`（19 行目）と `docs/en/specdojo/templates/opr-index-template.md`（23 行目）の `&lt;term&gt;` をインラインコードで囲むなどの直しと、再検査が必要である。
- CHANGELOG に書く事項（0.23.0）: 運用手順の入口（`opr-index`）用の template を、日本語版と英語版で足した。`deliverable scaffold` で `opr-index` を作ると、最小の雛形ではなく、12 章の見出しと記入欄のある雛形ができる。作成済みの文書は変わらない。
- 生成する文書の `id` は `_PROJECT_ID_:_LOCAL_ID_` とした。製品の文書では修飾なし、project の文書では修飾ありの ID に置き換わり、`opr-index` の rulebook の ID の規則に合う。

## 4. 進め方

分冊用の `opr-template` は章の構成が合わないため兼用にせず、利用者の決定に沿って入口用の template を新しく作った。章の見出しは `opr-index` の rulebook の本文要件と sample に合わせ、関連する rulebook と成果物リファレンスを日本語版と英語版の両方で更新した。
