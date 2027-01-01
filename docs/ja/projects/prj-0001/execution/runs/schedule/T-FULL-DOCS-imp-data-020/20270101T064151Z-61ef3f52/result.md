---
specdojo:
  id: prj-0001:xer-t-full-docs-imp-data-020-20270101t064151z-61ef3f52
  type: exec-result
  task_id: T-FULL-DOCS-imp-data-020
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-imp-data-020/20270101T064151Z-61ef3f52/plan.md
  started_at: "2027-01-01T06:42:07.040Z"
  completed_at: "2027-01-01T06:54:30.583Z"
  agent: sol-executor
  execution: agent
  approach: draft
  targets:
    - prj-0001:imp-data
---

# Edit Result

## 1. 実施内容

- 影響調査（データ）の下書きを作成し、5つのデータ対象について変更要否・影響度・対応方針、契約とテストへの波及、受入確認、未決事項を整理した。`status` は `draft` のまま維持した。

## 2. 変更ファイル

- `docs/ja/projects/prj-0001/050-impact-analysis/imp-data.md`: 5つのデータ対象の変更要否・影響度・対応方針、契約とテストへの波及、受入確認、未決事項を記載した。

## 3. 申し送り

- 変更ファイル: docs/ja/projects/prj-0001/050-impact-analysis/imp-data.md。result は pipeline 指示に従い未編集。
- 進め方と型の適用: imp-data-rulebook の6章と必須列を採用し、template を骨組み、sample を粒度の参考とした。共通規約、prj-overview、imp-business、その先行成果物 cdfd-jibungoto-planet、関連カタログを参照した。recipe は未宣言だが rulebook は not-needed を宣言している。
- 提案の根拠: imp-business 第4・5章の初期5種類の型、検証記録の代替、カタログ・Schedule を必須にしない方針をデータ影響へ展開した。元記録を保持する前提、対象期間と節目、担当は提案・仮定として明示した。外部調査・技術値の選定はない。元の `_CONTEXT_` 指示はない。
- 未決事項: 移行対象一覧・正本の切替範囲は BA、許容停止時間・保存と復旧は PO、聞き取り記録と検証代替・PJR-S3VZ のテスト追跡先は QE、暦日・役割分担と負荷の具体化は PM に引き継ぐ。第6章に決定期限と当面の扱いを記載。
- カタログ検査は終了コード0。対象外の未作成成果物と廃止文書への参照に警告があった。関連カタログの修正は行っていない。Markdown・frontmatter 等の親検証は runner に委ねる。
- 型の気づき: なし
- 適用外の検証: `npm run validate:history-links`（登録簿個票・既存plan・resultなどの履歴ファイルを変更していない。）
- 適用外の検証: `npm run validate:schema:file`（変更はMarkdown成果物のみで、YAMLファイルの変更はなく、当該scriptもpackage.jsonに存在しない。）

## 4. 進め方と型の適用

`imp-data-rulebook` の必須要素と列を基準に、template を骨組み、sample を粒度の参考として作成。共通規約、`prj-overview`、`imp-business`、関連する先行成果物とカタログを参照した。提案は `imp-business` の初期5種類の型、検証記録の代替、カタログと Schedule を必須にしない方針をデータ影響へ展開し、元記録の保持、対象期間・節目・担当は提案または仮定として記載した。外部調査や技術値の選定はない。未決事項と次の担当は本文と executor の申し送りに記録されている。
