---
specdojo:
  id: prj-0001:xer-t-full-docs-gl-execution-070-20270101t004518z-04b80140
  type: exec-result
  task_id: T-FULL-DOCS-gl-execution-070
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-gl-execution-070/20270101T004518Z-04b80140/plan.md
  started_at: "2027-01-01T00:45:32.719Z"
  completed_at: "2027-01-01T00:48:50.932Z"
  agent: sonnet-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/010-business-specs/060-glossary/gl-execution.yaml
---

# Edit Result

## 1. 実施内容

- 採点の指摘 F001〜F015 のうち、F014 を除く 14 件を直した。major の F006 も含まれる。
- F014（minor、見出しの大文字表記の揺れ）は、見出しの名前を変えないという plan の指示に従い、直していない。
- schema 検査と整形確認は成功した。親 runner が実行した `lint:md:changed`、`lint:fm:changed`、`validate:schema` も成功した。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/060-glossary/gl-execution.yaml`: `tm-routine-policy` の注記を routine の schema と `stsd-routine-run` に合わせて短くした（F006〜F009）。lease を取る定義でも busy で skip した回は流し直すため、逆の記述を削り、流し直しの詳細は `source` に委ねた。`overlap` は予約項目と明記し、定義に端末間の取り合いを加えた。run は pipeline の状態の注記で、lock と lease は実行方針の注記で説明した（F002）。見張りの定義に手当てを加え、`orchestrator watch-scan` と `exec watch` の区別を注記した（F004）。F001・F003・F005・F010〜F013・F015 は指摘どおりに直した。

## 3. 申し送り

- F014（minor）は未修正: 見出し `Job の統合前 review` の表記統一は、`見出しの名前は変えない` という plan の指示と衝突する。直す場合の案は `ジョブの統合前 review` への改名で、tm-routine-action の注記内の参照も合わせて直す
- 対象文書の `status` は `ready` のまま内容を直した。定義を変えたのは tm-routine-policy と tm-execution-watch の 2 語なので、人の確認を勧める
- 型の気づき: なし
- 適用外の検証: `npm run validate:history-links`（履歴蓄積ファイルを変更していない）

## 4. 進め方と型の適用

型は `gl-rulebook` と既存の記述を基準にした。新しい章や形式の追加がないため、sample は読み込まず、転記もしていない。指摘の裏付けには、用語集の `source` が指す `stsd-routine-run` と `exec-watch-guide`、`exec-operation-guide`、関係する schema を読み取り専用で参照した。流し直しの詳細は用語の注記に再掲せず、`source` の参照先に委ねた。未解消の指摘は F014 だけで、理由は見出しの名前を変えないという plan の指示との衝突である。次のアクションは申し送りの改名案を参照する。
