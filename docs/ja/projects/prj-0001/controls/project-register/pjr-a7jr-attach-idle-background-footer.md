---
specdojo:
  id: prj-0001:pjr-a7jr-attach-idle-background-footer
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: in-progress
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-26T08:56:32Z"
  due_on: "2027-01-05"
  commit_type: fix
  commit_scope: orchestrator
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
- 仕分け（2026-12-26、specdojo-orchestrator）: 理由: 依頼に気づけない不具合で、方針は indie が決めている。優先度は high のまま着手する

## 3. 影響範囲

| 観点         | 影響                                                    |
| ------------ | ------------------------------------------------------- |
| スコープ     | `orchestrator attach` で claude を使う会話の通知        |
| スケジュール | 届いた依頼に気づくのが遅れる                            |
| コスト       | なし                                                    |
| 品質         | 監視は正常と表示されるのに、通知が入らない              |
| 関係者       | オーケストレーターを使う人、ほかの project へ起票する人 |

## 4. 対応方針

| 項目     | 内容                                                                                                           |
| -------- | -------------------------------------------------------------------------------------------------------------- |
| 原因     | claude の最下行が、裏の処理があると `shift+tab to cycle` でなく `↓ to manage` になり、待ち受けの型に当たらない |
| 対応策   | 入力欄があれば、最下行が `↓ to manage` の画面も待ち受けとする                                                  |
| 依存事項 | なし                                                                                                           |
| 完了条件 | 下の一覧のとおり                                                                                               |

- 入力欄があり待ち受けなら、裏で shell や agent が動いていて最下行が `↓ to manage` でも通知が入る。
- AI が応答を処理している間・承認の確認中・入力の書きかけがある間は、今までどおり入れない。
- 報告された画面（shell と agent が動いている・`auto mode on` の表示）と、shell だけ・agent だけの形をテストで確かめてある。実機の録りでない画面は、そのことが分かるように書いてある。
- 会話の本文に同じ文字列が出ても、待ち受けと誤らない。
- 監視を始めてから画面を見分けられない状態が長く続くときに、利用者が気づける方法を検討し、入れるか見送るかと理由を書いてある。
- 型を確かめた claude の版の記載と、通知の仕組みのガイドが実装に合っている。
- 実機での通知の確認は、オーケストレーターの起動し直しの後に行う。executor はここを未確認と書けばよく、未完了にはしない。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 保護された設定の変更が要るときは、案を対応結果に書き、報告の `handoff` にも書く。
- 日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
