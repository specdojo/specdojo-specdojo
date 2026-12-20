---
specdojo:
  id: prj-0001:pjr-13wn-onboarding-stage0-wording
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  owner: DEV
  registered_at: "2026-12-20T02:28:46Z"
  due_on: "2026-12-24"
  block_reason: "executor reported incomplete: 対話例と個票を更新したが、保護された skill 正本の変更と project 名の変更手順の確定が必要。"
---

# PJR-13WN onboarding の段階 0 の返しを、初めての利用者に分かる言い方にする

## 1. 概要

quick-start-guide の対話例と onboarding の skill で、導入直後の返しが「orchestrator brief は段階 0（未設定）です。project の ID と名前を教えてください。」となっていて、初めての利用者に伝わらない。何が済んでいないか、ID の形とお勧め、名前の付け方、変えられるかを伝えて聞く形にする。

## 2. 入力

- indie の指摘（2026-12-20）と文案: このプロジェクトはプロジェクト初期設定が完了していません。先ずはプロジェクト ID とその名前を教えてください。プロジェクト ID は `prj-<4 桁の数字>` の形式で、お勧めは prj-0001 ですが如何ですか？また、プロジェクト名は日本語でわかりやすい名称で設定下さい。プロジェクト ID は今後変更不可ですが、プロジェクト名はいつでも変更できます。
- 確かめた事実: init は project の ID に ^prj-[0-9]{4,}$ だけを受け付ける。ID を変えるコマンドは無い（project move も ID を保つ）。名前を変えるコマンドは無く、設定の name を書き換える。brief の出力は英語の機械向け（stage: 0 unconfigured）。段階 0 の言い方は skill（段階 0: project を作る）とガイドの対話例から来ている。

## 3. 完了条件

- specdojo-cli の onboarding の skill の正本（`templates/agent-skills/specdojo-onboarding/SKILL.md` と、同じ内容の `templates/claude/skills/specdojo-onboarding/SKILL.md`）の「段階 0」の手順に、初めての利用者への聞き方を書く。段階の番号や「未設定」などの内部の言い方を利用者に向けて使わず、次の 4 点を 1 つの返しで伝えて ID の案を聞く。
  - このリポジトリには、まだ project の初期設定が無いこと。
  - project の ID は `prj-` と 4 桁以上の数字の形で、お勧めは `prj-0001` であること（`init` が `prj-[0-9]{4,}` だけを受け付ける事実に合わせる）。
  - project の名前は、日本語の分かりやすい名前でよいこと。
  - ID は記録の中に入るため後から変えないこと、名前は後から設定で変えられること。
- quick-start-guide の対話の例（`orchestrator brief` の段階 0 の返し）を、上の聞き方に合わせて直す。ガイドの本文の「段階 0」の説明は、利用者向けの言い方に直す必要があれば直す。
- 名前を後から変える手順（今は設定の `name` を書き換える）を、事実を確かめて skill かガイドに 1 行で書く。変えるコマンドが無いことも確かめ、結果を個票の対応結果に書く。
- 配る写し（cli の `.agents/skills`・`.claude/skills` など、protected のもの）は直さない。正本を直した後の写しの更新の要否と手順を対応結果に書き、オーケストレーターが利用者の承認のもとで反映する。`npm run lint:orchestrator-sync` が写しとの差で落ちる場合は、その旨を対応結果と報告の handoff に書く。
- `orchestrator brief` の英語の出力（`stage: 0 unconfigured`）は agent が読む機械向けの出力なので変えない。
- 検査: cli で `npm run lint:md`、`npm run lint:fm` を通す。`npm test` は親の検証で通す。
- CHANGELOG は変えない。個票の対応結果の「CHANGELOG に書く事項」の小節に、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
