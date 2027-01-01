---
specdojo:
  id: prj-0001:xer-t-full-docs-mip-index-020-20270101t063950z-429c4def
  type: exec-result
  task_id: T-FULL-DOCS-mip-index-020
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-mip-index-020/20270101T063950Z-429c4def/plan.md
  started_at: "2027-01-01T06:40:07.015Z"
  completed_at: "2027-01-01T07:29:42.780Z"
  agent: carbon-executor
  execution: agent
  approach: draft
  targets:
    - prj-0001:mip-index
---

# Edit Result

## 1. 実施内容

- 移行計画（`prj-0001:mip-index`）の下書きを、template の9章構成で新規作成しました。
- 根拠は imp-business、cdfd-jibungoto-planet、成功基準と受入条件、PJR-1F46、PJR-2BA6、pm-roles です。根拠のない値は `_ASSUMPTION_` / `_UNDECIDED_` とし、決める役割と時期を付けました。
- 前の attempt は rate limit で停止し、成果物の変更はなかったため、最初から作成しました。

## 2. 変更ファイル

- `docs/ja/projects/prj-0001/060-migration-planning/mip-index.md`: ソーシャルハックデー中心の反復開発から SpecDojo ベースの運営への移行計画の下書きを、9章構成で新規作成しました。根拠のない値や未決の事項は `_ASSUMPTION_` / `_UNDECIDED_` で示し、決める役割と時期を付けています。

## 3. 申し送り

- 進め方と型の適用: 構造は mip-index-rulebook の9章、組み立ては recipe、開始の雛形は template。sample は粒度の参考だけに使った。調査・選定を任された `_CONTEXT_` はなく、外部調査はしていない。本文に反映して消した `_CONTEXT_` もない。`based_on` はカタログの `depends_on` に合わせて imp-business のみ。
- 提案（人の確定が必要）: 記録の正本を T で一斉に切り替え、型と業務は節目ごとに広げる（`BA` が本書の確定前に決める）。出典は imp-business の未解決事項「記録の正本を切り替える時点」の当面の扱い。並行移行は二重記録の負担を理由に選ばない案。
- 仮置き（`PO` が確かめる）: 反復開発の途中で切り替えるものとし、imp-business の「初回のハックデー」を T と読み替える。停止許容時間は0。集中支援は T の後の開催3回分。
- 仮置き（`PM` が T の前に確定）: 問い合わせの応答目標は、当日分はその回の報告まで、開催日以外は次の開催日の前日まで。
- 未決: Role code と進行役の担当者、作業時間と現金支出の上限、「重大な不一致」の決まり、管理用リポジトリの持ち方（PJR-2BA6）は `PO`。各フェーズの所要時間はリハーサル後に `PM` が見積もる。
- 整合の確認（次の行動）: `PO` / `BA` は、imp-business の対応方針の期限（開発の最初から導入する読み方もできる）と、本書の「途中で切り替える」仮定が合うかを確かめる。合わなければ、どちらかを直す。
- 後続: dmd-index・dmd-slack-records・mtp-index・cop-index・cop-specdojo-operations・otp-index・otp-hypercare の作成時に、本書の成功条件の項目名・判定点 GO1〜GO3・対象範囲を引き継ぐ。
- 型の気づき: `specdojo:mip-index-template` / `specdojo:mip-index-rulebook` の「カットオーバー概要」「成功条件・受入基準」は、システムやデータを一度に切り替える移行を前提にしている。進め方（業務の運営）の移行では、当日の判定の後も数週間から数か月の定着の判定が残り、当日タイムラインの表に置きにくかった。直し方の案: rulebook に「定着後の判定点は同じ表に相対時刻で続けて書いてよい」と明記する。
- 適用外の検証: `npm run validate:history-links`（履歴蓄積ファイル（pjr 個票・plan・result）を変更していない）
- rate limit後に carbon-executor から sonnet-executor へ切り替え、2027-01-01T07:25:49.049Z に再開

## 4. 進め方と型の適用

draft の進め方で、構造は mip-index-rulebook、組み立て方は recipe、開始の雛形は template に従いました。sample は粒度の参考にだけ使いました。調査や選定を任された `_CONTEXT_` はないため、外部調査はしていません。本文に反映して削除した指示もありません。記録の正本の切り替え方などの提案値と仮置きは、人が確かめて確定する必要があります。出典と未決事項の詳細は申し送りに示します。
