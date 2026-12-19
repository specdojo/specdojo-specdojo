---
specdojo:
  id: prj-0001:pjr-dkmn-attach-live-check
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: medium
  owner: PM
  registered_at: "2026-12-19T04:35:04Z"
  due_on: null
  derived_from:
    - PJR-B9YG
    - PJR-265F
---

# PJR-DKMN experimental の attach を実機で確かめる（0.19.0 の後）

## 1. 概要

PJR-B9YG の通知と PJR-265F の再開の合図を実際の端末で確かめ、PJR-265F の本文の文案を確かめの結果に合わせて入れる。直しは 0.19.x のパッチで出す。

## 2. 入力

- indie の判断（2026-12-19）: attach は experimental のため、実機の確かめは 0.19.0 のリリースの後でよい。直しはパッチリリースでよい。

## 3. 完了条件

- PJR-B9YG（登録簿の変化の通知）: `npm run orch:opus:attach` で起動し、自分の記帳では通知が入らないこと、ほかの project（prj-0002）からの起票で `register に依頼` の 1 行が入ることを確かめ、結果を対応結果に書く。別の人が専用ブランチへ push した起票の通知は、別のアカウントで確かめられるときに確かめ、できなければ単体テストで済ませたことを書く。
- PJR-265F（上限のリセット後の再開の合図）: claude の利用上限に実際に当たったときに、上限の画面の文言（行頭の `⎿` を含む）が検出のパターンに合うこと、リセットの後に止まったままのときだけ合図の 1 行が入ること、自動継続が働いたときは入らないことを確かめる。違っていれば検出を直す todo を起票する。
- PJR-265F の対応結果の「オーケストレーターの本文に足す文案」を、上の確かめの結果に合わせて見直し、indie の承認を得て cli の feature ブランチで本文の正本へ入れる（保護された設定）。`orchestrator:sync` と同期の検査、関係するテストを通す。
- 見つかった直しは、attach が experimental のため 0.19.x のパッチリリースで出す（indie の判断、2026-12-19）。

- PJR-DAD0 から移した残り（claude 2.1.341 での確かめは PJR-DAD0 の対応結果に済み）: codex・opencode で attach を起動し、PJR-JXH1 の `_ASSUMPTION_`（codex・opencode の承認の確認の型、opencode の応答後の画面と重ね表示）を実機で確かめ、違えば型を直す todo を起票する。tmux の中での起動と、`node-pty` が無いときの `launch` への切り替えも確かめ、プロバイダーと版ごとに対応結果へ書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
