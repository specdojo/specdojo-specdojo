---
specdojo:
  id: prj-0001:pjr-13wn-onboarding-stage0-wording
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: DEV
  registered_at: "2026-12-20T02:28:46Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-20T06:05:41Z"
  conclusion: 段階 0 の返しを、初めての利用者に ID の形・お勧め・名前の付け方・変えられるかを伝える形に直した（ガイドと skill）。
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

| No  | 作業                     | 担当 | 状態 | メモ                                             |
| --- | ------------------------ | ---- | ---- | ------------------------------------------------ |
| 1   | 対話例を分かりやすくする | DEV  | done | quick-start-guide の対話例を更新。               |
| 2   | skill の変更案を申し送る | DEV  | done | 保護された正本への文案と配布物の更新手順を記録。 |
| 3   | 名前変更手順の確認       | DEV  | done | 再開指示の確認済みの事実をガイドに反映。         |

## 5. 対応結果

- 対話例に初期設定、ID の形式と推奨、名前の付け方を追記した。内部の段階番号は利用者への返しから除いた。
- `cli:tools/validate-orchestrator-sync.mjs` によると `.agents/skills` と `.claude/skills` が保護された正本で、指定された `templates` は生成された写しである。正本の段階 0 に対話例と同じ説明を加え、ID の後に名前を聞く変更を提案する。承認後にオーケストレーターが正本を変更し、`npm run orchestrator:sync` で写しを再生成して検査する。
- 名前は `.specdojo/specdojo.config.json` の project の `name` を書き換えて変更する。名前変更のコマンドと ID を変更する手段はない（再開指示の確認済みの事実）。
- skill の段階 0 の文案: 「このリポジトリには、まだプロジェクトの初期設定がありません。プロジェクト ID は `prj-` に 4 桁以上の数字を続けた形で、お勧めは `prj-0001` です。名前は日本語の分かりやすい名前で大丈夫です。ID は記録に入るため後から変えられませんが、名前は設定で変更できます。ID は `prj-0001` でよいですか？」ID を確認した後に名前を聞く。
- 以前の `npm run lint:orchestrator-sync` は試行した写しとの差を検出したため、写しを元に戻した。

### CHANGELOG に書く事項

- Changed: 初期設定時にプロジェクト ID の形式と名前の付け方を分かりやすく案内する。

オーケストレーターの確かめと反映（2026-12-20）: quick-start-guide の直しを cli の develop に取り込んだ。skill の正本は保護された .agents/skills/specdojo-onboarding/SKILL.md で（.claude 側は入口だけ、templates 側は写し）、indie の承認を得て、段階 0 の手順 1 を上の文案の趣旨で直し、orchestrator:sync で写しを作り直した。lint:orchestrator-sync（22 targets OK）と markdownlint を通し、feature/prj-0001/onboarding-skill-stage0 で commit して cli の develop へ --no-ff で取り込んだ。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
