---
specdojo:
  id: prj-0001:pjr-a7jr-attach-idle-background-footer
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: review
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

### 5.1. 直した内容

- 待ち受けの型: 入力欄の下で画面の最後の行に `· ↓ to manage` がある画面を、待ち受けに足した（`cli:src/orchestrator/attach-idle.ts`）。最後の行だけを見るため、会話の本文に同じ文字列や入力欄の写しが出ても当たらない。`shift+tab to cycle` の型は変えていない。
- 入れない条件: 処理中・承認の確認・書きかけの見分けは今までどおり先に見る。最下行が `↓ to manage` のときは、`✻ Pontificating… (3s)` のような行も処理中とみなす。このときの最下行に `esc to interrupt` が残るかを確かめていないため、入れない側に倒した。
- `--restart-on-update`: 待ち受けとみなす範囲が広がると、版の更新のときに agent を終わらせ、裏の shell や agent も止めてしまう。`↓ to manage` が出ている間は再起動と更新の通知を待ち、register の通知だけを入れるようにした。待つ間は、状態のファイルの `waiting.reason` が新しい値 `background` になる（`cli:src/orchestrator/attach.ts`・`cli:src/orchestrator/attach-status.ts`）。
- 文書: 統括オーケストレーター設計ガイドとコマンドリファレンス（オーケストレーター）の日本語版と英語版を合わせ、翻訳元のハッシュを更新した。

### 5.2. 確認結果

- テスト（`cli:tests/src/orchestrator/attach.test.ts`）: 報告された最下行・shell だけ・agent だけの待ち受け、処理中・承認の確認・書きかけ、本文の引用、通知が入るまでの流れ、再起動の待ちを足した。`attach-limit.test.ts` と合わせて 141 件が通り、型検査も通った。
- 足した画面は実機の録りではない。報告の写しは最下行だけで、入力欄とほかの最下行は推定で組み立てた。テストの説明とコメントに書いてある。
- 型を確かめた版は、録りのある 2.1.348 のままにした。報告された画面の版が分からないため、`↓ to manage` の型は仮の型とコードとガイドに書いた。

### 5.3. 見分けられない状態が続くときの知らせ方

attach から知らせる方法は見送った。

- TUI の動作中に stderr へ書くと、画面が崩れる。
- 見分けられない画面へ注入すると、承認の確認などに文字が入るおそれがある。
- 状態のファイルに理由（`unknown`）・続いた時間・画面の末尾が既にあり、読めば分かる。ただし、読みに行かなければ気づけない点は残る。

次の案は、`specdojo doctor` がこのファイルを読み、`unknown` が長く続いていれば警告すること。要るかは利用者が決める。

### 5.4. 未確認

- 実機での通知。オーケストレーターを起動し直した後に確かめる。
- 裏の処理があるときの処理中の画面と、shell が終わって agent だけが残るときの最下行。後者は `↓ to manage` と `shift+tab to cycle` のどちらでも待ち受けと見分ける。
- agent だけが残り、最下行が `shift+tab to cycle` のままのときは、裏の処理とみなさず、`--restart-on-update` の再起動は今までどおり行う。2.1.348 の録りでは、待ち受けでも `← 1 agent` が出ており、動いている agent と見分けられないため。

### 5.5. CHANGELOG に書く事項

- 不具合修正: `orchestrator attach` で claude を使うとき、裏で shell や agent が動いていて最下行が `↓ to manage` になっている間も、待ち受けなら通知が入るようにしました。`--restart-on-update` の再起動は、裏の処理が終わるまで待ちます。

### 5.6. 保護された設定の変更

なし。

### 5.7. オーケストレーターの確認（2026-12-26）

- attach の状態ファイルに残っていた実際の待ち受けの画面 10 件（最下行が `↓ to manage`、2026-12-24〜12-26）を判定に当てた。直した版は 10 件とも待ち受け、前の版は 10 件とも `unknown` だった。状態ファイルは長い行を切って保存するため、切られた罫線だけを元の形に戻して当てた。
- 実際の処理中の画面の最下行は `⏵⏵ auto mode on · 2 shells · esc to interrupt · ← 1 agent · ↓ to manage` で、処理中とみなした。未確認としていた `esc to interrupt` は、裏の処理があっても残る。
- 承認の確認の文を足した画面は、承認の確認とみなした。
- 残り: 直した版でオーケストレーターを起動し直し、裏の処理がある間に通知が入ることを見てから close する。

### 5.8. 実機での通知の確認（2026-12-27）

0.22.0 で起動し直した claude のオーケストレーター（22:45 に `orchestrator attach` で起動）に、通知が届いた。

- prj-0002 からの起票 6 件（23:02 台）を受けて、23:05:03 に依頼の通知の 1 行が会話へ入った。監視の状態ファイルの `last_injected_at` も同じ時刻である。
- そのとき、裏で PJR-B2PE の `exec run` が動いていた。画面の最下行の文字は記録していない。
- 通知の件数（6 件）は、`register changes --only requests` で読んだ件数と一致した。
- その前に行った自分の記帳（PJR-3CKC の close など）では、通知は入らなかった。通常の project は依頼だけを通知するためで、決めたとおりの動きである。

## 6. 関連ドキュメント

- [[specdojo:coordinator-orchestrator-guide]]
- [[specdojo:command-reference-orchestrator]]
