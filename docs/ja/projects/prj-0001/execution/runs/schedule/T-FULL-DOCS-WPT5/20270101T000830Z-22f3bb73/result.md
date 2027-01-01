---
specdojo:
  id: prj-0001:xer-t-full-docs-wpt5-20270101t000830z-22f3bb73
  type: exec-result
  task_id: T-FULL-DOCS-WPT5
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-WPT5/20270101T000830Z-22f3bb73/plan.md
  started_at: "2027-01-01T00:08:44.279Z"
  completed_at: "2027-01-01T00:24:09.264Z"
  agent: sonnet-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/070-system-acceptance-criteria/sac-reliability.md
---

# Edit Result

## 1. 実施内容

- システム受入条件（信頼性）`cli:docs/ja/product/070-system-acceptance-criteria/sac-reliability.md` を新しく下書きした。`status` は `draft` のままである。
- 受入条件として `SAC-REL-02`〜`SAC-REL-07` を置き、すべて合格なら合格とする。基準が未決の `nfr-rel-001` は対象外にした。
- 基準値はすべて `PO` の承認前の仮置きで、受入試験は実施していない。
- 利用制限の検出は、引用だけの出力も利用制限と判定しうる。このため `SAC-REL-03` の該当ケースは不合格になる見込みである。
- runner が実行した適用対象の検査（変更ファイルの Markdown と frontmatter、Mermaid、D2、schema）はすべて成功した。

## 2. 変更ファイル

- `cli:docs/ja/product/070-system-acceptance-criteria/sac-reliability.md`: 信頼性のシステム受入条件を新規に下書きした。`nfr-reliability` と成功基準・受入条件を根拠に、`SAC-REL-02`〜`SAC-REL-07` の合否条件を置いた。未決事項と、未照合の自動テスト対応などの残作業も記載した。

## 3. 申し送り

- 進め方と型の適用: `sac-rulebook`・`sac-recipe`・`sac-sample`・template に沿い、`nfr-reliability` と成功基準と受入条件（`AC-02`・`AC-04`）を根拠にした。隣の `sac-operations`・`sac-security-safety` の書き方にそろえた。外部調査はしていない。新しい閾値は足していない。対象成果物に `_CONTEXT_` の指示はない。
- 仮定: 利用制限と接続障害の回復は、待つか代わりの agent へ切り替える設定で試験する。判定の記録は `QE` がリリースの個票に残す。いずれも `PO` の確認が要る。
- 未決（`PO`）: 信頼性要件の基準値の承認、`nfr-rel-001` の基準、システム設計横断ルールの Q1・Q2、指名した run が利用制限で停止する配布の既定を回復失敗に数えるか。
- 実装との乖離: 利用制限の検出は、終了コードが 0 以外なら出力全体への部分一致で判定する（`cli:src/exec/run/shared.ts` で確認）。`SAC-REL-03` の引用のケースは不合格になる見込み。`PJR-B9FC` の対応結果にある別項目案は、登録簿を検索した範囲では起票されていない。`PM` か `DEV` が起票する。
- 次の作業（`QE`）: 自動テストが各ケースを覆うかを照合し、`cbt-contracts` に `nfr-rel-002`〜`nfr-rel-007` の行を足す。
- 隣接文書の古い記述（本タスクでは変更していない）: `nfr-reliability` は `nfr-availability`・`nfr-integrity` を未作成とし、`sac-reliability` も未作成としている。`nfr-index` は `nfr-reliability` を未作成としている。担当が各文書を更新する。
- 型の気づき: なし
- 適用外の検証: `specdojo catalog validate`（変更は `cli` リポジトリの成果物 1 件だけで、`docs/ja/projects/` 配下は変更していない）

## 4. 進め方と型の適用

`sac-rulebook`・`sac-recipe`・`sac-sample` と template に沿って下書きした。根拠は `nfr-reliability` と、成功基準と受入条件の `AC-02`・`AC-04` である。書き方は隣接する `sac-operations`・`sac-security-safety` にそろえた。利用制限の検出の現在動作は `cli:src/exec/run/shared.ts` で確認した。外部調査はせず、新しい閾値も足していない。対象成果物に `_CONTEXT_` の指示はなかった。利用制限と接続障害の回復を試験する設定と、判定記録の残し方は仮定として扱った。仮定と未決事項の確認先は申し送りに記載した。
