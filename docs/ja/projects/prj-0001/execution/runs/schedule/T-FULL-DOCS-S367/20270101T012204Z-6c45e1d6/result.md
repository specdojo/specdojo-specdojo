---
specdojo:
  id: prj-0001:xer-t-full-docs-s367-20270101t012204z-6c45e1d6
  type: exec-result
  task_id: T-FULL-DOCS-S367
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-S367/20270101T012204Z-6c45e1d6/plan.md
  started_at: "2027-01-01T01:22:32.410Z"
  completed_at: "2027-01-01T01:30:02.596Z"
  agent: opus-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/030-architecture/020-infrastructure/tsd-docs-site.md
---

# Edit Result

## 1. 実施内容

- `tsd-docs-site.md` の採点の指摘 17 件（major 3・minor 14）をすべて扱った。`packages/docs-site` の依存導入の追加、設定の既定値と引数の扱いの確定、未解決事項の整理が中心である。
- F001 のうち、許容するライセンス条件と更新方針の採否の基準は PO の判断が要るため、`_UNDECIDED_` のまま申し送る。
- runner の検査では、該当する `lint:md:changed`・`lint:fm:changed`・`lint:mermaid`・`lint:d2`・`validate:schema` が成功した。型検査とテストは、変更の種類に該当しないためスキップされた。

## 2. 変更ファイル

- `cli:docs/ja/product/030-architecture/020-infrastructure/tsd-docs-site.md`: 採点の指摘に対応して加筆・修正した（46 行追加、40 行削除）。依存導入の手順に `packages/docs-site` の依存導入を加え、設定の既定値と引数の扱いを確定した。未解決事項の表の内容を整理し、確認のきっかけと未登録である旨を示した。生成の合否条件に `unresolved wikilink` の警告 0 件を加えた。動作確認の冒頭の重複する断り書きは削り、実測していない旨を「検査環境と未確認条件」の段落に集めた。

## 3. 申し送り

- 作業用ファイル `tmp/s367-edit.mjs` の後片付けと、未解決事項の起票の要否の判断を除き、追加の確認事項は executor の申し送りを参照する。
- 判断が要る指摘（F001 の一部）: 第三者依存について許容するライセンスの条件と、バージョン更新方針の採否の基準は決定の記録が無い。本文には PO へ渡す材料と、PJR-7QX9 で採用継続が決まっている範囲だけを書き、基準は `_UNDECIDED_` のまま残した。次の作業: ARC が材料をそろえ、PO が決める。
- 未解決事項 `ISSUE-01`〜`ISSUE-03` に対応する未完了の項目は、登録簿の生成済みビューの題名と説明を検索した範囲では見つからなかったため、本文に未登録と書いた。追跡するなら起票が要る。
- 期日は合意の記録が無いため `_UNDECIDED_` のままとし、確認のきっかけ（異なる OS での構築、scope / channel の新しい組合せ、依存の追加や版の範囲の変更、遅くとも `ready` 化の判断時）を加えた。きっかけは ARC の案であり、合意済みの期限ではない。
- F017 の根拠: 設定の優先順位は `site-scope.ts`・`site-channel.ts`・`bin/specdojo-docs-site.js` と VitePress の実装を読んで確定し、`_TODO_` を外した。VitePress の `--base` はサイトの `base` だけを上書きし、図の画像 URL に反映されない。構築・閲覧の確認記録が無いことは `ISSUE-02` に事実として残した。
- F013 の合否条件は、既存の「未解決の警告を成功扱いしない」という記述に合わせて `unresolved wikilink` の警告 0 件とした。現在の構築で 0 件になるかは実測していない。
- 進め方: 指摘を実装とほかの正本に照らすため、plan が宣言した文書のほかに、指摘が名指しした CLI の `CONTRIBUTING.md`・`package.json`・`ci.yml`・`tsd-index`・`site-channel.ts`・`site-scope.ts`・`bin/specdojo-docs-site.js`・`opr-docs-site-publishing` と、docs-site の README・図の生成の実装、`dev-guard.mjs`、PJR-7QX9、登録簿の生成済みビューを読み取り専用で参照した。誤りとして直さなかった指摘は無い。
- 統合・削除した記述: 動作確認の「前提と最終利用の確認」の冒頭の断り書きを削り、実測していない旨は「検査環境と未確認条件」の段落に集めた。
- 作業用の `tmp/s367-edit.mjs` は、実行も削除も許可されず project の worktree の `tmp/` に残っている。未実行で commit の対象外。worktree の片付けのときに消してよい。
- 型の気づき: なし
- 適用外の検証: `npm run validate:history-links`（履歴蓄積ファイル（個票・plan・result）を変更していない）
- 適用外の検証: `specdojo catalog validate`（変更は cli リポジトリの製品文書だけで、docs/ja/projects/ 配下の成果物を変更していない）

## 4. 進め方と型の適用

指摘は実装とほかの正本に照らして直した。plan が宣言した文書のほかに、指摘が名指しした CLI の `CONTRIBUTING.md`・`package.json`・`ci.yml`・`tsd-index`・`site-channel.ts`・`site-scope.ts`・`bin/specdojo-docs-site.js`・`opr-docs-site-publishing`、docs-site の README と図の生成の実装、`dev-guard.mjs`、PJR-7QX9、登録簿の生成済みビューを読み取り専用で参照した。誤りとして直さなかった指摘は無い。 F001 は、PO へ渡す材料と、PJR-7QX9 で採用継続が決まっている範囲だけを本文に書き、許容するライセンス条件と更新方針の採否の基準は記録が無いため `_UNDECIDED_` とした。次の作業は、ARC が材料をそろえ、PO が決めることである。 F002 の期日は合意の記録が無いため `_UNDECIDED_` のままとし、確認のきっかけを ARC の案として加えた。合意済みの期限ではない。F003 は、対応する未完了の登録簿項目が生成済みビューの題名と説明の検索範囲で見つからなかったため、未登録と書いた。 F013 の合否条件は、未解決の警告を成功扱いしないという既存の記述に合わせて 0 件とした。現在の構築で 0 件になるかは実測していない。F017 は、`site-scope.ts`・`site-channel.ts`・`bin/specdojo-docs-site.js` と VitePress の実装を読んで設定の優先順位を確定し、`_TODO_` を外した。VitePress の `--base` はサイトの `base` だけを上書きし、図の画像 URL には反映されない。構築・閲覧の確認記録が無いことは `ISSUE-02` に残した。 削除・統合した記述は、動作確認の「前提と最終利用の確認」の冒頭の断り書きである。実測していない旨は「検査環境と未確認条件」の段落に集めた。 型の気づき: なし
