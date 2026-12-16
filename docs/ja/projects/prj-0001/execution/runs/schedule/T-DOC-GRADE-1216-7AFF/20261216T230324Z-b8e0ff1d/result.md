---
specdojo:
  id: prj-0001:xrr-t-doc-grade-1216-7aff-20261216t230324z-b8e0ff1d
  type: exec-result
  task_id: T-DOC-GRADE-1216-7AFF
  mode: review
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-7AFF/20261216T230324Z-b8e0ff1d/plan.md
  started_at: "2026-12-16T23:03:35.485Z"
  completed_at: "2026-12-16T23:06:19.692Z"
  agent: opus-review-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/standards/template-authoring-standard.md
---

# Review Result

## 1. 評価結果の確認

評価結果は最新です。executor は次の 3 コマンドを実行しました。 - `npx specdojo grade list --target deliverable --path cli:docs/ja/specdojo/standards/template-authoring-standard.md --changed-only`: 最初と判断直前の 2 回とも出力なし - 同じ対象への `--dependency-changed`: 2 回とも出力なし - 同じ対象への `--incomplete`: 出力なし（評価パイプラインは完了） 評価結果の `content_hash` は、対象文書の sha256 と一致しました。grade の `verdict` は `needs-work`、`score` は 90（前回は 88）です。finding は blocker 0 件、major 1 件、minor 7 件、note 0 件です。

## 2. 判断根拠

- 前段 `T-DOC-GRADE-1216-RARY` の手直し（前回の F001〜F012）は、直す前の版との差分で確認され、実装・正本と合っていました。直す前の版の sha256 は、前回の `content_hash` と一致しています。
- 差分では、見出し・ID・`status` は変わっておらず、判断に要る情報の欠落は見つかりませんでした。決まりの意味の変更は、前回の F009 が求めたカラム定義の適用条件の限定だけです。
- executor の確認では、前段の変更ファイルは対象文書 1 件だけで、前段の検証に失敗はありません。今回の review では変更ファイルはありません。親 runner の検査は、実行されたものがすべて成功し、残りは適用対象外でした。
- 完了条件のうち DC-003 は充足しています。DC-001（F006）、DC-002（F001・F002）、DC-004（F003・F004）は、grade の判定で未充足です。このため完了にできません。
- F008（major、`vp-qe-config-validity`）は誤検出の疑いがあります。指摘された行は記法の説明で、未解決の記入箇所ではありません。`src/grade/plan.ts` の検査が、インラインコードを除かずに `_TODO_` などを照合しているためです。評価結果の判定は置き換えず、検査側の見直しと再評価が必要な点として記録します。
- 確認できなかった範囲: `cli` リポジトリの git 履歴は、コマンドに承認が要るため未確認です。変更範囲は前段の evidence と差分で確かめられており、`verdict` は左右されません。

## 3. 未充足事項・改善指示

- 直し漏れ（F001、DC-002）: ファイル名・ID 規則の参照先を、`specdojo:id-and-file-naming-standard` の「型の文書のlocal-id」に改めてください。
- 直し漏れ（F003、DC-004）: 禁止事項の「埋める対象が決まらないプレースホルダを残さない」は、「プレースホルダ規約」の言い直しなので削ってください。
- 直し漏れ（F004、DC-004）: 記法一覧から `frontmatter_template` と `metadata_template` の行を削ってください。あわせて、禁止事項の「記法一覧にない独自記法」が、この 2 つを禁止したと読まれないことを確かめてください。
- 直し漏れ（F006、DC-001）: 禁止事項の各項目に、理由か違反例を添えてください。
- 直し漏れ（F007）: `_UPPER_SNAKE_` の「成果物には残らない」「残っていれば未記入」という説明から、`_UNDECIDED_` と `_ASSUMPTION_` を除くと明記してください。
- F005 は DC-001・DC-002・DC-004 の未充足をまとめた指摘です。F001〜F004 と F006 の対応で解ける見込みです。
- 判断が要る（F002、DC-002）: `src/register/core.ts` は、個票を作るときに `_RISK_TITLE_` を機械置換します。一方、`specdojo:document-metadata-standard` の「生成時プレースホルダと記入プレースホルダ」も、同じ名称を記入プレースホルダの例にしています。案 1（推奨）は、両方の標準の例を、生成処理が置き換えない名称に替える方法です。メタ情報標準の変更は、別の作業として範囲に加えます。案 2 は、対象文書だけを直し、メタ情報標準は別に起票する方法です。対象文書では「プレースホルダ規約」の良い例も同じ名称なので、合わせて見直してください。
- 誤検出（F008）: 文書は直さず、`src/grade/plan.ts` の `deterministicResults` で、インラインコードとコードブロックを除く対応を別に検討してください。検査を直すまでは、再採点でも同じ指摘が出ます。

## 4. approach に応じた確認

`fully-guided` の review として、対象文書は変更せず、評価結果の鮮度と finding、直す前の版との差分を完了条件に照らして確認しました。rulebook、recipe、sample はいずれも `_MISSING_` です。型の欠落の扱いが実行記録に残っているかを確かめた内容は、executor evidence にありません。

## 5. decision

- verdict: incomplete
