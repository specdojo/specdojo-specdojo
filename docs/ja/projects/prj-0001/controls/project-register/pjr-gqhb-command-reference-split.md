---
specdojo:
  id: prj-0001:pjr-gqhb-command-reference-split
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  owner: DEV
  registered_at: "2026-12-20T01:48:05Z"
  due_on: "2026-12-24"
---

# PJR-GQHB コマンドリファレンスを入口と群ごとのファイルに分ける

## 1. 概要

1 ファイルで約 445KB のコマンドリファレンスを、入口（id は変えない）とコマンドの群ごとの 6 ファイルに分ける。中身の文は変えずに章を移し、ほかの文書のリンク、テスト、文書サイトのメニューを付け替える。

## 2. 入力

- indie の提案（2026-12-20）: コマンドリファレンスが約 445KB・2,943 行の 1 ファイルで、「`catalog validate` は、…」の形の段落が 98 か所あり見出しが無い。分けて、サブコマンドごとに見出しを立てて読みやすくする。
- 安定度の区分の章は PJR-XRD5 も触るため、この項目と XRD5 を並べて流さない。
- 見出しの整理は、この項目の後に群ごとの 4 項目で行う。

## 3. 完了条件

- specdojo-cli の `docs/ja/specdojo/references/command-reference.md` を、入口とコマンドの群ごとのファイルに分ける。入口は id `specdojo:command-reference` のまま残し、共通オプション、安定度の区分、コマンドの一覧（どのファイルに書いてあるか）を置く。
- 群ごとのファイルは次の 6 つを基本とする。導入と設定（init・config・project・kata・update・devcontainer）、成果物と計画（catalog・deliverable・schedule・timeline・index・watch・build・trace・test-docs）、register、exec（exec・exec worktree・job・routine・agent）、grade、オーケストレーター（orchestrator・coordinator・git）。ファイル名と id は `command-reference-<群>` の形にし、決めた名前と理由を個票の対応結果に書く。
- 章の中身の文は変えず、そのまま移す。章番号は各ファイルで 1 から振り直す。関連ガイドの章は、入口と各ファイルに必要な分だけ置く。
- ほかの文書（cli の docs、specdojo-specdojo の docs、skill・agent の定義の写しを除く）から `command-reference` を指す wikilink と「の「…」」の章の名前での参照を、移した先のファイルに付け替える。付け替えた件数を対応結果に書く。保護された設定（agent の定義・skill の写しなど）に参照があれば直さず、直す案を対応結果に書く。
- command-reference を読むテスト（`tests/src/shared/command-stability.test.ts`、`tests/src/trace/specs-sample.test.ts`）を、分けた後のファイルで通るように直す。
- 文書サイトのメニュー（`packages/docs-site/.vitepress/sidebar-config.ts`）のリファレンスに、入口と群ごとのファイルを並べる。
- 検査: cli で `npm run typecheck`、`npm run lint:ts`、`npm run lint:md`、`npm run lint:fm`、`npm run check:kata-column` を通し、`npm test` と `npm run docs:build` は親の検証とオーケストレーターの確かめで通す。分ける前と後で、本文の行（見出しと関連ガイドの章を除く）が欠けていないことを確かめる方法を決めて、結果を対応結果に書く。
- CHANGELOG は変えない。個票の対応結果の「CHANGELOG に書く事項」の小節に、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
