---
specdojo:
  id: prj-0001:pjr-a5ap-inbox-triage-live-check
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: medium
  owner: specdojo-orchestrator
  registered_at: "2026-12-13T00:16:32Z"
  derived_from:
    - PJR-H9JD
---

# PJR-A5AP 受信箱の仕分けを実際の agent で確かめ、prj-0001 で使うかを決める

## 1. 概要

0.17.0 の公開後、仕分けに使う読み取り専用の agent を名簿で決め、受信箱に項目がある状態で orchestrator inbox-triage の dry-run と 1 件の実行を行い、question・handoff の起票と仕分けの記録、受信箱から外れることを確かめる。prj-0001 で routine を有効にするかを決める

## 2. 入力

- PJR-H9JD は 0.17.0 に含める（indie の判断、2026-12-13）。H9JD の close の時点では実際の agent を起こしての確かめをしていない（名簿の agent が未定のため）
- H9JD の残課題: 英語の文書（pjr-rulebook・pjr-index-template・登録簿運用ガイド・コマンドリファレンス）は未翻訳。古い CLI は event の action triage と `origin_project` を読めないため、全台の版をそろえてから使う

- 版の計画（indie、2026-12-17）: 0.19.0 に含める

## 3. 完了条件

- 仕分けの agent は、名簿の読み取り専用（`mode: review`）の `sonnet-review-executor` とする。別の agent にした場合は、その理由を対応結果に書く。
- 受信箱に別の project から届いた open の項目が 1 件以上ある状態で、`orchestrator inbox-triage --project prj-0001 --dry-run` が、その項目を仕分けの対象として示す。材料には、attach の通知の確認（PJR-B9YG・PJR-DAD0）で prj-0002 から起票する項目を使ってよい。
- `--max-items 1` で 1 件を実行し、書かれたのが許された記録（question・handoff の起票、優先度の提案、仕分けの記録）だけで、登録簿以外のファイルが変わっていないこと、仕分けた項目が `generated/pjr-inbox.md` から外れることを確かめる。
- 確かめたことを、agent・CLI の版・かかった時間とともに個票の対応結果に書く。
- 相手側の prj-0002 の CLI が仕分けの記録（triage の event と `origin_project`）を読めるかを確かめる。読めない版なら、版をそろえる必要があることを書く。
- prj-0001 で受信箱の仕分けを使うか（使う場合はいつ流すか: セッションの始め、または routine）を indie が決め、決定を対応結果に書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
