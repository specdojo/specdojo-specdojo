---
specdojo:
  id: prj-0001:xer-t-full-docs-brj6-20261231t224207z-d68df235
  type: exec-result
  task_id: T-FULL-DOCS-BRJ6
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-BRJ6/20261231T224207Z-d68df235/plan.md
  started_at: "2026-12-31T22:42:24.041Z"
  completed_at: "2027-01-01T03:13:16.140Z"
  agent: carbon-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/010-business-specs/020-data-model/stsd-register-entry.md
---

# Edit Result

## 1. 実施内容

- `stsd-register-entry` の採点指摘のうち、F001・F003・F006・F008〜F013 を反映した。F011 は F003 と同じ `T-08` の条件への指摘である。
- major の F006（大きさ）は、本文を 12,210 字から約 9,180 字（sample の約 2.49 倍）に減らし、major の上限 2.5 倍を下回った。字数はシェルでの近似計数で、minor の上限 1.5 倍は超えたままである。
- F004 は、現行の `gl-register` の注記と合わないため直していない。F005 と F014 は判断が要る指摘、F007 は未解消、F002 は起票が必要な指摘として残る。
- runner の検査のうち、適用されたもの（Markdown、frontmatter、Mermaid、D2、schema）はすべて合格した。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/020-data-model/stsd-register-entry.md`: 大きさを減らす方向で本文を直した（F006）。`T-08` の条件に「対応結果が完了条件を満たさない」を加えた（F003・F011）。あわせて F001（未決事項 `M-01` の判断時点）、F008・F009（影響先となる関係仕様の列挙）、F010（検証の実行方法）、F012（`handoff` の完了の扱い）、F013（自己遷移の列挙の説明）の指摘を反映した。

## 3. 申し送り

- 判断が要る指摘 F005: 遷移元だけが違う行を 1 つの遷移にまとめると、`T-26`・`T-27` などの遷移 ID が欠番になる。plan の「ID は変えない」に反し、他文書の範囲指定（`cdfd-register`、`bac-register-lifecycle`）にも影響するため統合していない。確定前にまとめるかを判断する。
- 判断が要る指摘 F014: runner が review の結果で `todo`・`issue` を完了する例外について、完了の承認責任を持つ人（有効化を決めた人、項目 owner など）を決める必要がある。参照した資料では定まらないため、本文は変えていない。
- 確認依頼 F003・F011: `T-08` の条件に「対応結果が完了条件を満たさない」を加えた。根拠は `register-operation-guide.md` の、`review` から `close`・`reject`・`defer`・`wait` のいずれかで終端または保留する記述と、`exec-operation-guide.md` の `incomplete` は `waiting` とする表。人の審査にも適用してよいかを PO が確認する。
- F002: `M-01`（承認・証跡を CLI で強制するかと、業務図にない操作の採否）を `question` などで起票し、その ID を「未決事項」から参照する。executor は起票していない。
- F004 は直していない: 現行の `gl-register` の `tm-register-close` の注記は「note は結論が必須で、`done` だけを選べる」であり、「note は終了させない」の記述は見つからない。本書と矛盾しない。
- F007 は未解消: 運用・検証の章の割合は約 27%（近似計数。major の 30% 未満、minor の 20% 超）。「共通条件と審査・承認」は業務の遷移条件だが、見出しの「承認」により運用の章に数えられる。見出し名は変えないため残した。本文全体が減ったので割合は前回の 21% より上がった。
- F006 の残り: 大きさは major の上限を下回ったが、余裕は約 20 字で、minor の上限（1.5 倍）は超える。遷移が 43 あるため、これ以上の削減には F005 の統合の判断が要る。
- 型の気づき: `specdojo:stsd-sample` と大きさの指標。sample は遷移が 10 で、遷移が 43 の本書は図と表の必須行だけで上限に近づき、条件や補足を削ることになった。直し方の案は、遷移数に応じて上限を調整するか、図の矢印と遷移表の行を大きさの計数から一部除くこと。
- 型の気づき: `specdojo:pm-review-viewpoints` の `operations_headings`。STSD の業務の共通条件を置く「共通条件と審査・承認」が、「承認」の語で文書の運用の章に数えられた。直し方の案は、対象の業務の承認を扱う章を計数から除く条件を加えること。
- 適用外の検証: `specdojo catalog validate`（executor の成果物の変更は cli リポジトリの product 文書だけで、`docs/ja/projects/` 配下は変更していない）
- 適用外の検証: `npm run validate:history-links`（executor は履歴蓄積ファイル（個票、plan、result）を変更していない）
- rate limit後に carbon-executor から sonnet-executor へ切り替え、2027-01-01T03:06:11.696Z に再開

## 4. 進め方と型の適用

fully-guided の磨き込みとして、grade の指摘を対象に既存の成果物を直した。大きさの指摘（F006）は `specdojo:stsd-sample` との字数比で確かめた。rulebook と recipe の個別の適用内容は、executor evidence に記録がない。 `T-08` の条件追加（F003・F011）の根拠は、executor の報告では `register-operation-guide.md` と `exec-operation-guide.md` である。この 2 文書は plan が宣言した参照範囲の一覧にない。人の審査にも適用してよいかは PO の確認が必要である。 未解消の指摘と理由、次のアクションは次のとおり。 - F002: `M-01` は未起票である。`question` などで起票し、その ID を「未決事項」から参照する。 - F004: 現行の `gl-register` の `tm-register-close` の注記に「note は終了させない」の記述が見つからず、本書と矛盾しないため直していない。 - F005: 行をまとめると遷移 ID が欠番になり、plan の「ID は変えない」に反し、他文書の範囲指定にも影響する。確定前にまとめるかの判断が要る。 - F007: 運用・検証の章の割合は約 27%（近似計数）で、minor の 20% を超える。「共通条件と審査・承認」は業務の遷移条件であり、見出し名を変えないため残した。 - F014: AI の review 結果で `todo`・`issue` を完了する例外について、完了の承認責任者を決める判断が要る。参照した資料では定まらないため、本文は変えていない。
