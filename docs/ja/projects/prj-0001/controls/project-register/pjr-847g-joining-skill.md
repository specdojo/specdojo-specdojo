---
specdojo:
  id: prj-0001:pjr-847g-joining-skill
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  owner: DEV
  registered_at: "2026-12-18T14:04:03Z"
  due_on: "2026-12-24"
  derived_from:
    - PJR-5XXE
  depends_on:
    - PJR-EW25
---

# PJR-847G 後から参加した人に、プロジェクトの概要・読む文書・Contribute の候補を案内する skill を作る

## 1. 概要

すでに動いているプロジェクトに後から入った人へ、オーケストレーターが概要（epic と最近の decision）・最初に読む文書・Contribute の候補（担当未定の easy/medium の todo、答え待ちの question、review 待ち）・名簿への登録と最初の1件までを案内する配布の skill（仮称 specdojo-joining）。0.19.0 に含める。

## 2. 入力

- 2026-12-18 indie の提案: 後から入った人向けに、プロジェクト概要・どこから始めるか・何を Contribute するかを勧める skill があったほうがよい。
- 名簿の email は公開文書では null を推奨しており prj-0001 も null のため、初めて来た人の見分けに Git の user.email は使えない。見分け方は PJR-EVNR で決める（推奨: 起動時に名簿の誰かを聞き、手元の設定に覚える）。

## 3. 完了条件

- 配布の skill `specdojo-joining` を cli の正本（`.agents/skills/specdojo-joining/SKILL.md`）に作り、`npm run orchestrator:sync` で配布の写し（`templates/agent-skills/`）と Claude Code の入口（`.claude/skills/`・`templates/claude/skills/`）を作る。正本は保護された設定のため、executor は案を個票の対応結果と報告の `handoff` に書き、オーケストレーターが indie の承認のもとで反映する。
- skill の入口の条件: `orchestrator brief` が段階 3（運用中）で、手元の設定に `user.nickname` が無い、またはオーケストレーターが聞いた答えが名簿に無いとき（PJR-EVNR の 4-A）。名簿にある人が案内を求めたときも使える。
- skill の手順は次の 4 つ。各段で事実は登録簿・文書・`brief` の出力からだけ取り、推測で埋めない。
  - 概要: プロジェクトの概要の文書（設定の `project_context`）、開いている epic と子の進み具合、最近 2 週間の decision を、10 行ほどにまとめる。
  - 読む文書: 目的別に 3 つまで（全体を知る・登録簿の使い方・そのプロジェクトの運用メモ）。在る文書だけを挙げる。
  - Contribute の候補: 担当が未定で難しさが `easy`・`medium` の `todo`、答えを待つ `question`、人の確かめを待つ `review` の項目から、5 件までを理由つきで勧める。
  - 最初の一歩: 名簿への登録（ニックネームを決め、`pm-members.yaml` への追加を承認を得て起票または記帳する）、`config set-user` で手元の設定に覚える、勧めた中から 1 件を選んで着手するまで。状態を変える操作は、オーケストレーターの承認の聞き方に従う。
- 名簿の `email` は使わない（公開文書では `null` を推奨）。手元の設定のほかに個人の情報を書かない。
- オーケストレーターの本文には、この skill を呼ぶ 1 行を足す案を対応結果に書く（本文は PJR-2QDY で直すため、ここでは変えない）。
- 空のリポジトリに `init` してから試しの登録簿を置き、名簿に無いニックネームで skill の流れを 1 回たどった結果（示した概要・文書・候補）を対応結果に書く。
- skill の写しがバイト一致すること（既存の検査 `validate-orchestrator-sync`）と、`npm run -s lint:md` を通す。`CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」に文案を書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
