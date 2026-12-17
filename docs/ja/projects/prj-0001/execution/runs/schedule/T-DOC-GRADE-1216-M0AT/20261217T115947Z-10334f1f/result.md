---
specdojo:
  id: prj-0001:xrr-t-doc-grade-1216-m0at-20261217t115947z-10334f1f
  type: exec-result
  task_id: T-DOC-GRADE-1216-M0AT
  mode: review
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-M0AT/20261217T115947Z-10334f1f/plan.md
  started_at: "2026-12-17T12:00:02.428Z"
  completed_at: "2026-12-17T12:07:36.803Z"
  agent: opus-review-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/ryu-guide.md
---

# Review Result

## 1. 評価結果の確認

評価結果は最新です。対象は `cli:docs/ja/specdojo/guides/ryu-guide.md`、`--target` は `deliverable` です。 - `npx specdojo grade list --target deliverable --path cli:docs/ja/specdojo/guides/ryu-guide.md --changed-only`: 最初の確認と verdict 直前の2回とも出力なし。 - `npx specdojo grade list --target deliverable --path cli:docs/ja/specdojo/guides/ryu-guide.md --dependency-changed`: 同じく2回とも出力なし。 - `npx specdojo grade list --target deliverable --path cli:docs/ja/specdojo/guides/ryu-guide.md --incomplete`: 出力なし（評価パイプラインは完了済み）。 - `sha256sum ../cli/docs/ja/specdojo/guides/ryu-guide.md`: サイドカーの `content_hash`（42e83cb8…）と一致。 grade の `verdict` は `needs-work`、`score` は 90 で、finding は blocker 0 件、major 1 件、minor 6 件、note 0 件です。直す前は 82 点、major 5 件、minor 7 件でした。

## 2. 判断根拠

- grade は完了条件 DC-002（正本・実装との整合）と DC-004（同じ説明を2か所に持たない）を未充足と判定しています。`done_criteria` は4件中2件が充足で、DC-003 は解消しています。この未充足があるため、タスクは完了できないと判断しました。
- 前の段 T-DOC-GRADE-1216-2PPZ が直した旧 F001〜F012 の箇所は、実装、テンプレート、`dct.schema.yaml`、`command-reference`、ドキュメントメタ情報標準と合っており、決まりの意味の変更は見つかりませんでした。`recipe-guided` を統合・削除の対象外にした点は、テンプレートに合わせた修正です。
- 前の段の edit の evidence では、cli の変更は対象文書1件だけで、適用された検証はすべて成功しています。今回の review run では成果物の変更はありません。
- finding の仕分けは、直し漏れが F001〜F006、誤検出が F007 で、判断が要る指摘はありません。
- F007（major）は誤検出です。指摘箇所の `_TODO_` はインラインコードによる記法の説明で、未解決の論点ではありません。完了を妨げる理由には数えていません。
- 確認できなかった範囲があります。直前の版との全文差分は、cli リポジトリの git log が承認待ちで実行できませんでした。代わりに、旧 grade の引用と、直前の版とはハッシュが異なる `node_modules/specdojo` の旧版で確かめています。このため、直前の版との比較は限定的です。
- カタログ記述例の schema 検証は目視のみです。

## 3. 未充足事項・改善指示

- 直し漏れ F001・F005（DC-002）: 参照範囲の表の `freeform` 行に、register 経由で指定があるときの個票の `入力` を加えてください。`src/exec/plans-generation.ts` は `approach` を問わず「個票の入力（前提）」を plan に差し込み、`command-reference` の `register` 章も同じ説明をしています。同じ理由で、`入力` の記載がない「未指定」行も合わせて確かめてください。
- 直し漏れ F002（DC-004）: TSD の具体例の末尾は、続けて `fully-guided` へ渡すことだけを残し、`_CONTEXT_:` の扱いはドキュメントメタ情報標準の `文脈の目印` への参照にまとめてください。
- 直し漏れ F003（DC-004）: approach の選び方の図の後の段落は、`bootstrap` を選ぶ条件と `freeform` との境目に絞ってください。`not-needed` の宣言と、`draft` を自動選択しないことの記述は、ほかの箇所に残るかを確かめてから削ってください。
- 直し漏れ F004: DC-002 と DC-004 の未充足をまとめた指摘です。F001・F002・F003・F005 を直せば解消する見込みです。
- 直し漏れ F006: 「edit の実装の根拠と未作成の依存」を、実装の根拠と未作成の依存の2項目に分けてください。旧版では別の項目で、前の段の統合で生じた指摘です。
- 誤検出 F007（major）: 文書は直さず、`vp-qe-config-validity` の検査でインラインコードを除外するかを別に検討してください。
- 対象外の文書: `command-reference` の `register` 章にある、カタログなしで使える `approach` の列挙に `draft` がありません。実装 `src/register/deliverable-target.ts` の `CATALOG_LESS_APPROACHES` には含まれるため、別タスクで列挙を実装に合わせてください。

## 4. approach に応じた確認

fully-guided の磨き込みは、旧 finding の箇所に行われています。rulebook、recipe、sample はいずれも `_MISSING_` で、`guide-authoring-standard` と `prj-overview` を基準にしたことが前の段の result に残っています。残る finding のうち DC-002 と DC-004 に関わるものは完了条件に直結するため、完了を妨げます。

## 5. decision

- verdict: incomplete
