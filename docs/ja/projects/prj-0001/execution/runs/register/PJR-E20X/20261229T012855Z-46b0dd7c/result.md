---
specdojo:
  id: prj-0001:xer-pjr-e20x-20261229t012855z-46b0dd7c
  type: exec-result
  task_id: PJR-E20X
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-E20X/20261229T012855Z-46b0dd7c/plan.md
  started_at: "2026-12-29T01:29:04.571Z"
  completed_at: "2026-12-29T01:39:16.579Z"
  agent: opus-executor
  block_reason: "parent validation failed: cli:lint-fm-changed"
---

# Edit Result

## 1. 実施内容

- 運用の template 5 種（`opd-index`・`otp-index`・`otp`・`cop-index`・`cop`）を日本語版と英語版で `draft` として追加した。あわせて rulebook 5 種の template 宣言、`opd-index` の本文、成果物リファレンス、英語版の翻訳元のハッシュを合わせた。
- 親の検証では、cli の `npm run lint:fm:changed` が失敗している（exit 1、エラー 4 件）。内容は未エスケープの山括弧プレースホルダ `&lt;term&gt;` の検知で、確認できる出力には英語版の `cop-template.md`・`otp-template.md` と日本語版の `otp-template.md` が含まれる。
- cli の `lint:md:changed`・`lint:mermaid`・`lint:d2`・`test:docs`・`validate:schema` と、project の `lint:md:changed`・`lint:fm:changed` は成功した。
- `deliverable scaffold` を実行した確認は未実施である。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/deliverables-reference.md`: 英語版の成果物リファレンスの型の列に template へのリンクを足し、翻訳元のハッシュをそろえた。
- `cli:docs/en/specdojo/rulebooks/cop-index-rulebook.md`: template の宣言を入れ、翻訳元のハッシュをそろえた。
- `cli:docs/en/specdojo/rulebooks/cop-rulebook.md`: template の宣言を入れ、翻訳元のハッシュをそろえた。
- `cli:docs/en/specdojo/rulebooks/opd-index-rulebook.md`: 日本語版に合わせて template の宣言と本文を改め、翻訳元のハッシュをそろえた。
- `cli:docs/en/specdojo/rulebooks/otp-index-rulebook.md`: template の宣言を入れ、翻訳元のハッシュをそろえた。
- `cli:docs/en/specdojo/rulebooks/otp-rulebook.md`: template の宣言を入れ、翻訳元のハッシュをそろえた。
- `cli:docs/ja/specdojo/references/deliverables-reference.md`: 成果物リファレンスの型の列に、追加した template へのリンクを足した。
- `cli:docs/ja/specdojo/rulebooks/cop-index-rulebook.md`: template の宣言を入れた。
- `cli:docs/ja/specdojo/rulebooks/cop-rulebook.md`: template の宣言を入れた。
- `cli:docs/ja/specdojo/rulebooks/opd-index-rulebook.md`: template の宣言を入れ、template を不要とする本文の記述を改めた。
- `cli:docs/ja/specdojo/rulebooks/otp-index-rulebook.md`: template の宣言を入れた。
- `cli:docs/ja/specdojo/rulebooks/otp-rulebook.md`: template の宣言を入れた。
- `cli:docs/en/specdojo/templates/cop-index-template.md`: カットオーバー計画の入口（`cop-index`）の英語版 template を追加した。
- `cli:docs/en/specdojo/templates/cop-template.md`: 対象別のカットオーバー計画（`cop`）の英語版 template を追加した。差分と追加だけを記入する形である。親の `lint:fm:changed` で `&lt;term&gt;` のエスケープ漏れが検知されている。
- `cli:docs/en/specdojo/templates/opd-index-template.md`: 運用方針の入口（`opd-index`）の英語版 template を追加した。章の見出しと記入欄を持つ。
- `cli:docs/en/specdojo/templates/otp-index-template.md`: 運用切替計画の入口（`otp-index`）の英語版 template を追加した。
- `cli:docs/en/specdojo/templates/otp-template.md`: 対象別の運用切替計画（`otp`）の英語版 template を追加した。差分と追加だけを記入する形である。親の `lint:fm:changed` で `&lt;term&gt;` のエスケープ漏れが検知されている。
- `cli:docs/ja/specdojo/templates/cop-index-template.md`: カットオーバー計画の入口（`cop-index`）の日本語版 template を追加した。章の順と表の列は rulebook と sample に合わせた。
- `cli:docs/ja/specdojo/templates/cop-template.md`: 対象別のカットオーバー計画（`cop`）の日本語版 template を追加した。共通の内容は入口の文書に従うと書き、差分と追加だけを記入する形にした。
- `cli:docs/ja/specdojo/templates/opd-index-template.md`: 運用方針の入口（`opd-index`）の日本語版 template を追加した。章の見出しと記入欄を持ち、章の順と表の列は rulebook と sample に合わせた。
- `cli:docs/ja/specdojo/templates/otp-index-template.md`: 運用切替計画の入口（`otp-index`）の日本語版 template を追加した。章の順と表の列は rulebook と sample に合わせた。
- `cli:docs/ja/specdojo/templates/otp-template.md`: 対象別の運用切替計画（`otp`）の日本語版 template を追加した。共通の内容は入口の文書に従うと書き、差分と追加だけを記入する形にした。親の `lint:fm:changed` で `&lt;term&gt;` のエスケープ漏れが検知されている。

## 3. 申し送り

- cli の `npm run lint:fm:changed` の失敗（`&lt;term&gt;` が未エスケープ、エラー 4 件）は未解消である。該当行の `&lt;term&gt;` をインラインコードで囲み、同じ検査を再実行する。詳細は `parent-validation-attempt-1-cli_lint-fm-changed.log` を参照する。
- scaffold の確認が未実施。`deliverable scaffold` は `SPECDOJO_AGENT_ROLE` のある実行では CLI が拒み、使い捨てのリポジトリの設定ファイル（`package.json` と `.specdojo/specdojo.config.json`）の作成も保護された設定として拒まれた。agent の外で、使い捨てのリポジトリに `opd-index`・`otp-index`・`otp-&lt;term&gt;`・`cop-index`・`cop-&lt;term&gt;` を載せたカタログを置いて `deliverable scaffold` を流し、最小の雛形でなく今回の template から作られることを確かめる。
- `ready` の rulebook 5 種が `draft` の template を指すため、`index kata-column` が 5 件の警告を出す（終了コードは変わらない）。template を人が確定すると消える。
- `cli:docs/en/specdojo/templates/dct-architecture-template.yaml` の翻訳元のハッシュが古い。この項目では触れていないファイルのため直していない。別の項目で扱うかを決める。
- 確認の途中で作った `tmp/scaffold-check/`（カタログの YAML 1 件）が、削除に承認が要るため project の作業ツリーに残っている。commit の対象外。不要なら消す。
- CHANGELOG に書く事項: 運用方針の入口（`opd-index`）、運用切替計画（`otp-index`・`otp`）、カットオーバー計画（`cop-index`・`cop`）の template を、日本語版と英語版で足した。`deliverable scaffold` でこれらの文書を作ると、最小の雛形ではなく、章の見出しと記入欄のある雛形ができる。作成済みの文書は変わらない。

## 4. 進め方

章の順と表の列をそれぞれの rulebook と sample に合わせて、章の見出しと記入欄のある template を日英で作成した。対象別の `otp` と `cop` は、共通の内容を写すと入口の文書と食い違うため、入口の文書に従うと書き、差分と追加だけを記入する形にした。
