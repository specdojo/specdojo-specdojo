---
specdojo:
  id: prj-0001:xer-t-doc-grade-1216-eqg8-20261217t031348z-5c9f02b0
  type: exec-result
  task_id: T-DOC-GRADE-1216-EQG8
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-EQG8/20261217T031348Z-5c9f02b0/plan.md
  started_at: "2026-12-17T03:14:00.267Z"
  completed_at: "2026-12-17T03:19:46.308Z"
  agent: carbon-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/docs-editing-guide.md
---

# Edit Result

## 1. 実施内容

- `cli:docs/ja/specdojo/guides/docs-editing-guide.md` を編集した。executor は、採点の指摘 F001〜F021 をすべて反映し、frontmatter の `status` は変更していないと報告している（差分は 123 行の追加、143 行の削除）。
- 重複していた説明を統合し、文書サイトの生成物などの説明を `packages/docs-site/README.md` への参照に置き換えた。あわせて「図を作る」の章と「サイドバーと検索の範囲」の節を追加し、「文書の変更の履歴を調べる」を章にした。
- 親 runner の検査では、`lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`test:docs`、`validate:schema` のうち実行対象となったものがすべて成功した。変更内容に該当しない検査は非適用となった。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/docs-editing-guide.md`: 採点の指摘 F001〜F021 を反映した。対象は、対象範囲と読者の記述、VSIX の作成元と導入手順、実行記録の公開や表整形など現状と異なる記述、図の検査方法、重複する説明、章と節の構成、リポジトリの呼び分けなど。「おすすめの使い方」「なぜプレビューが重要か」は「よくあるミス」に、「この仕組みを使う理由」は表の章の冒頭に統合した。「図を作る」の章と「サイドバーと検索の範囲」の節を追加し、「文書の変更の履歴を調べる」を章にした。

## 3. 申し送り

- 進め方と型の適用: rulebook / recipe / sample は `_MISSING_` のため、`depends_on` の `specdojo:guide-authoring-standard` と既存の記述を基準にした。指摘は `specdojo-vscode` の README・`package.json`・`src/markdown-table.ts`、`specdojo-cli` の docs-site・docs-lint の実装と README、hook・CI 設定に照らして確認した。
- 統合・削除: 「おすすめの使い方」「なぜプレビューが重要か」は「よくあるミス」に統合した (F006)。「この仕組みを使う理由」は表の章の冒頭に統合した (F007)。文書サイトの生成物・`.gitignore`・旧配置の説明は `packages/docs-site/README.md` への参照に置き換えた (F008)。
- 章構成: 「図を作る」の章と「サイドバーと検索の範囲」の節を追加し、「文書の変更の履歴を調べる」は章に上げた (F009・F019・F020)。残した節の見出し名は変えていない。
- 実装の不具合 (対象外): `vscode:src/markdown-table.ts` はセル内の `\|` を列の区切りとして分割し、`[[id\|表示名]]` を含む表を壊す。修正の起票を検討する。直した後は、ガイドの表の章の注意書きを外す。
- 別文書の古い記述 (対象外): `vscode:README.md` の導入の章に `packages/vscode-specdojo` の記述が残っている。
- 未確認: VSIX の導入手順は実行していない。`specdojo/specdojo-vscode` を利用者が clone できる公開状態かも確認していない。
- `project:tmp/edit.py` は実行も削除も承認が必要で残った。`tmp/` 配下のため commit の対象外。
- 適用外の検証: `npx specdojo catalog validate`（成果物の変更は `cli` の `docs/ja/specdojo/guides/` だけで、`docs/ja/projects/` 配下に変更がない）
- rate limit後に carbon-executor から sonnet-executor へ切り替え、2026-12-17T03:16:18.622Z に再開

## 4. 進め方と型の適用

rulebook / recipe / sample はいずれも `_MISSING_` のため、`depends_on` の `specdojo:guide-authoring-standard` と対象成果物の既存の記述を基準にした。指摘は `specdojo-vscode` の README・`package.json`・`src/markdown-table.ts`、`specdojo-cli` の docs-site・docs-lint の実装と README、hook・CI の設定に照らして確認した。重複は統合し（F006・F007）、文書サイトの生成物・`.gitignore`・旧配置の説明は `packages/docs-site/README.md` への参照に置き換えた（F008）。章と節の構成は F009・F019・F020 に対応して見直し、残した節の見出し名は変えていない。
