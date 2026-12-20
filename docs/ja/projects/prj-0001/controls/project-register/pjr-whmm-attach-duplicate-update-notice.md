---
specdojo:
  id: prj-0001:pjr-whmm-attach-duplicate-update-notice
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: low
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-20T10:03:27Z"
  due_on: "2026-12-26"
---

# PJR-WHMM attach が同じビルドの更新の通知を何度も入れる

## 1. 課題内容

dist の作り直しの後、見張りが起動し直すまでの確認ごとに同じ更新の通知を積み、待ち受けのたびに同じ 1 行が繰り返し入る。同じ更新は 1 回だけ知らせる。

## 2. 入力

- - 観測（2026-12-20、prj-0001 の attach）: 18:23 に cli の dist を作り直した後、「[specdojo] specdojo 0.19.0 → 0.19.0（同じ版番号ならビルド更新）。監視を更新しました。…」が 18:4x〜19:0x に 4 回入り、続けて 18:32 の版の更新の分（0.19.0 → 0.19.1）も入った。見張りの子プロセスが新しいビルドで起動し直したのは 18:33 で、その後 dist もパッケージも変わっていない。
  - 原因の見込み（オーケストレーターがコードを読んだ）: 見張りの子（`src/orchestrator/attach-watch-process.ts`）は、版の確かめの基準（`createAttachVersionProbe` の baseline）を起動時にしか取らないため、作り直しの後は起動し直すまで確認のたびに同じ `versionUpdate` を返す。親（`src/orchestrator/attach.ts` の `watch`）はそのたびに `updateNotices` に同じ文を積み、注入のたびに 1 件ずつ取り出すため、同じ通知が待ち受けのたびに繰り返し入る。
  - indie の判断（2026-12-20）: 不具合として起票し、0.19.1 には入れず次の版で直す。

## 3. 影響範囲

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 関係者       | _TODO_ |

## 4. 対応方針

| 項目     | 内容   |
| -------- | ------ |
| 原因     | _TODO_ |
| 対応策   | _TODO_ |
| 依存事項 | _TODO_ |
| 完了条件 | _TODO_ |

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
