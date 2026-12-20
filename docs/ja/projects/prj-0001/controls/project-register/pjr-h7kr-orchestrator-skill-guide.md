---
specdojo:
  id: prj-0001:pjr-h7kr-orchestrator-skill-guide
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-20T12:16:00Z"
  due_on: "2026-12-26"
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

| No  | 作業                                                           | 担当 | 状態 | メモ |
| --- | -------------------------------------------------------------- | ---- | ---- | ---- |
| 1   | skill の活用ガイドを書き、メニューと技の全体ガイドから参照する | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
