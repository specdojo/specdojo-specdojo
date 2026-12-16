---
specdojo:
  id: prj-0001:pjr-d639-attach-idle-agent-label
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-15T23:20:39Z"
  completed_at: "2026-12-16T12:04:12Z"
  conclusion: attach が --agent つきの claude の待ち受けを見分け、端末の自動応答を打った文字に数えないように直し、cli の develop へ取り込んだ。0.18.0 より後のリリースで届く
  derived_from:
    - PJR-DAD0
  commit_type: fix
  commit_scope: orchestrator
---

# PJR-D639 orchestrator attach が --agent つきの claude で待ち受けを見分けられず、通知が入らない不具合を直す

## 1. 概要

claude を --agent つきで起動すると入力欄の上の罫線に名前が付き、attach が待ち受けと見分けられない。端末の自動応答も打った文字に数えるため、通知が入らない。0.18.0 の orch:opus:attach で再現した

## 2. 入力

- 2026-12-16 に prj-0002 で orch:opus:attach（claude 2.1.348、tmux の中、156 桁 48 行）を起動し、別の project から PJR-QHCK を起票して試した。変化は数えられたが、画面の判定が unknown で通知が入らなかった
- 上の罫線の右端に名前を許す型にすると、2.1.341 の録り 7 つの判定は変わらず、2.1.348 の画面は待ち受けになることを、オーケストレーターが確かめた
- 入力の追跡（InputTracker）に OSC 11 の応答を渡すと 21 文字、XTVERSION の応答を渡すと 11 文字と数えた。claude 2.1.348 は起動時に両方の問い合わせを送る

## 3. 完了条件

- `orchestrator attach` が、入力欄の上の罫線の右端に名前（agent の名前や会話の名前。日本語や空白を含む場合がある）が付いた claude の画面を、待ち受けと見分ける。録り `tests/fixtures/orchestrator-attach/claude-2.1.348/idle-agent.txt`（integration branch に commit 済み）を読むテストがある。
- claude 2.1.341 の 7 つの録り（待ち受け・入力中・処理中・承認の確認・tmux の中）の見分けは変わらない。名前の付いた罫線があっても、処理中と承認の確認を待ち受けと見分けない。codex・opencode の型は変えない。
- 端末が自動で返す応答を、打った文字に数えない。OSC（`ESC ] … BEL` または `ESC ] … ESC \`）・DCS（`ESC P … ESC \`）・APC などの文字列の列と、CSI の応答（DA1・kitty のキーの報告・フォーカス・SGR のマウス）を対象にする。応答が複数の塊に分かれて届いた場合も数えない。
- kitty のキーの報告で届く Enter（`ESC [ 13 u`、修飾なし）は送信として数を 0 に戻す。Shift+Enter など修飾つきは 0 に戻さない。人が打った文字・貼り付け・Backspace・Ctrl+C・Ctrl+U の数え方は今までと変わらない。Esc キーだけを押した後に打った文字も数える。
- 上の 2 点を合わせたテストがある: 起動の直後に tmux の応答（XTVERSION・OSC 11・DA1）が入力として届き、人は何も打っていない状態で、2.1.348 の録りの画面のとき `IdleDetector` の判定が待ち受けになる。
- 通知を入れる条件をほかに緩めない（入力中・処理中・承認の確認には入れない）。`specdojo:coordinator-orchestrator-guide` の「待ち受けの見分け方」の表と、型の表の確かめた版を、直した内容に合わせている。
- `CHANGELOG.md` の Unreleased に、不具合修正として利用者に分かる文を足している。
- 直すのは cli の `src/orchestrator/attach-idle.ts` と、その単体テスト・上の guide・`CHANGELOG.md` だけとする。ほかを直す必要が出たら、対応結果に書いて止める。試行のファイルを作らない。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。`--agent` つき・tmux の中での実地の確かめは、run の後にオーケストレーターが行う。

## 4. 作業内容

| No  | 作業                                                      | 担当               | 状態 | メモ                                                                                                   |
| --- | --------------------------------------------------------- | ------------------ | ---- | ------------------------------------------------------------------------------------------------------ |
| 1   | 名前の付いた罫線の入力欄を待ち受けと見分ける              | DEV                | done | `cli:src/orchestrator/attach-idle.ts` の claude の入力欄の型を直し、2.1.348 の録りを読むテストを足した |
| 2   | 端末の自動応答を打った文字に数えない                      | DEV                | done | 同じファイルの `InputTracker` を直し、応答・分割・kitty の Enter・Esc の後の入力のテストを足した       |
| 3   | `--agent` つき・tmux の中で通知が入ることを実地で確かめる | オーケストレーター | done | 使い捨てのリポジトリと専用の tmux で確かめた                                                           |

## 5. 対応結果

- 待ち受けの型: claude の入力欄の上の罫線に限り、右端の名前（日本語・空白を含む）を許した。下の罫線、処理中・承認の確認の型、codex・opencode の型は変えていない。
- 入力の数え方: OSC・DCS・SOS・PM・APC の列と CSI の応答を、塊に分かれて届いた場合も数えない。kitty の修飾なしの Enter は数を 0 に戻す。
- Esc・Alt のキーの後の入力: `]`・`P`・`[` などは応答の始まりと同じ並びになる。列の途中の文字は仮に数え、列として終わったときだけ捨てる。列の途中で 50 ミリ秒を超えて間があいたときは、応答の形をしているものだけを捨てる。
- 文書: `cli:docs/ja/specdojo/guides/coordinator-orchestrator-guide.md` の 2 つの表と、`cli:CHANGELOG.md` の Unreleased を合わせた。
- 検証: 単体テスト・型検査・lint は親の検証に任せ、executor では流していない。
- 申し送り: 応答が届いた時刻は今までどおり最後の入力の時刻に含めるため、応答・フォーカス・マウスの報告の後も 5 秒は注入しない。
- 申し送り: kitty のキーの報告で届く Ctrl+C（`ESC [ 99;5 u`）・Ctrl+U（`ESC [ 117;5 u`）は、今までと同じく数を 0 に戻さない。報告で送る端末では、下書きを Ctrl+U で消しても次の Enter まで通知が入らない。直すかは実地の確かめの後に決める。
- 申し送り: 2.1.348 の録りは待ち受けだけで、処理中と承認の確認は 2.1.341 の録りで確かめた型のまま。

オーケストレーターの実地の確かめ（2026-12-16、`feature/attach-idle-agent-label` をビルドした版、使い捨てのリポジトリ、専用の tmux 3.5a、156 桁 48 行、claude 2.1.348 を `--agent specdojo-orchestrator` つきで起動、`--interval 5s --coalesce 10s`）:

- 信頼の確認の画面の間に起票し、30 秒待っても通知は入らなかった。信頼を選んで待ち受けになった後に、1 行の通知が入り、claude が読み取りだけを行った。
- 入力欄に文字を打ったまま起票し、35 秒待っても入らなかった。Ctrl+U で消した後に入った。
- cli の develop へ取り込み（`a2c720a`）、型検査と関係するテスト 156 件が通った。

確かめていないこと: codex・opencode と、Mac・Windows の端末（PJR-DAD0 で行う）。kitty のキーの報告を使う端末では、下書きを Ctrl+U・Ctrl+C で消しても次の Enter まで通知が入らない。

## 6. 関連ドキュメント

- [[specdojo:coordinator-orchestrator-guide]]
