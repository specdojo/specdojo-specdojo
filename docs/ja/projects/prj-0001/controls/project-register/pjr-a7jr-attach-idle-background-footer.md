---
specdojo:
  id: prj-0001:pjr-a7jr-attach-idle-background-footer
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: high
  registered_at: "2026-12-26T08:56:32Z"
---

# PJR-A7JR 裏の処理が動いている間、orchestrator attach が待ち受けを見分けられず通知が入らない

## 1. 課題内容

claude の画面の最下行が、裏の shell や agent があると shift+tab to cycle でなく ↓ to manage になる。attach は前者だけを待ち受けの目印にするため unknown と判断し、更新の通知も依頼の通知も入らない

## 2. 入力

- 利用者の報告（2026-12-26）: prj-0002 から prj-0001 へ起票したが、prj-0001 に通知が届かない
- 確認（2026-12-26 17:54、attach の状態ファイル）: waiting は kind が update、since が 2026-12-25T15:14:39Z、reason が unknown。`last_injected_at` は null で、2026-12-24T12:55:41Z の起動から一度も入っていない。監視そのものは running で、エラーは無い
- 確認: そのときの画面の最下行は「⏵⏵ auto mode on · 4 shells · ← 1 agent · ↓ to manage」。src/orchestrator/attach-idle.ts の `CLAUDE_PROMPT_BOX` は、入力欄の下に「shift+tab to cycle」がある行を求める
- 確認: register changes --only requests --no-ack は依頼 4 件（26KJ・F7A7・KYX0・V0CG）を出し、検出はできている。同じときに prj-0002 の attach は通知を入れられていた
- 確認: 型を確かめた版は claude 2.1.348、CLI の claude --version は 2.1.358。動いている会話の版は確かめていない
- 未確認: shell が終わって agent の表示だけが残るときの最下行。裏の処理中に通知を入れてよいか（待ち受けと処理中の見分け）も、直すときに決める
- 回避: 相手の会話で register changes --project prj-0001 --only requests を読むよう頼む。担当と期限は未定

- 利用者の方針（2026-12-26）: 裏で shell や agent が動いている間も、通知は届くほうがよい。最下行が `↓ to manage` でも、入力欄があり待ち受けなら通知を入れる。待つのは、AI が応答を処理している間・承認の確認中・入力の書きかけがある間だけとする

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
