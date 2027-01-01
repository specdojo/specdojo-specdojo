---
specdojo:
  id: prj-0001:pjr-nm7a-limit-detection-by-quoted-text
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: medium
  owner: PM
  registered_at: "2027-01-01T10:26:21Z"
  completed_at: "2027-01-01T13:34:37Z"
  conclusion: 引用した文言を利用制限や接続の失敗に数えないようにした
  derived_from:
    - PJR-1HKX
---

# PJR-NM7A 失敗した agent の出力に引用された文言だけで、利用制限と判定する

## 1. 課題内容

終了コードが 0 以外のとき、出力の全体に設定の文言が含まれるだけで利用制限や接続の失敗とみなす。作業の対象の文章を引用しただけでも当たり、待つか別の agent へ切り替わる

## 2. 入力

- 場所は `cli:src/exec/run/shared.ts` の `isConfiguredAgentError`（2027-01-01 に確認）。PJR-B9FC の対応結果にある別項目の案は、起票されていなかった
- 要件は `nfr-rel-003`（誤った判定 0 件）

## 3. 影響範囲

| 観点         | 影響                                                          |
| ------------ | ------------------------------------------------------------- |
| スコープ     | -                                                             |
| スケジュール | 制限が解けるまで待つ分、作業が遅れる                          |
| コスト       | -                                                             |
| 品質         | 失敗の理由を取り違え、要らない待ちや agent の切り替えが起きる |
| 関係者       | -                                                             |

## 4. 対応方針

| 項目     | 内容                                                                                                       |
| -------- | ---------------------------------------------------------------------------------------------------------- |
| 原因     | 出力の全体に文言が含まれるかだけで判定している                                                             |
| 対応策   | CLI 自身が出した知らせの形と場所に絞って判定する案を、記録にある実物の文言で比べて決める                   |
| 依存事項 | なし                                                                                                       |
| 完了条件 | 引用だけの失敗が利用制限・接続の失敗に数えられないテストがある。記録にある実物の文言は今までどおり検出する |

## 5. 対応結果

### 5.1. 記録にある実物の通知

実行の記録（evidence と実行イベント）から集めた。どれも 1 行で、行の先頭に CLI 固有の書き出しがある。

| provider    | 通知の書き出し                                                                   | 検出の種類 |
| ----------- | -------------------------------------------------------------------------------- | ---------- |
| claude      | `You've hit your 5-hour limit · resets …`、`You've hit your session limit · …`   | 利用制限   |
| claude      | `API Error: 529 Overloaded. …`                                                   | 利用制限   |
| codex       | `ERROR: You’ve hit your usage limit. …`（2 回続き、後ろに `tokens used` と数字） | 利用制限   |
| antigravity | `AGY_ERROR: {"short_error":"RESOURCE_EXHAUSTED (code 429): …"}`                  | 利用制限   |
| opencode    | `Error: Cannot connect to API: …`                                                | 接続の失敗 |

copilot の実物は記録に無い。

### 5.2. 判定の案の比較

| 案                       | 引用だけの失敗                                                       | 実物の通知                         | 採否 |
| ------------------------ | -------------------------------------------------------------------- | ---------------------------------- | ---- |
| 場所だけ（末尾の行）     | 末尾の説明文や引用に当たる                                           | 検出する                           | 否   |
| 形だけ（通知の書き出し） | テストの出力に出た生の通知に当たる                                   | 検出する                           | 否   |
| 文言を実物の全文へ絞る   | テストの出力に当たる。利用者の設定の書き直しも要る                   | 文言が変わると検出できない         | 否   |
| 場所と形の両方           | 当たらない（末尾の 10 行に通知と同じ形の行を生で貼ったときだけ残る） | 検出する。設定の文言はそのまま使う | 採用 |

### 5.3. 解決内容

- `cli:src/exec/agent-error-notice.ts` を足し、`isRateLimitError` と `isConnectionError` がこれを使うようにした。stdout と stderr それぞれの末尾の 10 行（空行を除く）のうち、CLI の通知の形をした行だけで文言を探す。
- コードの囲み・差分・検索結果・行番号付きの中身・引用の行は除く。権限の拒否の検出（PJR-B9FC）と同じ規則を `quotedLineIndices` として共用した。executor の報告の封筒も除く。
- 終了コードによる判定、`stderr_requires_nonzero_exit`、設定の書き方は変えていない。
- 設定のガイド（日本語・英語）、schema の説明、`ifx-cmd-ai-provider-cli`、`CHANGELOG.md` を合わせた。`sac-reliability` の、この問題を示す _TODO_ の行を外した。

### 5.4. 確認結果

- `cli:tests/src/exec/agent-error-notice.test.ts` を足した。配布する設定の文言を使い、上の表の通知が今までと同じ種類で検出されることと、引用だけの失敗がどちらにも数えられないことを provider ごとに確かめる。
- テスト・型・lint は親の検証で確かめる。executor は実行していない。

### 5.5. 残る点

- 実行の生ログは worktree に無く、antigravity と opencode の通知の後ろに続く行数は確かめていない。10 行を超えて続く CLI があれば、ふつうの失敗になる。その場合は生ログを見て `NOTICE_TAIL_LINES` を見直す。
- 検出した後の種類と再開の時刻の読み取り（`cli:src/exec/limit.ts` の `limitKind`）は、今も出力の全体を見る。本物の制限で止まったとき、引用された別の種類の文言で種類を取り違えうる。別の項目にする案とする。

### 5.6. 再発防止策

通知と引用の両方を上のテストで固定した。新しい通知の文言を観測したら、設定の文言と合わせてこのテストへ足す。

オーケストレーターの確かめと取り込み（2027-01-01）:

- 手元の生ログ 1,086 件に当てた。本物の利用制限・接続の失敗 85 件（claude・codex・antigravity・opencode）をすべて検出し、末尾に引用があるだけの 45 件は数えなかった。「残る点」の、通知の後ろに続く行数の心配は、この範囲では起きていない。
- 全テスト 12,529 件・型・lint の合格を確かめ、`f4b1dabe` で specdojo-cli の `develop` へ取り込んだ。0.24.0 に入る。

## 6. 関連ドキュメント

- [[nfr-reliability]]
- [[sac-reliability]]
- [[ifx-cmd-ai-provider-cli]]
- [[specdojo:exec-config-guide]]
- [[prj-0001:pjr-b9fc-denial-detection-false-positive]]
