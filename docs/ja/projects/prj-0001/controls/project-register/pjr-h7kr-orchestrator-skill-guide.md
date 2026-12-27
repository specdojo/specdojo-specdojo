---
specdojo:
  id: prj-0001:pjr-h7kr-orchestrator-skill-guide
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
  registered_at: "2026-12-20T12:16:00Z"
  due_on: "2026-12-26"
  completed_at: "2026-12-27T11:33:01Z"
  conclusion: オーケストレーターの skill の活用ガイドを作り、場面ごとの使い方と直し方を書いた
  depends_on:
    - PJR-2WZ9
---

# PJR-H7KR オーケストレーターの skill の活用ガイドを技に作る

## 1. 概要

オーケストレーターがどの場面でどの skill を使うかと、運用に合わせて skill を直す手順を、技で回すのガイドとして書く。

## 2. 入力

- indie の判断（2026-12-20）: skill も技の中に guide を作る。guide は使い方、事実の表は skill のリファレンス（PJR-2WZ9）を引く。

## 3. 完了条件

- cli の `docs/ja/specdojo/guides/` に skill の活用ガイド（例: `orchestrator-skill-guide.md`）がある。frontmatter・見出しはガイドの書き方の標準に従う。
- 利用者の目線で、オーケストレーターがどの場面でどの skill を使うかを、流れの順に書く（段階 0〜2 の onboarding、新しく加わる人の joining、完了条件を書く criteria-writing、close の前の close-check、止まったときの exec-recover、会話の中で実装する exec-in-session）。各場面に、利用者とオーケストレーターの短い会話の例を ```chat のコードブロックで 1 つ置く。
- 自分の運用に合わせて skill を直したいときの手順（直す場所、`update --files-only` の `k` で残すと記録する、版を上げたときの見直し方、オーケストレーターの本文との関係）を書く。
- 名前・置き場などの事実はリファレンス（先行の項目で作る skill のリファレンス）の表を引き、同じ表を重ねない。
- 文書サイトのメニューの「技で回す」の「オーケストレーター」の群に載せ、技の全体ガイドとオーケストレーター運用ガイドから参照する。
- 確かめは `npm run lint:md` とリンクの検査。`docs:build` は親の検証で通す。`.agents/skills`・`CHANGELOG.md`・`package.json` と保護された設定は変えない。対応結果の「CHANGELOG に書く事項」に区分と文案を書く。

- `docs:build` は親の runner が統合の前に流す。executor は流さなくてよく、流せないことを理由に incomplete にしない。`npm run lint:md` が通れば completed で終え、`docs:build` は親の検証に任せると申し送りに書く。

- ガイドの冒頭は、H1 の直後に英語名の 1 行（例: `Orchestrator Skill Guide`）と、導入ブロック（`**対象読者**`・`**この文書で分かること**` などの太字と箇条書き）を置く。形は同じフォルダの `exec-watch-guide.md` の冒頭に合わせ、cli で `npm run lint:fm:changed` を通す。

## 4. 作業内容

| No  | 作業                                                           | 担当 | 状態 | メモ                                                       |
| --- | -------------------------------------------------------------- | ---- | ---- | ---------------------------------------------------------- |
| 1   | skill の活用ガイドを書き、メニューと技の全体ガイドから参照する | DEV  | done | 会話例と変更手順を追加し、メニューと両ガイドから参照した。 |

## 5. 対応結果

skill の活用ガイドを追加し、利用場面の会話例と変更・更新の手順を記載した。リファレンスを参照し、サイトメニューと技の全体ガイド、オーケストレーター運用ガイドに導線を追加した。

CHANGELOG に書く事項: Added — オーケストレーターの skill の利用場面と運用に合わせた変更方法を案内するガイドを追加。

`docs:build` は親 runner の統合前検証に任せる。

オーケストレーターの確かめ（2026-12-20）: 1 回目で通った。orchestrator-skill-guide.md に、冒頭の英語名・対象読者・この文書で分かること・次に読む文書、「始める・参加する」「項目を進める」の場面ごとの 6 つの skill と chat の会話の例、「自分の運用に合わせる」の手順（SKILL.md の編集・update --files-only の k・版を上げた後の見直し・本文との関係）がある。事実の表は skill のリファレンスを引いている。メニューの技で回す > オーケストレーターの群、技の全体ガイド、運用ガイドから参照している。気になった点: 会話の例が「確認して案内します」程度で、skill を使うと何が起きるか（例: close-check が確かめられない条件を残して review に残す）が伝わりにくい。indie に見てもらい、厚くするなら次の項目で直す。cli の develop に --no-ff で取り込んだ。

## 6. 関連ドキュメント

- [[specdojo:skill-reference|オーケストレーターの skill リファレンス]]
- [[specdojo:orchestrator-skill-guide|オーケストレーターの skill 活用ガイド]]
