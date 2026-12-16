---
specdojo:
  id: prj-0001:xrr-t-doc-grade-1216-19aw-20261216t231433z-8c830626
  type: exec-result
  task_id: T-DOC-GRADE-1216-19AW
  mode: review
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-19AW/20261216T231433Z-8c830626/plan.md
  started_at: "2026-12-16T23:14:45.128Z"
  completed_at: "2026-12-16T23:18:04.791Z"
  agent: opus-review-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/standards/document-metadata-standard.md
---

# Review Result

## 1. 評価結果の確認

評価結果は最新です。対象は `cli:docs/ja/specdojo/standards/document-metadata-standard.md` です。 - `npx specdojo grade list --target deliverable --path cli:docs/ja/specdojo/standards/document-metadata-standard.md --changed-only`: 開始時と判断直前の 2 回とも出力なし。 - 同じコマンドの `--dependency-changed` 指定: 2 回とも出力なし。 - 同じコマンドの `--incomplete` 指定: 出力なし。評価パイプラインは完了しています。 - 対象文書の SHA-256 は、評価結果の `content_hash` と一致しています。 grade の `verdict` は `needs-work`、`score` は 91（前回は 81）です。finding は blocker 0 件、major 1 件、minor 5 件、note 1 件です。

## 2. 判断根拠

- 完了条件のうち充足しているのは DC-003 だけです。DC-001 は F004、DC-002 は F001 と F006、DC-004 は F003 と F004 により、grade の判定で未充足です。このため完了にできません。
- 前段の T-DOC-GRADE-1216-ZQ84 の手直しを、直す前の版との差分で確かめました。直す前の版の SHA-256 は、前回の `content_hash` と一致しています。照合した箇所は実装・正本と合っていました。
- 意味が変わった箇所は、前回の指摘が求めたものでした。メタ情報を書く判断に要る情報の欠落は見つかりませんでした。
- 前段の変更は対象文書 1 件だけで、適用された検査はすべて成功しています。今回の review では成果物を変更していません。
- 確認できなかった範囲: `cli` リポジトリの git 履歴は、コマンドに承認が必要なため未確認です。変更範囲は前段の evidence と 2 つの版の差分で確かめており、verdict には影響しません。

## 3. 未充足事項・改善指示

- 直し漏れ（F001、DC-002）: 「共通原則」と「成果物の記述例」にある例の ID を、`prj-0001:prj-scope` と `prj-0001:imp-business` に直します。
- 直し漏れ（F003、DC-004）: `metadata_template` と `frontmatter_template` の規則を雛形の各節にまとめます。「テンプレート自身のメタ情報と生成物 Frontmatter の分離」と「独立 YAML データファイルのメタ情報」は、参照だけにします。
- 直し漏れ（F004、DC-001・DC-004）: `id` のパターン、`rulebook` の許容形式、配列の重複禁止を、schema への参照に置き換えます。
- F005 は DC-001・DC-002・DC-004 の未充足をまとめた指摘です。F001・F003・F004・F006 に対応すれば解ける見込みです。
- 直し漏れ（別文書、F002）: `cli:docs/ja/specdojo/references/command-reference.md` には、現行の評価対象は Markdown で YAML はエラーになる、という古い記述があります。YAML に対応済みの実装（`src/shared/document-metadata.ts`、`src/grade/targets.ts`）に合わせて直します。対象文書の修正は不要です。
- 判断が必要（F006、DC-002）: Markdown テンプレート自身の `rulebook` を、必須とするか省略可とするかを決めます。成果物スキーマは必須としていますが、`.remarkrc.yaml` の `schemaRules` に `templates/` の対応がなく、実物も持つものと持たないものが混在しています。案 1（推奨）は省略可と明記する案です。`frontmatter_template` 側の `rulebook` で準拠先が分かり、既存テンプレートを直さずに済みます。案 2 は必須とし、持たないテンプレートと `schemaRules` を直す案です。
- 誤検出の疑い（F007、major）: 指摘された行は記法を説明する表で、未解決の記入箇所ではありません。`src/grade/plan.ts` の検査が、インラインコードを除かずに `_TODO_` と `_ASSUMPTION_` を照合しています。文書は直さず、インラインコードとコードブロックを検査対象から除く対応を別に検討し、その後に再評価します。検査を直すまでは、再採点でも同じ指摘が出ます。
- 判断が必要（grade の指摘にない申し送り）: 対象文書は `_RISK_TITLE_` を、生成処理が置換しない記入プレースホルダの例にしています。一方、`src/register/core.ts` は `_&lt;TYPE&gt;_TITLE_` の形の名前を組み立てています。また、T-DOC-GRADE-1216-7AFF の review は、個票の作成時に機械置換されると記録しています。`template-authoring-standard` と合わせて、生成処理が置き換えない名称に例を替えるかを決めます。
- 判断が必要（前段からの持ち越し、前回の F007）: 「継続品質評価」の節を別文書へ移すかを決めます。参照中心の今の形で残す案を推奨します。今回の grade では `vp-arc-single-responsibility` が level 4 で、移設を求める指摘は出ていません。
- 削った情報の補足: 「履歴は job run と evidence、合意形成は review result が担う」という説明は、command-reference の検索では同じ説明が見つかりませんでした。メタ情報を書く判断には不要なため、完了は妨げません。残す必要があれば command-reference に追記します。

## 4. approach に応じた確認

fully-guided の確認方針に沿い、rulebook・recipe・sample との整合は照合し直さず、grade の結果を finding として扱いました。この 3 つはいずれも `_MISSING_` です。前段の result には、`standard-authoring-standard` の章構成を基準にした扱いが残っています。

## 5. decision

- verdict: incomplete
