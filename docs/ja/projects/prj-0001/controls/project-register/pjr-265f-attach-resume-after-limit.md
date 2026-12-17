---
specdojo:
  id: prj-0001:pjr-265f-attach-resume-after-limit
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-17T14:51:58Z"
  due_on: "2026-12-24"
  commit_type: feat
  commit_scope: orchestrator
---

# PJR-265F orchestrator attach が、利用上限のリセット後に止まったセッションへ再開の合図を入れる

## 1. 概要

利用上限の表示からリセットの時刻を読み、標準の自動継続が働かず止まったままのときだけ、承認済みの作業を続ける合図を 1 行入れる

## 2. 入力

- 利用者の承認（indie、2026-12-17）: 起票する。0.19.0 に含める。期限は 12/24
- きっかけ（2026-12-17）: 14:12 に 5 時間の上限に達し、15:40 にリセットされたが、18:53 に利用者が送るまで再開しなかった。Claude Code 2.1.348 の標準の自動継続が働かなかった理由は不明
- 標準の自動継続の条件は <https://code.claude.com/docs/en/interactive-mode.md#wait-for-a-usage-limit-to-reset> にある。24 時間より先のリセット、Remote Control、約 30 分を超えるスリープの間のリセットでは自動で続かない
- 今の実装は src/orchestrator/attach.ts・attach-idle.ts・attach-notify.ts

## 3. 完了条件

- `orchestrator attach` が、画面に出た利用上限の表示とリセットの時刻を読み取る。claude の実際の文言（`You've hit your 5-hour limit · resets 3:40pm (Asia/Tokyo)` など）を扱い、時刻の読み取りは既存の `src/exec/limit.ts` の処理を使う。同じ処理を 2 つ持たない。
- 会話の本文や引用に同じ文言が出ただけでは、上限と判定しない。見分け方と、その限界を対応結果に書く。
- 上限の間は、登録簿の変化の通知を入れない。リセットの後に、まとめて通常の通知に戻る。
- リセットの時刻に余裕の時間を足した後、待ち受けの画面のまま何も動いていないときだけ、決まった 1 行の再開の合図を 1 回入れる。Claude Code の標準の自動継続などですでに再開しているとき、入力中、書きかけの入力があるとき、承認の確認や選択の画面が出ているときは入れない。
- 合図は `[specdojo]` で始まり、上限がリセットされたことと、承認済みの範囲の作業を続けることだけを書く。新しい承認を与える文言を含めない。
- 続けて上限に達したときの合図の回数に限度がある。利用者が入力したら数え直す。リセットが 24 時間より先の上限も扱う。時刻が読み取れない上限では、合図を入れない。
- 合図を入れない設定（オプション）があり、既定の有無と理由を対応結果に書く。claude 以外の provider は、実際の文言が分かるものだけを対象とし、推測で足さない。
- オーケストレーターの本文に足す文案（再開の合図は承認ではなく、承認済みの作業だけを続け、push・リリースなどは承認を待つこと）を対応結果に書く。本文と保護された設定は executor が変えない。
- 上限の検出、リセット前・後、すでに再開した場合、入力中、承認の確認の画面、回数の限度、本文中の引用のテストがある。時刻は差し替えて確かめ、実際に待たない。
- `docs/ja/specdojo/references/command-reference.md` と `docs/ja/specdojo/guides/orchestrator-operation-guide.md` の `attach` の説明を合わせ、Claude Code の標準の自動継続との関係を書く。`CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」に文案を書く。依存と `package.json` は変えない。
- 実際の端末での確かめは、オーケストレーターと利用者が行う。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
