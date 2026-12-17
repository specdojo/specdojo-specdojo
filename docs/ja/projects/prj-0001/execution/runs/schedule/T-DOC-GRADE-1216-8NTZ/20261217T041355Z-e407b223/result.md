---
specdojo:
  id: prj-0001:xrr-t-doc-grade-1216-8ntz-20261217t041355z-e407b223
  type: exec-result
  task_id: T-DOC-GRADE-1216-8NTZ
  mode: review
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-8NTZ/20261217T041355Z-e407b223/plan.md
  started_at: "2026-12-17T04:14:12.610Z"
  completed_at: "2026-12-17T04:21:53.312Z"
  agent: opus-review-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/project-move-guide.md
---

# Review Result

## 1. 評価結果の確認

評価結果は最新です。executor は、次の鮮度確認を開始時と判断直前の 2 回実行し、どちらも出力がありませんでした。 - `npx specdojo grade list --target deliverable --path cli:docs/ja/specdojo/guides/project-move-guide.md --changed-only` - `npx specdojo grade list --target deliverable --path cli:docs/ja/specdojo/guides/project-move-guide.md --dependency-changed` `--incomplete` を付けた同じ確認も出力がなく、評価パイプラインは完了しています。対象文書の sha256 は、今回の評価結果の `content_hash`（a7846c64…）と一致します。 grade の `verdict` は `pass`、`score` は 93（前回は `needs-work`、84）です。finding は blocker 0、major 0、minor 9、note 0 です。

## 2. 判断根拠

- `done_criteria` は 4 件中 3 件が充足し、DC-004（同じ説明を 2 か所に持たず、正本への参照にしていること）だけが未充足です。finding の F002・F003・F007 が該当し、タスクの完了を妨げます。
- executor は、直す前の版（`node_modules/specdojo` にある同じ文書。sha256 88dae103… は旧採点の `content_hash` と一致）と今の版を比べ、旧指摘 F001〜F012 の反映を確認しました。旧 F013 は本文だけが直り、見出しは残っています。
- executor が照合した追記は実装・正本と合っており、決まりの意味の変更と、判断に要る情報の欠落は見つかりませんでした。
- executor の報告では、前の段の evidence にある変更は対象文書 1 件だけで、適用された検証はすべて成功しています。今回の review 段では変更ファイルはありません。runner の検証では、適用された `lint:md:changed`、`lint:fm:changed`、`validate:schema` が成功し、ほかは変更種別により非適用です。
- 確認できなかった範囲は 2 点です。1 点目は `cli` リポジトリの Git 履歴と作業ツリーの状態で、`git -C` に承認が必要でした（変更範囲は前の段の evidence と版の比較で確認しています）。2 点目はガイドの移行手順の実行です。executor は、どちらも `verdict` に影響しないと判断しています。

## 3. 未充足事項・改善指示

- 直し漏れ（F002・F007、DC-004。完了を妨げる）: 削除前の点検の説明は「点検後に元から外す」の章に残し、「取り返しのつかない操作の前の確認」の段落は、直後の再確認の指示とまとめて縮めてください。
- 直し漏れ（F003・F007、DC-004。完了を妨げる）: 手順1の前提は「定期起動を止める」「未統合の変更を取り込む」だけを残してください。登録項目・schedule タスク・exec ブランチの残存の確認は `project move --check` に任せます。
- 直し漏れ（F001。単独では完了を妨げない）: F003 と同じ行なので一緒に直してください。状態の列挙を残す場合は、schedule タスクの `blocked` を加えます。grade は DC-002 を充足と判定しているため、直した後の再採点で確かめてください。
- 直し漏れ（F004）: `git add` の対象に `.gitattributes` を加えてください。`config init` が `.markdownlint.yaml` を作った場合も追加すると書いてください。
- 直し漏れ（F005）: トップレベルの `kata_authority` と `kata_locale` を明記して写す指示を加えてください。`kata_authority` を省略していた場合は、元リポジトリのディレクトリ名から決まる値を指定します。
- 直し漏れ（F006）: `coordinator.manages` と `coordinated_by` を使う構成では `external_projects` の別名を先に宣言することと、[[specdojo:coordinator-orchestrator-guide]] の「新しいリポジトリへ移す」への参照を加えてください。
- 判断が要る（F008）: 見出し「元から新しい管理先を宣言する」「新しい管理先から元を宣言する」「手順5: 元のリポジトリの文書サイトから外す」を、本文の呼称にそろえて改名するか決めてください。前の段の plan が見出しの変更を禁じていたため残っています。executor の確認では、`cli` の `docs`・`src`・`packages` にある Markdown と TypeScript に、ほかの文書からの参照はありません。
- 判断が要る（F009）: 元リポジトリのリモートに残る旧い専用ブランチを、移行後に削除するか参照用に残すか決めてください。移行後も書き込まないことは、この判断を待たずに明記できます。
- 誤検出に分類した指摘はありません。

## 4. approach に応じた確認

fully-guided の確認を行いました。rulebook・recipe・sample は `_MISSING_` で、guide の記述標準と既存の章構成を基準にしたことが、前の段の result に記録されています。

## 5. decision

- verdict: incomplete
