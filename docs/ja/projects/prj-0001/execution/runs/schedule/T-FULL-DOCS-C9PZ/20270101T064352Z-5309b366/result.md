---
specdojo:
  id: prj-0001:xer-t-full-docs-c9pz-20270101t064352z-5309b366
  type: exec-result
  task_id: T-FULL-DOCS-C9PZ
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-C9PZ/20270101T064352Z-5309b366/plan.md
  started_at: "2027-01-01T06:44:09.016Z"
  completed_at: "2027-01-01T06:53:24.374Z"
  agent: opus-executor
  execution: agent
  approach: draft
  targets:
    - prj-0001:imp-operations
---

# Edit Result

## 1. 実施内容

- 影響調査（運用）を rulebook の 6 章構成で新規に下書きした（`status: draft`、`based_on` は `prj-0001:imp-business`）。
- 運用 9 件を判定し、影響度は高 3・中 4・低 2、運用面の結論は条件付き受入の推奨とした。
- executor の確認では、対象ファイルの整形と markdownlint、`npx specdojo catalog validate` が passed。カタログの警告は未作成の文書と廃止済みの文書への参照で、本成果物への指摘はない。
- 親 runner の確認では、`lint:md:changed`・`lint:fm:changed`・`lint:mermaid`・`lint:d2`・`validate:schema` のうち、適用対象となった実行がすべて passed。その他の検査は変更種別により非適用。

## 2. 変更ファイル

- `docs/ja/projects/prj-0001/050-impact-analysis/imp-operations.md`: 影響調査（運用）を新規作成した。ハックデーを中心とする活動への SpecDojo 導入について、影響する運用の変更要否と影響度、対応方針、運用面の受入結論、未決事項を整理した。

## 3. 申し送り

- 本書の結論は条件付き受入の推奨であり、承認の判断は `PO` が行う。
- 任された範囲と文脈: 個票の入力・カタログの brief・成果物内の `_CONTEXT_:` はいずれもなく、調査・選定の委任はない。本文へ反映して消した指示もない。recipe と template は `_MISSING_` だが、rulebook が `not-needed` と宣言しているため、rulebook と sample だけで進めた。
- 本文で提案とした値: 成功条件 4 件、許容停止時間（当日は 0 分、開催日の間は次の開催日まで）、点検の時期（開催日の 1 週間前）、開催の直前 1 週間は道具を上げないこと、見送り・代替の再評価条件。月 1 回の開催と、開催が空く月がある事実（2021-11-27 の次は 2022-01-22）から `BA` の案として置いた。`PO` の承認が要る。
- `PO` が決める未決事項: `OPS` を受け持つ人と代わりの人、初動の上限、agent の費用とアカウントの負担、管理用リポジトリの持ち方（PJR-2BA6、起票済み）、routine を動かす場所。PJR-2BA6 以外の 4 件は未起票で、question としての起票を `PM` が判断する。
- 代替 2 件（定期処理、道具の更新）と見送り 2 件（Schedule による計画の運用、問い合わせと初参加者の受け入れ）は、`PO` の承認後に理由とともに decision として登録する。
- カタログの `overview` は導入後を「routine/Schedule駆動の運用」とするが、`imp-business` は `P-03`・`P-04` を必須にしない判定である。本書は `imp-business` に合わせ、月次の開催を起点に残し、routine を代替、Schedule を見送りとした。`PO` がこの方針を承認する場合は、`dct-impact-analysis.yaml` の `overview` の表現を見直す候補になる。
- `imp-data`・`imp-interface`・`mip-index`・`cop-index`・`otp-index`・`mtp-index` は未作成のため、カタログの ID だけで参照した。作成後に、記録の保全と復元の行と、期限の置き方を見直す。
- 隣接文書の気づき: `opd-monitoring` の「関連ドキュメント導線」は `opd-incident-response`・`opr-index`・`opr-routine-monitoring` を未作成としているが、3 件とも既に存在する。本タスクの範囲外のため直していない。
- 型の気づき 1: `specdojo:imp-operations-rulebook` の「影響詳細一覧」。対応方針の値が `実施` / `代替` / `見送り` だけのため、変更要否が `否` で現行のまま続ける運用も見送りと書き、再評価条件・期限と decision への転記が要る。直し方の案: `現行維持` を足すか、変更要否が `否` の行の扱いを書く。
- 型の気づき 2: `specdojo:imp-operations-rulebook` の「影響分析サマリ」。境界値の例が営業時間中の停止や当番の上限で、常時稼働のサービスを持たない活動の運用（月次の集まりなど）では当てはめ方が分からない。直し方の案: 「次の開催日までに扱いを決める」のような活動の周期を基準にした例を足す。
- 型の気づき 3: `specdojo:imp-operations-rulebook` の「対応方針」と対象期間。期限と期間の例が暦日だけで、暦の期日を持たない導入の検討では書き方に迷う。直し方の案: 節目や開催回で示してよい条件と、日付へ置き換える担当・時点を書く決まりを足す。
- 型の気づき 4: `specdojo:imp-operations-rulebook` の「影響分析サマリ」。影響度を、対応しない場合の影響で判定するのか、対応した後に残る影響で判定するのかが書かれていない。本書は対応しない場合とし、本文に明記した。直し方の案: 判定の時点を 1 文で定める。
- 適用外の検証: `npm run validate:history-links`（個票・plan・result などの履歴蓄積ファイルを変更していないため）
- 適用外の検証: `npm run validate:schema:file`（YAML ファイルを変更しておらず、`package.json` にこの script もないため）

## 4. 進め方と型の適用

draft の進め方で、rulebook の 6 章構成と sample を参考に下書きした。recipe と template は `_MISSING_` だが、rulebook が `not-needed` と宣言しているため、rulebook と sample だけで進めた。根拠は `imp-business`、`cdfd-jibungoto-planet`、SpecDojo の運用方針・手順、`bac-routine`、`cbt-contracts`、routine と登録簿の運用ガイドで、外部の調査はしていない。個票の入力、カタログの brief、成果物内の `_CONTEXT_:` はいずれもなく、調査・選定の委任はない。本文へ反映して消した指示もない。提案値は成功条件 4 件、許容停止時間（当日は 0 分、開催日の間は次の開催日まで）、点検の時期（開催日の 1 週間前）、開催の直前 1 週間は道具を上げないこと、見送り・代替の再評価条件である。月 1 回の開催と、開催が空く月がある事実（2021-11-27 の次は 2022-01-22）を理由に `BA` の案として置いたもので、`PO` の承認が要る。影響度は対応しない場合の影響で判定した。未決事項は `OPS` を受け持つ人と代わりの人、初動の上限、agent の費用とアカウントの負担、管理用リポジトリの持ち方、routine を動かす場所で、`PO` が決める。
