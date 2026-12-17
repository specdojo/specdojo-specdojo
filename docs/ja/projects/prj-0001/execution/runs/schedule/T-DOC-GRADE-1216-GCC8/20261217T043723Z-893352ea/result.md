---
specdojo:
  id: prj-0001:xrr-t-doc-grade-1216-gcc8-20261217t043723z-893352ea
  type: exec-result
  task_id: T-DOC-GRADE-1216-GCC8
  mode: review
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-GCC8/20261217T043723Z-893352ea/plan.md
  started_at: "2026-12-17T04:37:35.124Z"
  completed_at: "2026-12-17T10:37:14.679Z"
  agent: opus-review-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/waza-guide.md
---

# Review Result

## 1. 評価結果の確認

評価結果は最新です。対象は `cli:docs/ja/specdojo/guides/waza-guide.md`、`--target` は `deliverable` です。次の 3 つの鮮度確認を開始時と判断直前の 2 回実行し、いずれも出力はありませんでした。 - `npx specdojo grade list --target deliverable --path cli:docs/ja/specdojo/guides/waza-guide.md --changed-only` - 同じ指定に `--dependency-changed` を付けた確認 - 同じ指定に `--incomplete` を付けた確認 対象文書の sha256（`dd4898d1…`）はサイドカーの `content_hash` と一致しました。grade の `verdict` は `needs-work`、`score` は 93（前回は 87）、finding は blocker 0、major 1、minor 4、note 1 です。

## 2. 判断根拠

- `done_criteria` は 4 件中 2 件が充足し、DC-002（`F001`・`F003`）と DC-004（`F002`・`F004`）が未充足です。この 2 件は完了を妨げます。
- 直す前の版（`node_modules/specdojo` の同じ文書。sha256 `a9c10361…` は旧採点の `content_hash` と一致）と比べ、旧指摘 `F001`〜`F014` の反映を確認しました。ただし、旧 `F001`・`F008` への対応では project 解決順序の例外に `grade` と `trace` が漏れています。旧 `F010` への対応は本文だけが直り、見出しが残っています。
- 直す前の版との比較では、決まりの意味の変化や、判断に要る情報の欠落は見つかりませんでした。
- 次の点は実装または正本と一致しました。project 解決順序の例外に挙げたコマンド、`deliverable scaffold` の対象（`kind: work`）、schedule が一括 `build` に入らないこと、register と schedule の親子関係です。
- 残った指摘の分類は、直し漏れが `F001`・`F003` と `F002`・`F004`、判断が要るものが `F005`、誤検出が `F006` です。
- `F006` の `_TODO_` は 2 か所ともインラインコードの中の説明で、未解決の箇所ではありません。導入済みの specdojo の検査がコードを除かないために出ています。cli の今のソースにはコードを除く処理があります。
- 前の段の変更は対象文書 1 ファイルだけでした。この review では対象文書を変更していません。適用された親の検査（`lint:md:changed`、`lint:fm:changed`、`validate:schema`）はすべて passed です。
- 確認できなかった範囲は、cli リポジトリの Git 履歴と作業ツリーの状態（`git -C` に承認が必要）と、ガイドに載るコマンドの実行です。変更範囲は前の段の evidence と版の比較で確認しました。この範囲を除いても、DC-002 と DC-004 の未充足により `incomplete` の判定になります。

## 3. 未充足事項・改善指示

- 対象文書を再修正して再採点する必要があります。
- 直し漏れ（`F001`・`F003`、DC-002。完了を妨げる）: 「プロジェクト解決順序」の例外に、`grade` と `trace` を加えます。この 2 つは `SPECDOJO_PROJECT` を参照せず、`--project`、`current_project`、`projects` の先頭の順で解決します。根拠は `cli:src/grade/targets.ts` の `resolveProject` と `cli:src/trace/stale.ts` の `selectProjectId` です。
- 直し漏れ（`F002`・`F004`、DC-004。完了を妨げる）: 「deliverable scaffold の生成方針」の表の後の段落から、「`local_id` と同名の template が存在しても、rulebook が文書 ID を宣言していなければ使用しません」を削ります。同じ規則は表にあるため、正本の所在とプレースホルダの一覧だけを残します。
- 判断が要る（`F005`。完了を妨げない）: 見出し「生成系動詞の標準」を「生成系動詞の使い分け」などへ改名するかを決めます。改名する場合は、章名で参照している [[specdojo:command-reference]] もあわせて直します。
- 誤検出（`F006`。文書は直さない）: 導入済みの specdojo の `dist/grade/plan.js` はコードを除かずに検査するため、major になります。コードを除く処理（`src/grade/plan.ts` の `stripMarkdownCode`）を含む版で再採点し、指摘が消えるかを確かめます。
- 前の段からの申し送り（対象外の文書。この review では未確認）: `cli:docs/ja/specdojo/guides/orchestrator-operation-guide.md` が project の解決順序を例外なしで再掲しているとされています。waza-guide の例外と合わせるかを確認します。

## 4. approach に応じた確認

`fully-guided` として確認しました。rulebook、recipe、sample は `_MISSING_` です。前の段の result には、guide 記述標準と既存の章構成を基準にしたと記録されています。求められた磨き込みは旧指摘の反映として確認できましたが、`grade`・`trace` の例外の漏れと、template の規則の重複が残っています。

## 5. decision

- verdict: incomplete
