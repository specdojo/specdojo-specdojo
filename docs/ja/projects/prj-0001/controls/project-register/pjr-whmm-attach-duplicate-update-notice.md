---
specdojo:
  id: prj-0001:pjr-whmm-attach-duplicate-update-notice
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: low
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-20T10:03:27Z"
  due_on: "2026-12-26"
  completed_at: "2026-12-22T14:07:40Z"
  conclusion: 同じビルドの更新を 1 回だけ知らせるようにした。本物の attach でも 1 回だけだった
---

# PJR-WHMM attach が同じビルドの更新の通知を何度も入れる

## 1. 課題内容

dist の作り直しの後、見張りが起動し直すまでの確認ごとに同じ更新の通知を積み、待ち受けのたびに同じ 1 行が繰り返し入る。同じ更新は 1 回だけ知らせる。

## 2. 入力

- - 観測（2026-12-20、prj-0001 の attach）: 18:23 に cli の dist を作り直した後、「[specdojo] specdojo 0.19.0 → 0.19.0（同じ版番号ならビルド更新）。監視を更新しました。…」が 18:4x〜19:0x に 4 回入り、続けて 18:32 の版の更新の分（0.19.0 → 0.19.1）も入った。見張りの子プロセスが新しいビルドで起動し直したのは 18:33 で、その後 dist もパッケージも変わっていない。
  - 原因の見込み（オーケストレーターがコードを読んだ）: 見張りの子（`src/orchestrator/attach-watch-process.ts`）は、版の確かめの基準（`createAttachVersionProbe` の baseline）を起動時にしか取らないため、作り直しの後は起動し直すまで確認のたびに同じ `versionUpdate` を返す。親（`src/orchestrator/attach.ts` の `watch`）はそのたびに `updateNotices` に同じ文を積み、注入のたびに 1 件ずつ取り出すため、同じ通知が待ち受けのたびに繰り返し入る。
  - indie の判断（2026-12-20）: 不具合として起票し、0.19.1 には入れず次の版で直す。

## 3. 影響範囲

- 利用者: dist や版を更新した後、オーケストレーターの会話に同じ通知が何度も入り、作業の妨げになる。
- 直す範囲: `src/orchestrator/attach.ts`・`attach-watch.ts`・`attach-watch-process.ts`・`attach-version.ts` とそのテスト。

## 4. 対応方針

- 同じビルドの更新（同じ `before`・`after` と指紋）を、確認のたびに何度も積まない。積まれていない更新だけを 1 回知らせる。
- 更新を知らせた後は、見張りの基準を新しいビルドに合わせる（起動し直すか、基準を取り直す）。起動し直すまでの間の確認で、同じ更新を繰り返し返さない。
- 版が続けて変わったとき（作り直しの後に版番号も上がったときなど）は、最後の状態をまとめて 1 回知らせる（例: 「0.19.0 → 0.19.1」）。
- テスト: 作り直しを検知した後に確認を何度か繰り返しても、積まれる通知が 1 件であること。続けて 2 回変わったときに、知らせが最後の状態を示すこと。
- 確かめは、足したテストと関係するテストを流す。typecheck・全体のテストは親の検証で通す。`CHANGELOG.md`・`package.json` と保護された設定は変えない。対応結果の「CHANGELOG に書く事項」に区分と文案を書く。

## 5. 対応結果

- 完了基準は第 4 節の対応方針とした。同じビルドの検知を繰り返しても通知は 1 件、待ち受けまでの連続更新は最初の版から最新の版へまとめる。
- `cli:src/orchestrator/attach-version.ts` で検知後に比較基準を更新し、更新情報に指紋を含めた。子の差し替え前にも同じ更新を繰り返し返さない。
- `cli:src/orchestrator/attach-watch.ts` で連続した子の差し替え中も最初の `before` と最新の更新先・指紋を保持する。`cli:src/orchestrator/attach.ts` では指紋で重複を除き、未送信の通知を 1 件にまとめる。
- 回帰テストを `cli:tests/src/orchestrator/attach-version.test.ts`・`cli:tests/src/orchestrator/attach-watch.test.ts`・`cli:tests/src/orchestrator/attach.test.ts` に追加・更新した。差し替え前後の反復確認、連続更新、通知済み更新の再通知抑止、同じ版番号の別ビルド、再起動オプションの有無を対象とする。
- 検証: 変更ファイルの Prettier 整形と `git diff --check` を実施。単体テスト・型検査・文書 lint は pipeline の指定に従い親 runner が実行する。`npx specdojo catalog validate --project prj-0001` は成功（別リポジトリ文書の `based_on` 解決・sample 宣言などの警告あり）。

### CHANGELOG に書く事項

- 区分: Fixed
- 文案: `orchestrator attach` が同じビルド更新を繰り返し通知する問題を修正し、待ち受けまでの連続更新を最新の状態にまとめて通知する。

オーケストレーターの確かめ（2026-12-21 未明）: 1 回目で通った。版の見張り（attach-version）が、一度知らせた更新の後に基準を新しいビルドへ進め、同じビルドを繰り返し返さないようにした。attach 側は知らせた更新のビルドの指紋を覚え、同じ指紋の更新を重ねて通知しない。見張りの子を差し替える間も、最初の「前の版」を保つ（0.19.0 → 0.19.0 のような表示を防ぐ）。単体テスト 3 本を足し、親の検証 12 種はすべて通った。cli の develop に --no-ff で取り込んだ。本物の attach で版を上げたときの通知の回数は、次に版を上げるときに確かめる。

## 6. 関連ドキュメント

- [[specdojo:coordinator-orchestrator-guide|統括オーケストレーターガイド]]（register の変化の通知）
- [[specdojo:command-reference-orchestrator|オーケストレーターコマンドリファレンス]]
