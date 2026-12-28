---
specdojo:
  id: prj-0001:xer-pjr-vxvm-20261228t061002z-28c04f29
  type: exec-result
  task_id: PJR-VXVM
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-VXVM/20261228T061002Z-28c04f29/plan.md
  started_at: "2026-12-28T06:10:18.004Z"
  completed_at: "2026-12-28T06:28:40.956Z"
  agent: sonnet-executor
  block_reason: "parent validation failed: cli:test-docs"
---

# Edit Result

## 1. 実施内容

- 指摘 10 件を反映し、運用と命名の標準の食い違いと、定義の無い語を直した。変更は cli の 14 ファイル（日本語版と英語版の各 7 ファイル）と、project の個票 `pjr-vxvm-standards-review-fixes.md`。
- 案と違う直し方をした点が 2 つある。I-5 は rulebook の無い種別を prefix の表から外さず、行を残して注を付けた。P-2 は WBS の語を残し、成果物カタログと Schedule の戦略との対応を 1 段落で書いた。理由は個票の対応結果に記載した。
- 親の検証では `npm run test:docs`（cli）が失敗した（exit 1、`tests/docs/specdojo/english-docs-japanese.test.ts`）。出力の抜粋には `docs/en/specdojo/standards/id-and-file-naming-standard.md` の 592 行目（`雛形` を含む表の行）が、残っている日本語として示されている。
- 親の検証の `lint:md:changed`・`lint:fm:changed`（project と cli）、`lint:mermaid`・`lint:d2`・`validate:schema`（cli）は成功した。executor の `prettier --check` も成功した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/rulebooks/pm-raci-rulebook.md`: 規模の区分に合わせた修正を英語版に反映した。
- `cli:docs/en/specdojo/standards/git-branching-standard.md`: 日本語版に合わせ、常設 worktree の名前の限定をやめた内容を英語版に反映した。
- `cli:docs/en/specdojo/standards/id-and-file-naming-standard.md`: 日本語版の命名標準の修正を英語版に反映した。親の `test:docs` は、この文書の 592 行目に日本語が残っていると示している。
- `cli:docs/en/specdojo/standards/job-definition-standard.md`: Job の記述例の nickname の修正を英語版に反映した。
- `cli:docs/en/specdojo/standards/people-and-organization-definition-standard.md`: 規模の区分への置き換えと WBS の対応の説明を英語版に反映した。
- `cli:docs/en/specdojo/standards/rulebook-authoring-standard.md`: 日本語版に対応する英語版の変更。このファイル固有の変更内容は、executor の報告に記載が無い。
- `cli:docs/en/specdojo/standards/translation-standard.md`: YAML と exec-templates も翻訳の対象であることを英語版に反映した。
- `cli:docs/ja/specdojo/rulebooks/pm-raci-rulebook.md`: RACI の rulebook の語を、小規模・中規模・大規模の区分に合わせた。
- `cli:docs/ja/specdojo/standards/git-branching-standard.md`: 常設 worktree の名前を 5 つに限る決まりをやめ、起動スクリプトが受け付ける形に合わせて 5 つの一覧を例の扱いにした。
- `cli:docs/ja/specdojo/standards/id-and-file-naming-standard.md`: 予約語の表を型のサフィックスに合わせて `rules` を削除し、philosophy の置き場や分割文書などの例外を足した。章「NGパターン」を「禁止事項」に改め、見出しの「（更新）」を外した。rulebook の無い種別は prefix の表に残して注を付けた。
- `cli:docs/ja/specdojo/standards/job-definition-standard.md`: Job の記述例を、別名ではない現行の nickname に改めた。
- `cli:docs/ja/specdojo/standards/people-and-organization-definition-standard.md`: 定義の無かった「最小運用・標準運用・拡張運用」を小規模・中規模・大規模の区分に置き換えた。WBS の語は残し、成果物カタログと Schedule の戦略のどこに当たるかを書いた。
- `cli:docs/ja/specdojo/standards/rulebook-authoring-standard.md`: 指摘の反映として変更した。このファイル固有の変更内容は、executor の報告に記載が無い。
- `cli:docs/ja/specdojo/standards/translation-standard.md`: YAML と exec-templates も翻訳の対象であることを明記した。

## 3. 申し送り

- 親の検証の `npm run test:docs`（cli）が失敗しているため、対応が必要。`docs/en/specdojo/standards/id-and-file-naming-standard.md` の 592 行目などの残った日本語を確認して直すか、意図した記載なら検査側の扱いを判断し、再検証する。出力は省略されているため、全文は `parent-validation-attempt-1-cli_test-docs.log` を参照する。
- CHANGELOG に書く事項: 運用と命名の標準を直した。常設 worktree の名前を 5 つに限る決まりをやめた。予約語の表を型のサフィックスに合わせた（`rules` を削除）。命名標準の章「NGパターン」を「禁止事項」に改め、見出しの「（更新）」を外した。人と組織の定義標準の「最小運用・標準運用・拡張運用」を、小規模・中規模・大規模に改めた。
- 決めること D-1〜D-3 は indie の判断待ちで、当たる文は変えていない。
- ガイドと製品の設計書の記述例に残る `claude-reporter` などの別名は、指摘の範囲外のため変えていない。
- 作業用の `tmp/fix.py`（project の worktree）は削除に承認が要るため、中身を空にして残した。commit の対象外で、削除してよい。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に validate:history-links の script が無い。）

## 4. 進め方

指摘 10 件（G-1・I-1〜I-5・T-1・J-1・P-1・P-2）を cli の日本語版と英語版の文書に反映し、翻訳元のハッシュと個票を更新した。決めること D-1〜D-3 に当たる文、`CHANGELOG.md`、保護された設定、文書の status は変えていない。
