---
specdojo:
  id: prj-0001:pjr-xdgk-git-network-cross-platform-tests
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-26T07:10:42Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-27T01:41:04Z"
  conclusion: 同期の通信の監視のテストを、GitHub の Windows と macOS の検査で流すようにした
  derived_from:
    - PJR-N6Q2
  commit_type: test
  commit_scope: sync
---

# PJR-XDGK 同期の通信の監視を、Windows と macOS でも試せるようにする

## 1. 概要

時間の上限と子のプロセスの停止は、Windows と macOS で別の経路を通るが、CI のどこでも動いていない

## 2. 入力

- indie が 2026-12-26 の会話で起票を承認した
- 0.21.0 のレビュー（PJR-N6Q2）の起票の候補 No.6。Windows は taskkill、macOS は ps での代替の経路を使う
- GitHub の検査の設定は保護された設定のため、案だけを書き、反映は indie の承認の後に行う

## 3. 完了条件

- 同期の通信の監視（時間の上限、子のプロセスごとの停止、認証の入力を求めないこと）のうち、Windows と macOS で確かめられるものを、そこで動くテストにしてある。確かめられないものは理由を書いてある。
- Linux で今あるテストは減らさない。環境ごとに飛ばすテストは、飛ばす理由が書いてある。
- GitHub の Windows と macOS の検査でこのテストだけを流す案を、差分の形で対応結果に書く。増える時間の見込みも書く。macOS は利用時間を多く使うため、流す範囲を絞る。
- 実際の Windows と macOS での合否は、検査の設定を承認の後に取り込んでから、オーケストレーターが確かめる。executor はここを未確認と書けばよく、未完了にはしない。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 保護された設定の変更が要るときは、案を対応結果に書き、報告の `handoff` にも書く。
- 日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                                          |
| --- | -------------------------------------------- | ---- | ---- | ------------------------------------------------------------- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | Windows を外していた原因は、テストの偽の ssh と `ps` への依存 |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | done | テストだけを直した。動きは変えておらず、直す文書は無い        |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | Linux で確かめた。Windows と macOS は未確認                   |

## 5. 対応結果

### 5.1. 実施内容

`cli:tests/src/shared/git-network.integration.test.ts` だけを変えた。Linux で今あった 9 件は残し、5 件を足した。`src/` は変えていない。

| 確かめること                                                   | Linux | macOS | Windows |
| -------------------------------------------------------------- | ----- | ----- | ------- |
| 時間の上限で子と孫まで止める（端末あり・なしの 2 件、追加）    | 流す  | 流す  | 流す    |
| HTTP の 401 でパスワードを求めず、認証が必要と案内する（追加） | 流す  | 流す  | 流す    |
| `ssh.exe` のパスにも `BatchMode` を足す（追加）                | 流す  | 流す  | 流す    |
| 端末から切り離したプロセスを、端末なしと判断する（追加）       | 流す  | 流す  | 流す    |
| 疑似端末の前面・背面の判断（2 件）                             | 流す  | 流す  | 飛ばす  |
| 偽の ssh を使う既存のテスト（5 件）                            | 流す  | 流す  | 飛ばす  |

- 追加した停止のテストは、応答しないリモートを Git の `ext::` で直に起動した Node で作る。シェルを挟まないため、Windows でも同じ形で動く見込みである。
- 疑似端末のテストは macOS を飛ばしていたが、macOS の `script` の引数に合わせて流すようにした。`ps` で前面かどうかを決める経路は、ここだけが通る。

確かめられないものと理由:

- Windows の対話の端末での入力。CI に人が入力できるコンソールが無い。`#!/bin/sh` の偽の ssh、`ps` で見るプロセスのグループ、`/dev/tty` も無いため、該当の組は Windows で飛ばす。理由はテストのコメントにも書いた。
- Windows の Git Bash など（MSYS）のシェルを挟んだ子孫の停止。追加したテストはシェルを挟まない形だけを確かめる。
- Git Credential Manager が実際に画面を出さないこと。環境変数 `GCM_INTERACTIVE=never` が届くことまでを確かめる。

### 5.2. 検証

- Linux で対象のファイルを流し、14 件すべて通った（約 25 秒。直す前は 9 件で約 11 秒）。
- **Windows と macOS での合否は未確認**。下の案を承認の後に取り込んでから、オーケストレーターが確かめる。
- 初回の親の検証で、`spawnSync` の型に `detached` が無く型検査が落ちた（`TS2769`）。該当のテストを、`spawn` で切り離して起動し、出力と終了を待つ形に直した。確かめる内容は変えていない。
- 型検査・lint・全件のテストは親の検証で確かめる。

### 5.3. GitHub の検査の案

`cli:.github/workflows/onboarding.yml` は保護された設定のため、変えていない。既にある job に段を足し、新しい job は作らない。

```diff
--- a/.github/workflows/onboarding.yml
+++ b/.github/workflows/onboarding.yml
@@ -97,5 +97,10 @@
           devcontainer exec --workspace-folder "$project" bash -lc             'npx specdojo doctor --devcontainer && npx specdojo register add --project prj-0001 --type todo --title "CI onboarding" && find docs -name "pjr-*.md" -exec grep -l "CI onboarding" {} + | grep -q .'
           if [ "$TMUX" = true ]; then
             devcontainer exec --workspace-folder "$project" bash -lc               'npx specdojo doctor --devcontainer --tmux && tmux new-session -d -s onboarding && tmux has-session -t onboarding && tmux kill-session -t onboarding'
           fi
+      # 同期の通信の監視は macOS で別の経路（ps）を通る。利用時間を抑え、1 つの組でこのファイルだけを流す（PJR-XDGK）。
+      - name: Test the time limit of Git on macOS
+        if: ${{ !cancelled() && matrix.os == 'macos-latest' && !matrix.tmux }}
+        timeout-minutes: 5
+        run: npx vitest run --config vitest.integration.config.ts tests/src/shared/git-network.integration.test.ts
   # Windows では Git Bash（shell: bash）で導入と記帳を確かめる（PJR-4RG8）。
   # POSIX の挙動に頼る単体テストが落ちたら、外すか直す項目を起票する。
@@ -113,6 +118,10 @@
           node-version: "22"
       - run: npm ci
       - run: npm run test:unit
+      # 同期の通信の監視は Windows で別の経路（taskkill）を通る（PJR-XDGK）。
+      - name: Test the time limit of Git on Windows
+        timeout-minutes: 5
+        run: npx vitest run --config vitest.integration.config.ts tests/src/shared/git-network.integration.test.ts
       - name: Pack current source
         if: ${{ github.event_name != 'workflow_dispatch' || inputs.scope == 'all' }}
         run: npm pack --pack-destination "$RUNNER_TEMP"
```

- 増える時間の見込み（Linux での実測からの推定）: macOS は 1 回に約 30 秒〜1 分、Windows は約 20〜40 秒。`npm ci` は今の job のものを使う。固まっても 5 分で止まる。
- 今の `onboarding.yml` と同じく push と手動の起動だけで流れ、pull request では流れない。Windows の段は `scope: windows-unit` でも流れるため、develop へ載せる前に feature ブランチで試せる。macOS の段を手動で流すには `scope: all` が要る。

### 5.4. 判断

- `ci.yml` に OS の組を足す案は採らなかった。`npm ci` が増え、pull request のたびに macOS の時間を使うため。
- 結合テストの全件ではなく 1 ファイルに絞った。ほかの結合テストは OS で分かれる経路を直接見ておらず、時間が大きく増えるため。

### 5.5. 気づいた点（この項目では直していない）

どちらもコードを読んだ見立てで、動かして確かめていない。起票するかは PM の判断とする。

- Windows では、呼び出し元が先に終わっても監視役が気づかない見込み。`src/shared/git-network.ts` は `process.ppid` の変化で気づくが、Windows では親が終わっても値が変わらない。その場合、Git は時間の上限（既定 600 秒）まで残る。
- 端末の無い実行でも、`GIT_ASKPASS`・`core.askPass`・`SSH_ASKPASS` があると、Git が入力の画面を出しうる。`GIT_TERMINAL_PROMPT=0` は端末の入力だけを止める。追加した HTTP のテストは、これらを外した状態で確かめている。

### 5.6. CHANGELOG に書く事項

なし（テストだけの変更で、利用者から見える動きは変わらない）。

## 6. 関連ドキュメント

- [[prj-0001:pjr-n6q2-release-review-0210|PJR-N6Q2]]: 起票の元のレビュー
- [[prj-0001:pjr-aptb-sync-fetch-noninteractive-auth|PJR-APTB]]、[[prj-0001:pjr-9s0t-sync-write-noninteractive-auth|PJR-9S0T]]: 通信の監視を入れた項目
