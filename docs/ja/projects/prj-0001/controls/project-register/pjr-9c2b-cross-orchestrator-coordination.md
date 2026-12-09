---
specdojo:
  id: prj-0001:pjr-9c2b-cross-orchestrator-coordination
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: question
  item_status: open
  priority: medium
  owner: BA
  registered_at: "2026-12-09T22:11:29Z"
  due_on: "2026-12-24"
---

# PJR-9C2B project 間の起票で他の orchestrator に指示し、統括 orchestrator を置くか

## 1. 確認事項

登録簿の project 間の起票を使い、orchestrator 同士で指示を出し合う仕組みと、他の orchestrator を束ねる統括 orchestrator を置く仕組みを SpecDojo に入れるかを決める。受け手の起こし方・承認の線引き・指示の範囲・暴走の防止・名簿の名前を論点とし、Claude Code の agent teams や Gas City との違いと組み合わせ方も整理する

## 2. 入力

- 利用者の着想（2026-12-10）: project 間で todo などを投げ合えるようになったので、これを応用すれば他の orchestrator への指示や、統括 orchestrator による他の orchestrator の制御ができるのではないか
- Claude Code の標準: subagent（1 セッションの中で親が子を起動し結果を受け取る）と agent teams（実験的・既定は無効。リーダーと仲間のセッションが共有のタスクリストとメッセージで協調）。Codex にも subagent がある。いずれも 1 回のセッションの中の仕組みで、日をまたぐ・project や LLM を越える指揮系統は持たない
- Gas City（Steve Yegge、Gas Town の後継）: 長く動く AI の作業者のまわりに組織の階層を組む SDK。常駐する統括（mayor）が使い捨ての作業者に仕事を渡す形がある。状態は git に残す（Beads）。<https://github.com/gastownhall>
- 論点の候補: 受け手を起こす仕組み（routine・夜間の orchestrator）、状態変更の人の承認と統括の承認の関係、統括に許す操作（起票・優先度・催促・close）、往復と費用の上限、名簿に統括の名前を足すこと
- 現在の規則: prj-0001 の orchestrator は prj-0002 の作業を代わりにせず、外部への起票と引き継ぎで渡す（運用メモ）

## 3. 背景

_TODO_: この確認が必要になった背景、前提、制約を記載する。

## 4. 回答候補

| 候補 | 内容   | 利点   | 懸念   |
| ---- | ------ | ------ | ------ |
| A    | _TODO_ | _TODO_ | _TODO_ |

## 5. 回答・結論

_TODO_: 回答または採択した方針を記載する。未回答の場合は `-` とする。

## 6. 承認

| 項目     | 内容   |
| -------- | ------ |
| 回答者   | _TODO_ |
| 回答日   | _TODO_ |
| 承認方式 | _TODO_ |
| 証跡     | _TODO_ |

- 承認方式は既定で `commit`（`register close` により `decided` へ遷移）を用いる。
- 回答が不可逆・高リスク・framework schema 破壊的変更を伴う場合は `PR` 方式で承認し、証跡に PR URL と merge SHA を記載する。

## 7. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
