---
specdojo:
  id: prj-0001:xer-t-full-docs-imp-data-075-20270101t082802z-ef1f6f23
  type: exec-result
  task_id: T-FULL-DOCS-imp-data-075
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-imp-data-075/20270101T082802Z-ef1f6f23/plan.md
  started_at: "2027-01-01T08:28:16.888Z"
  completed_at: "2027-01-01T08:31:39.402Z"
  agent: opus-executor
  execution: agent
  approach: fully-guided
  targets:
    - prj-0001:imp-data
---

# Edit Result

## 1. 実施内容

- 影響調査（データ）`imp-data.md` を、作成済みになった移行計画・移行テスト計画・影響調査（I/F・運用）の今の内容に合わせて更新しました。
- executor は、F001〜F009 が前回の修正（`9091e8b52`）で本文に反映済みであることを、契約一覧と影響調査（業務）に照らして確認しました。これらの指摘への追加の変更はしていません。
- F010 の `_ASSUMPTION_` は前回の修正で除かれています。残る `_UNDECIDED_` は人の決定待ちとして残しました。
- executor の整形・markdownlint・カタログ検証と、適用対象となった親 runner の検査は通過しました。カタログ検証の WARN は、executor の報告では未作成の移行文書と廃止した文書に関するもので、今回の変更が原因ではありません。

## 2. 変更ファイル

- `docs/ja/projects/prj-0001/050-impact-analysis/imp-data.md`: 存在する 4 文書への参照をリンクにし、波及先を是正しました。停止許容時間・切替・切戻しの案を反映し、日付を定める時点についての古い記述を直しました。

## 3. 申し送り

- 型の気づき: なし
- 判断が要る指摘（F010 に関連）: 残した `_UNDECIDED_` は導入先の人の決定待ち。移す記録の具体の一覧と切替案の確定は `BA`、停止許容時間 0 分と切戻しの案の確認および元記録の保存期限は `PO`、聞き取り記録の扱いと todo による代替の可否は `QE`、暦日と役割分担は `PM`、参加負荷の上限は `PO` が決める。
- 参照範囲の判断: 「未作成と書いた文書が今あるかを確かめ、今の中身に合わせる」というフェーズ指示に基づき、`depends_on` の外の `mip-index`・`mtp-index`・`imp-operations`・`imp-interface`・`cbt-contracts` を読み取り専用で参照した。`based_on` は変えていない。
- 次のアクション: `prj-0001:dmd-index` と `prj-0001:dmd-slack-records` は未作成。作成後に、本書の波及先の参照をリンクへ替え、「影響詳細一覧」の未作成の注記を外す。
- 関連文書の気づき（未変更）: `mip-index` の「関連ドキュメント」は `mtp-index` を未作成と書いているが、今は存在する。`mip-index` を直すタスクで更新が要る。
- 作業用ファイル `tmp/fix-imp-data.mjs` は、実行と削除が許可されず残っている。`tmp/` 配下のため commit 対象外。
- 適用外の検証: `npm run validate:history-links`（executor が変更したのは imp-data.md だけで、個票・plan・result を変更していないため）

## 4. 進め方と型の適用

rulebook を構造の基準とし、sample は形式の確認だけに使いました。recipe は `not-needed` です。「未作成と書いた文書が今はあるかを確かめる」というフェーズ指示に基づき、`depends_on` の外の `mip-index`・`mtp-index`・`imp-operations`・`imp-interface`・`cbt-contracts` を読み取り専用で参照しました。`based_on` は変えていません。F001〜F009 は反映済みと確認したため追加の変更をせず、F010 は人の決定が必要な `_UNDECIDED_` だけを残しました。
