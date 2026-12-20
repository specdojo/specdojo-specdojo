---
specdojo:
  id: prj-0001:pjr-2wz9-skill-reference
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
  registered_at: "2026-12-20T12:15:38Z"
  due_on: "2026-12-26"
  completed_at: "2026-12-20T14:10:04Z"
  conclusion: skill-reference.md を作り、6 つの skill の呼ばれる条件・扱う範囲・置き場・配る provider と、変更時の扱いを示した。メニューと運用ガイドから参照し、cli の develop に取り込んだ。
---

# PJR-2WZ9 オーケストレーターの skill のリファレンスを作る

## 1. 概要

配っているオーケストレーターの skill を、名前・呼ばれる条件・扱う範囲・置き場・配る provider の表で示すリファレンスを作る。

## 2. 入力

- indie の判断（2026-12-20）: orchestrator 用の skill のリファレンスが必要。reference は事実の表、使い方は技のガイドに分ける。

## 3. 完了条件

- cli の `docs/ja/specdojo/references/` に skill のリファレンス（例: `skill-reference.md`、id は既存のリファレンスに合わせる）がある。frontmatter・見出しは `.github/instructions/markdown.instructions.md` とリファレンスの書き方の標準に従う。
- 配っている skill（`.agents/skills/` の正本: specdojo-onboarding・specdojo-joining・specdojo-criteria-writing・specdojo-close-check・specdojo-exec-recover・specdojo-exec-in-session）を、1 つずつ表で示す。列は、名前・呼ばれる条件（オーケストレーターの本文のどの場面から呼ばれるか）・扱う範囲・置き場（正本と provider ごとの写し、`templates/agent-skills/`・`templates/claude/skills/` などの配布原本）・配る provider。中身は各 `SKILL.md` とオーケストレーターの本文、`tools/validate-orchestrator-sync.mjs`、`config scaffold` の配り方から事実だけを書く。
- 手を加えたいときの扱い（`update --files-only` で原本と比べる・`k` で残すと記録する）と、オーケストレーターの本文が skill を呼ぶ一文の形を、事実として短く書く。
- 文書サイトのメニューのリファレンスの群に載せ、オーケストレーター運用ガイドの skill の記述から参照する。
- 確かめは `npm run lint:md` とリンクの検査。`docs:build` は親の検証で通す。`.agents/skills`・`CHANGELOG.md`・`package.json` と保護された設定は変えない。対応結果の「CHANGELOG に書く事項」に区分と文案を書く。

## 4. 作業内容

| No  | 作業                                                         | 担当 | 状態 | メモ                                                                     |
| --- | ------------------------------------------------------------ | ---- | ---- | ------------------------------------------------------------------------ |
| 1   | skill のリファレンスを書き、メニューと運用ガイドから参照する | DEV  | done | 6 skill の一覧と配布・変更時の扱いを記載し、メニューとガイドに参照を追加 |

## 5. 対応結果

- [[specdojo:skill-reference|オーケストレーターの skill リファレンス]] を作成し、サイトメニューと運用ガイドから参照した。`docs:build` は親 runner 側で実行し、結果を確認する。
- CHANGELOG に書く事項（Added）: オーケストレーターの skill の呼び出し条件と配布先を確認できるリファレンスを追加。

オーケストレーターの確かめ（2026-12-20）: 3 回目で通った（1 回目は docs:build を確かめられず incomplete、2 回目は lint-fm-changed がリファレンスの冒頭の英語名と導入ブロックの不足で止めた）。skill-reference.md に 6 つの skill の呼ばれる条件と扱う範囲の表、置き場（正本・配布原本・Claude Code のラッパー）、配る provider 5 種、呼び出しの一文の形と update --files-only の k の扱いがある。provider 5 種は src/shared/provider-scaffold.ts の SKILL_PROVIDERS と一致。メニューのリファレンスの群と運用ガイドから参照している。表の「置き場」「配る provider」列はすべて同じ値（上記共通・上記 5 種）で、列としては冗長。活用ガイド（PJR-H7KR）で引くときに直すか、そのままにするかは見てもらう。cli の develop に --no-ff で取り込んだ。

## 6. 関連ドキュメント

- [[specdojo:orchestrator-operation-guide|オーケストレーター運用ガイド]]
