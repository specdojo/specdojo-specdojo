---
specdojo:
  id: prj-0001:xer-t-full-docs-dmd-index-020-20270101t083244z-b89eaa0d
  type: exec-result
  task_id: T-FULL-DOCS-dmd-index-020
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-dmd-index-020/20270101T083244Z-b89eaa0d/plan.md
  started_at: "2027-01-01T08:32:56.554Z"
  completed_at: "2027-01-01T08:37:41.856Z"
  agent: opus-executor
  execution: agent
  approach: draft
  targets:
    - prj-0001:dmd-index
---

# Edit Result

## 1. 実施内容

- データ移行設計（全体構成）`dmd-index` を、template から新規に下書きした。開催記録（HackMD）、Slack の議論、ワークショップの記録などを、登録簿の項目と型に沿う文書へ移すための共通の決まりを定めている。
- 移す先の対応づけ、フルと増分、対応表による冪等性、`run_id` 規約、全件照合の基準、切戻し、対象と非対象を、移行計画、影響調査（データ）、移行テスト計画に合わせて記述した。
- 成果物カタログと Schedule への変換は、移行計画と影響調査（データ）が初めの導入で見送るとしているため非対象とした。カタログの `overview` との食い違いは申し送りに残した。
- executor の整形、markdownlint、カタログ検査は成功した。カタログ検査の警告は未作成・廃止済みのほかの文書についてのもので、`dmd-index` への警告は無い。runner の検査は、適用されたものがすべて成功した。

## 2. 変更ファイル

- `docs/ja/projects/prj-0001/060-migration-planning/dmd-index.md`: template から新規に下書きした。開催記録や Slack の議論などを登録簿と文書へ移すための、対応づけ、フルと増分、対応表による冪等性、`run_id` 規約、全件照合の基準、不合格・切戻し時の戻し方、対象と非対象を記述した。

## 3. 申し送り

- 型の気づき: `specdojo:dmd-index-rulebook` の「対象一覧」と template の「対応DMD」の列。対象別の `dmd-&lt;term&gt;` を作らない対象が混ざる場合の書き方が無い（分冊が全く無い場合の「（本書のみ）」だけが決まっている）。今回は行ごとに「（本書のみ）」と書いた。直し方の案: 対応DMD の列でも「（本書のみ）」を使えること、その場合は変換の対応づけを index に書いてよいことを rulebook に足す。
- 型の気づき: `specdojo:dmd-index-rulebook` の「検証の共通方針」と template。不合格や切戻しのときの戻し方を書く場所が無いが、カタログの `done_criteria` はロールバック方針を求めている。今回は「検証の共通方針」の中に表で書いた。直し方の案: 受入条件と template に「不合格時・切戻し時のデータの戻し方」を足す。
- 型の気づき: `specdojo:dmd-index-rulebook` の「検証の共通方針」。種別が件数・サンプル・重要値に固定され、件数が少なく全件を人が照合する非構造の記録の移行に合いにくい。今回はサンプル照合を全件の内容照合に読み替えた。直し方の案: 全件照合で代えてよいことを記述ガイドに足す。
- 提案した値と理由: 照合は全件（移行テスト計画の件数照合・差分検知が全件のため）、許容差は意味の変わらない言い換えだけ（同書の合否基準のため）、増分の基準は締めの日時と元の記録の番号（移行計画の締めの定義のため）、`run_id` は `DMD-YYYYMMDD-&lt;term&gt;-NN`（rulebook の良い例のため）、担当は `BA`（移行計画の体制の「記録の移し替え」のため）。
- `_UNDECIDED_:` 締めの時点の写しの置き場と読める人。`PO` が抽出を始める前に決める。
- `_UNDECIDED_:` 対応表・照合表・元の記録の保管期間。`PO` が移行手順の確定前に、影響調査（データ）の「許容停止・保存と戻し方」の論点と合わせて決める。
- `_ASSUMPTION_:` 記録先のフォルダ名 `migration/&lt;run_id&gt;/` は本書の提案。`PM` が初期設定のときに決める。
- `_ASSUMPTION_:` 影響調査（データ）にある「検証の完了条件・結果」は移行計画の移行対象一覧に行が無いため、非対象（T の後に新しく書く）と読んだ。`BA` が本書の確定前に確かめ、必要なら `mip-index` の一覧に行を足す。
- 食い違い: カタログの `dmd-index` と `dmd-slack-records` の `overview` は成果物カタログ・Schedule への変換を含むが、移行計画と影響調査（データ）は初めの導入で見送るとしている。本書は後者に合わせて非対象とした。`dmd-slack-records` でも対応づけの案にとどめるか、カタログの文を直すかを `PM` が決める。
- 後続の更新: `mip-index`・`mtp-index`・`imp-data` に `dmd-index` を未作成とする記述が残る。リンクへの置き換えと、`mtp-index` の検証観点との値の一致の確認（`QE`）が要る。
- 確認の限界: `npx specdojo register add --batch ... --dry-run` は executor では拒否されたため、一括起票の記述は `register add`・`register update`・`register close` のヘルプと `cli:src/register/batch.ts` の schema で確かめた。確認用の `tmp/dmd-batch.yaml` は削除が承認されず残っている（commit 対象外）。
- 適用外の検証: `npm run validate:history-links`（個票・plan・result などの履歴蓄積ファイルを変更していないため）

## 4. 進め方と型の適用

draft の進め方で、template を骨組みに新規に下書きした。構造は `specdojo:dmd-index-rulebook` に沿い、内容は移行計画、影響調査（データ）、移行テスト計画に合わせた。文脈の記入と外部調査の委任は無く、外部の情報は使っていない。そのため、反映して消した `_CONTEXT_` の指示の記録は無い。提案値の出典と選定理由は次のとおり。照合を全件とするのは、移行テスト計画の件数照合・差分検知が全件であるため。許容差を意味の変わらない言い換えだけとするのは、同書の合否基準による。増分の基準を締めの日時と元の記録の番号とするのは、移行計画の締めの定義による。`run_id` を `DMD-YYYYMMDD-&lt;term&gt;-NN` とするのは、rulebook の良い例による。担当を `BA` とするのは、移行計画の体制の「記録の移し替え」による。未決事項と前提（写しの置き場、保管期間、記録先のフォルダ名、非対象の解釈）、および型の気づきは申し送りに記載する。
