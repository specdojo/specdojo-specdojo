---
specdojo:
  id: prj-0001:pjr-jxh1-attach-codex-opencode
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-14T16:51:12Z"
  completed_at: "2026-12-14T17:15:07Z"
  conclusion: codex 0.177.4 と opencode 1.19.6 の待ち受け・処理中の型を実機の録りから attach-idle に足した（890ebc9）。承認の確認（codex・opencode）と opencode の応答後の画面・重ね表示は公開のソースからの仮の型で、_ASSUMPTION_ として 4 段目で実機確認
  derived_from:
    - PJR-S7N9
  depends_on:
    - PJR-481X
---

# PJR-JXH1 orchestrator attach で codex と opencode の待ち受けを見分ける

## 1. 概要

codex 0.177.4 と opencode 1.19.6 の実機の画面の録りから待ち受け・処理中の型を決め、attach-idle の表に足す。承認の確認と opencode の応答後の画面は仮の型

## 2. 入力

- PJR-9SCM の設計の「実装の分け方の案」の 3 段目。cli は feature/coordinator で統合する
- 2026-12-15、オーケストレーターが codex・opencode を node-pty で起動して画面を録った（codex 5 画面、opencode 3 画面。opencode は手元のモデルが応答を返さず応答後の画面が録れなかった）

## 3. 完了条件

- 録りは cli の `tests/fixtures/orchestrator-attach/codex-0.177.4/` と `opencode-1.19.6/`（各 `README.txt` に画面と見分けるべき状態）にある。claude の型（PJR-481X の 2 回目、`claude-2.1.341/`）と同じ形で、`src/orchestrator/attach-idle.ts` の表に codex と opencode の型を足している。
- codex: 処理中は `esc to interrupt`（処理中でも下の行に `? for shortcuts` が残るため、処理中を先に見る）、待ち受けは罫線に挟まれた `›` の入力欄と `? for shortcuts`。承認の確認の型は録りが無いため、Codex CLI の公開の表示から仮に置き、`_ASSUMPTION_` と実機で確かめる段（4 段目）を対応結果に書く。`verifiedVersion` を `0.177.4` にする。
- opencode: 処理中は `esc interrupt`（`to` が無い）、待ち受けは `┃` の枠の入力欄と `tab agents` の行があり `esc interrupt` が無いとき。権限の確認の型は録りが無いため仮に置き、`_ASSUMPTION_` を書く。`verifiedVersion` を `1.19.6` にする。
- opencode は変わった升だけを書き直す描き方のため、処理中の表示が消えたことを出力の末尾だけで見分けられるかを確かめていない（応答が終わった後の画面は録れていない）。今の画面の模型で処理中から待ち受けへ戻れるかを、録りの `busy.txt` の後に表示を消す出力を足した作りの列で単体テストし、戻れないなら注入しない側に倒す（誤って注入しない）ことを確かめる。端末の画面を組み立て直す部品（`@xterm/headless` など）が要ると分かったら、依存の追加の案として対応結果に書く（`package.json` は変えない）。
- 単体テスト: 録りのファイルで、codex の `idle.txt`・`done.txt` は待ち受け、`busy.txt`・`busy-streaming.txt` は処理中、opencode の `idle.txt` は待ち受け、`busy.txt`・`busy-streaming.txt` は処理中。`typed.txt` は入力の追跡で注入しない。型の無いプロバイダーでは注入しないことを崩さない。
- `orchestrator attach` の起動のときの「通知はこのプロバイダーに未対応」の知らせが、codex・opencode では出なくなる。コマンドリファレンスとガイドの「待ち受けの見分け方」の表を合わせている。
- 親の検証（`npm run lint:ts`・`npm run typecheck`・`npm test` を含む）が通る。親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。

## 4. 作業内容

| No  | 作業                                                 | 担当 | 状態 | メモ                                   |
| --- | ---------------------------------------------------- | ---- | ---- | -------------------------------------- |
| 1   | 録りから codex・opencode の型を決め、表に足す        | DEV  | done | 承認の確認は仮の型                     |
| 2   | 録りのファイルと作りの列の単体テストを足す           | DEV  | done | テストの実行は executor の後の親の検証 |
| 3   | ガイドの待ち受けの表とコマンドリファレンスを合わせる | DEV  | done | `package.json` は変えていない          |

## 5. 対応結果

実施内容と成果物（いずれも `cli` リポジトリ）:

- `src/orchestrator/attach-idle.ts`: codex（`verifiedVersion` `0.177.4`）と opencode（`1.19.6`）の型を足した。型ができたため、「通知はこのプロバイダーに未対応」の知らせは両者で出なくなる。
- `tests/src/orchestrator/attach.test.ts`: 録りの画面の判定、`typed.txt` を入力の追跡で止めること、busy の間は注入せず待ち受けで注入すること、opencode の処理中の表示を上書きすると待ち受けへ戻り、一部が残れば `busy` のままになること、仮の承認の確認の判定を足した。
- `docs/ja/specdojo/guides/coordinator-orchestrator-guide.md`・`docs/ja/specdojo/references/command-reference.md`: 待ち受けの見分け方を実装に合わせた。

画面の模型について: 録りの列を読む限り、両者は位置を指定して升を書き直し、消すときは空白か行末の消去を使う。今の `ScreenTail` で追えるため、`@xterm/headless` などの依存の追加は提案しない。executor はスクリプトを実行できず、録りの生の出力を読んで確かめた。判定の確認は親の検証の単体テストによる。

残課題（実地で確かめる 4 段目）:

- `_ASSUMPTION_`: codex の承認の確認の型は録りが無い。公開のソース `approval_overlay.rs`（main。0.177.4 のタグではない）の見出し・選択肢と、claude と同じ形の確定・中止の案内から置いた。実機で確かめる。
- `_ASSUMPTION_`: opencode の権限の確認の型は録りが無い。公開のソース `permission.tsx`（dev ブランチ）の見出しと案内、公式の文書の once・always・reject から置いた。選択肢の表示名は確かめていない。実機で確かめる。
- `_ASSUMPTION_`: opencode の応答後の画面は録れていない。処理中の表示が空白で上書きされ、`tab agents` の行が残る前提である。違う場合は注入されないか、処理中の表示が別の形なら誤って注入しうるため、実機で確かめる。
- opencode のコマンドの一覧（Ctrl+P）などの重ね表示は、下の入力欄が見えたままなら待ち受けと判定する可能性がある（録りが無く未確認）。実機で開いた状態のまま通知が入らないかを確かめる。

## 6. 関連ドキュメント

- [[prj-0001:pjr-9scm-register-change-notify-design]]: 実装の分け方の案の 3 段目。
- [[prj-0001:pjr-481x-orchestrator-attach]]: claude の型と PTY のラッパー。
- [[specdojo:coordinator-orchestrator-guide]]: 待ち受けの見分け方。
