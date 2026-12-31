---
specdojo:
  id: prj-0001:xer-t-full-docs-4q7y-20261231t174552z-9f21288e
  type: exec-result
  task_id: T-FULL-DOCS-4Q7Y
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-4Q7Y/20261231T174552Z-9f21288e/plan.md
  started_at: "2026-12-31T17:46:10.361Z"
  completed_at: "2026-12-31T23:35:45.738Z"
  agent: opus-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/060-non-functional-requirements/nfr-reliability.md
---

# Edit Result

## 1. 実施内容

- 信頼性要件の下書き `nfr-reliability.md` を新規作成した。要件は `nfr-rel-001`〜`nfr-rel-007` の 7 件である。
- `nfr-rel-001` の基準は `_UNDECIDED_`、ほかの 6 件は `_ASSUMPTION_` の提案で、`PO` の承認が要る。
- executor の報告では、前回の試行は利用制限により変更なしで終わっていたため、今回は最初から作成した。
- executor は対象ファイルを prettier で整形し、markdownlint はエラーなしだった。親 runner の `lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`validate:schema` は成功し、ほかの検査は変更の種類に当たらず非適用だった。

## 2. 変更ファイル

- `cli:docs/ja/product/060-non-functional-requirements/nfr-reliability.md`: 信頼性要件の下書きを新規作成した（frontmatter の `status` は `draft`）。コマンドと無人の実行について、処理が失敗しない、結果を誤って判定しない、一時的な不調から自動で回復することの許容度を定め、要件 `nfr-rel-001`〜`nfr-rel-007` を記載した。`based_on` は `prj-0001:prj-comparison-of-alternatives`、`part_of` は `nfr-index` とした。

## 3. 申し送り

- 進め方と型の適用: 人が記入した文脈（`_CONTEXT_`）はなく、調査・選定の委任もないため、template を骨組みに、`nfr-reliability-rulebook`・`nfr-recipe`・sample と、リポジトリ内の文書・実装・テスト・登録簿だけを根拠にした。外部の情報は使っていない。`based_on` は `depends_on` にある `prj-0001:prj-comparison-of-alternatives` とし、`nfr-index` は `part_of` で示した。
- 提案値の選定理由: 誤って先へ進む・取り違える・残る事象（`nfr-rel-003`〜`nfr-rel-007`）は、後から直す負担が少人数に集中するため 0 件とした。`nfr-rel-002` は有効な上限の内に原因が解ける失敗だけを分母にするため 100% とした。上限の値の適否を判定しない扱いは PJR-PV38 による。`PO` が承認または修正する。
- 未決: `nfr-rel-001`（異常終了率）の基準値。暦月 1 か月分の実績が出た後に `PO` が決め、登録簿の `decision` に残す。それまで `OPS` が月次点検で件数だけを記録する。
- 未決: `sysd-cross-cutting-policy` の Q1（重要度による再試行の切り替え）と Q2（Routine の起動の上限、終了までの猶予）。`ARC` が案を整理し `PO` が決める。決まったら `nfr-rel-002`・`nfr-rel-004` を見直す。
- 実装との差（`nfr-rel-003`）: `src/exec/run/shared.ts` の `isConfiguredAgentError` は、終了コードが 0 以外なら出力全体への部分一致で利用制限と判定する。引用しただけの文言も当たり、基準 0 件を満たさない見込み。`tests/src/exec/run/run.test.ts` にも、終了コードが 0 以外で引用だけの場合の例がない。`DEV` 向けの `issue` の起票を提案する。
- `nfr-index` の更新が要る（今回の対象外）: 分冊一覧の信頼性の行を「未作成」から `draft` へ、導線の表に信頼性の行を追加、カテゴリ一覧の代表指標を本書に合わせる。同書は `cbt-contracts`・`cbt-policy` も未作成と書いているが、どちらも `draft` で存在する。
- `cbt-contracts` の更新が要る（今回の対象外）: 「概要」の母集団に `nfr-reliability` を加え、「サービスの品質」に `nfr-rel-002`〜`nfr-rel-007` の行を足す。そのとき `QE` が、本書に挙げたテストが測定のしかたの条件をすべて覆うかを照合する（未照合）。
- 要件の境界: 未完了の報告と親検証の失敗の後の完了は `nfr-sec-016` の範囲のため、`nfr-rel-005` は reporter の失敗・時間切れ・統合の失敗に限った。`nfr-availability`・`nfr-integrity`・`sac-reliability` は未作成のため、ID をコード表記で置いた。
- 型の気づき 1: `specdojo:nfr-reliability-rulebook` の「信頼性要件一覧」と `specdojo:nfr-reliability-template` の「適用範囲・前提条件」。指標の例と区分が、営業時間のある常駐の業務システムを前提にしており、都度起動する CLI では MTBF・対象時間帯・システム停止中の行が合いにくい。直し方の案: 都度起動のツールでは実行ごとの失敗率を使い、当たらない区分は理由を書いて省けると一文足す。
- 型の気づき 2: `specdojo:nfr-reliability-template` の「適用範囲・前提条件」の表。正しく止まった処理（検査の不合格や守りによる停止）の数え方の行がなく、失敗と混ざりやすい。直し方の案: 「意図した停止」の行を足す。
- 型の気づき 3: `specdojo:nfr-reliability-rulebook` の「位置づけ」は `nfr-integrity` を挙げていないが、template と sample の導線の表にはある。直し方の案: rulebook の表に `nfr-integrity` を任意の行として足す。

## 4. 進め方と型の適用

`draft` の進め方で、template を骨組みにし、`nfr-reliability-rulebook`、`nfr-recipe`、sample と、リポジトリ内の文書・実装・テスト・登録簿だけを根拠にした。人が記入した文脈（`_CONTEXT_`）と調査・選定の委任はなく、外部の情報は使っていない。提案値の選定理由と未決事項は、申し送りに記載のとおりである。
