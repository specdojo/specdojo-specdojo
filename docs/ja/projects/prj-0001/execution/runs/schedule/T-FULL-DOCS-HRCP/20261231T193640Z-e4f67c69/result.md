---
specdojo:
  id: prj-0001:xer-t-full-docs-hrcp-20261231t193640z-e4f67c69
  type: exec-result
  task_id: T-FULL-DOCS-HRCP
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-HRCP/20261231T193640Z-e4f67c69/plan.md
  started_at: "2026-12-31T19:36:53.767Z"
  completed_at: "2026-12-31T19:43:43.111Z"
  agent: opus-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/060-non-functional-requirements/nfr-operations.md
---

# Edit Result

## 1. 実施内容

- `cli:docs/ja/product/060-non-functional-requirements/nfr-operations.md` を新規に下書きした。executor は `status` を `draft` と報告している。
- 要件は、監視 3 件、バックアップ 2 件、手順 2 件、体制の 4 件（`nfr-ops-008`〜`nfr-ops-011`）などで計 11 件とし、要件ごとに測定方法・判定時期・判定者・未達時の扱いを対応させた。根拠の無い値は `_ASSUMPTION_` か `_UNDECIDED_` とし、決める役割を書いた。
- 検査: executor の整形・markdownlint・カタログ検証は成功した。runner の Markdown・frontmatter・mermaid・d2・スキーマの検査のうち、適用されたものは成功した。変更の種類に当たらない検査は `not_applicable` とされた。

## 2. 変更ファイル

- `cli:docs/ja/product/060-non-functional-requirements/nfr-operations.md`: SpecDojo の運用に関する非機能要件を template から新規に下書きした。監視・バックアップ・手順・体制の達成基準 11 件を置き、測定方法・判定時期・判定者・未達時の扱いを対応させた。根拠は代替案比較の「運用適合」、`SC-02`・`SC-03`、既存の `opd-*`・`opr-*`、見張りと routine のガイド・設定である。

## 3. 申し送り

- 任された範囲と文脈: 対象成果物は未作成で、`_CONTEXT_` の指示は無かった。外部の調査は行っていない。型は `nfr-operations` の rulebook・sample・template と `nfr-recipe` を使った。
- 提案値の根拠: `nfr-ops-001` の期限（停止から 2 時間、中断は 4 時間）は、cron の起動が毎時であることと、見張りが中断と見なす既定の 2 時間から決めた。`nfr-ops-002`・`nfr-ops-008` は `opr-index` の日次点検の完了条件、`nfr-ops-004`・`nfr-ops-005` は同書のバックアップ確認・復元演習、`nfr-ops-007` の 3 場面は `opr-incident-response` の未実施の模擬の項目による。`nfr-ops-009` の暫定 1 時間は `opr-docs-site-publishing` の P1 の初動目標をすべての P1 に広げたもの。
- `PO` の判断待ち: 全要件の基準値と判定者の承認、通知を送るか、`PM`・`PO` への直接の連絡手段、確認しない日が続いてよい日数の上限、誤検知の上限（`nfr-ops-003`）、運用後の復元演習の頻度（`nfr-ops-005`）、訓練を受ける人（`nfr-ops-007`）、P1 の連絡期限（`nfr-ops-009`）。承認のときに登録簿の `decision` を起票する。今は該当する項目が無い。
- `PO`・`PM` の判断待ち: 運用の作業時間と支出の上限（`nfr-ops-010`・`nfr-ops-011`）。`SC-02` の上限の決定と合わせる。作業時間と支出を残す記録が今は無いため、`opr-index` の月次点検に記録の欄を足す必要がある。
- 体制の制約: 名簿では `OPS`・`PM`・`PO`・`DEV` を同じ 1 名だけが持つ。交代の要員がいない間、`nfr-ops-007` は判定できず未達として扱うと書いた。
- 関連文書の更新（今回の変更範囲の外）: `nfr-index` の分冊一覧の「運用」の備考、カテゴリ一覧の代表指標、導線の表に、本書の作成を反映する。`cbt-contracts` に `nfr-ops-001`〜`nfr-ops-011` の行と母集団を足し、「7 分冊が未作成」の記述を直す。`sac-operations` を作る。
- 隣接文書の不足: `opd-monitoring` の監視対象「登録項目の期限」は、`opr-index` と `opr-routine-monitoring` を語句で検索した範囲では対応する手順が見つからなかった。`nfr-ops-006` の判定で未達になる見込みがあるため、`OPS` が手順の要否を確かめる。
- 隣接文書の記述のずれ: `opd-index`・`opd-monitoring`・`opd-incident-response`・`opr-index` は、既にある `opd-monitoring`・`opd-incident-response`・`opr-index`・`opr-incident-response`・`opr-routine-monitoring` の一部を「未作成」と書いている。それぞれの改訂のときに直す。
- 型の気づき（1）: `specdojo:nfr-operations-rulebook` の「適用範囲・体制前提」は、何分で次の段へ上げるかを必須とし、通知を送る監視を前提にしている。担当が記録を読みに行く非専任の体制では、分の段階を書けない。直し方の案: 通知が無い場合は「確認の間隔」と「次の確認の機会までに扱いを決める期限」で書いてよいと足す。
- 型の気づき（2）: 同 rulebook の「運用要件一覧」と `specdojo:nfr-recipe` の運用の指標の例は、バックアップの取得処理があることを前提にしている。Git の remote を控えとし専用の取得処理が無い場合の指標（未送信の commit の扱い、復元演習の合格率）が無い。直し方の案: 取得処理が無い場合の指標の例を足す。
- 型の気づき（3）: 運用の負荷と支出の上限を 4 領域のどこに置くかが rulebook に無い。カタログの note は `SC-02` を根拠に挙げるため、今回は「体制」に置いた。直し方の案: 体制の指標の例に作業時間と運用の支出を足す。

## 4. 進め方と型の適用

任された範囲: 対象成果物は未作成で、`_CONTEXT_` の指示は無く、本文へ反映して消した指示も無い。外部の調査は行っていない。 参照した型: `nfr-operations` の rulebook・sample・template と `nfr-recipe`。事実の根拠は、代替案比較の「運用適合」、`SC-02`・`SC-03`、既存の `opd-*`・`opr-*`、見張りと routine のガイド・設定である。 提案値と出どころ: `nfr-ops-001` の期限（停止から 2 時間、中断は 4 時間）は、cron の起動が毎時であることと、見張りが中断と見なす既定の 2 時間から決めた。`nfr-ops-002`・`nfr-ops-008` は `opr-index` の日次点検の完了条件、`nfr-ops-004`・`nfr-ops-005` は同書のバックアップ確認・復元演習による。`nfr-ops-007` の 3 場面は `opr-incident-response` の未実施の模擬の項目による。`nfr-ops-009` の暫定 1 時間は、`opr-docs-site-publishing` の P1 の初動目標をすべての P1 に広げたものである。 未決事項: 全要件の基準値と判定者の承認、通知の要否、運用の作業時間と支出の上限などは `PO`・`PM` の判断待ちで、詳細は申し送りに示す。
