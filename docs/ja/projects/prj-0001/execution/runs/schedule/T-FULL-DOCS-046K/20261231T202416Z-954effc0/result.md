---
specdojo:
  id: prj-0001:xer-t-full-docs-046k-20261231t202416z-954effc0
  type: exec-result
  task_id: T-FULL-DOCS-046K
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-046K/20261231T202416Z-954effc0/plan.md
  started_at: "2026-12-31T20:24:29.298Z"
  completed_at: "2026-12-31T20:33:51.142Z"
  agent: sonnet-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/050-business-acceptance-criteria/bac-derived-content.md
---

# Edit Result

## 1. 実施内容

- 業務受入条件（派生生成）の下書きを `draft` で新規作成した。成果物・派生ビュー・索引の生成が業務として成立するかを確認する条件を定めている。
- 受入条件は BAC-01〜06（ケース C-01〜C-23）で、生成と参照、前提不足、正本の不適合、変更なし・他処理の表示の保護、監視、サイト閲覧を扱う。
- 受入の試行は未実施で、未決 5 件は本文の「メモ / 将来課題」に残した。実装との対応は記述を読んで照合した結果であり、テストの実行結果ではない。
- 親 runner の検査のうち、適用対象の `lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`validate:schema` は成功した。

## 2. 変更ファイル

- `cli:docs/ja/product/050-business-acceptance-criteria/bac-derived-content.md`: 新規作成した下書き。成果物・派生ビュー・索引の生成に関する業務受入条件を BAC-01〜06（ケース C-01〜C-23）で定め、未決事項を本文の「メモ / 将来課題」に記載した。作成後に `prettier` で整形し、`markdownlint-cli2` の指摘は 0 件だった。

## 3. 申し送り

- 進め方と型の適用: `bac-rulebook`・`bac-recipe`・`bac-sample`・`bac-template` に沿い、P-10 の BPS 3 文書、成功基準と受入条件の AC-01・AC-02、`PJR-EPYS`、cli の実装とテストを根拠にした。表の形は `bac-task-completion` も参照した。外部調査はしていない。成果物内の `_CONTEXT_` はなかった。実装との対応表は記述を読んで照合した結果で、テストの実行結果ではない。
- 起票の候補（実装の不足）: `src/watch/watch.ts` の登録簿の監視は、登録簿の置き場の直下の `pjr-index.md` を非再帰で見る。一覧は `generated/pjr-index.md` に作られるため、現行の配置では監視が起動しないと読める（実行では未確認）。直すか運用で補うかは `ARC`・`PO` が決め、`PM` が起票を判断する。
- 起票の候補（実装の不足）: `src/watch/watch.ts` の索引の監視は起動時にあるディレクトリだけを登録するため、起動後に作ったディレクトリの文書は対象にならないと読める（実行では未確認）。また `src/watch/watch.ts` を直接確かめる自動テストは見つからなかった。
- BPS との食い違い: `specdojo index build` は成果物リファレンスの「型」の列を書き換える（`src/docs/index-command.ts`）。`bps-derived-project-scoped`・`bps-derived-document-wide` の「正本は変わらない」との関係を、次の BPS の改訂で `BA`・`ARC` が決める。`bps-derived-standalone` の「登録簿は `pjr-index.md` の変更で起動する」も、上の監視の不足と合わせて確かめる。
- 未決: 提供成果を「参照できる状態」までとするかは `PO` が受入の試行の前に決める。要求が重なる場合の識別は `ARC` が業務イベントを個別に定める時に決める。業務条件と判定方法の承認は `PO` が行う。
- 型の気づき: `specdojo:bac-rulebook` の「本文要件」と `specdojo:bac-template`。実装済みの製品から受入条件を復元するとき、シナリオと実装・テストの対応を書く場所が定まっていない（`bac-task-completion` は独自の表を持つ）。直し方の案: 実装がある場合の任意の表（シナリオ ID・実装・テスト・照合日）を、置き場と列を決めて rulebook と template に加える。
- 適用外の検証: `npm run validate:history-links`（履歴蓄積ファイルを変更していない）
- 適用外の検証: `npm run validate:catalog`（`docs/ja/projects/` 配下の成果物を変更していない）

## 4. 進め方と型の適用

`bac-rulebook`、`bac-recipe`、`bac-sample`、`bac-template` に沿って下書きし、表の形は `bac-task-completion` も参照した。根拠は P-10 の BPS 3 文書、成功基準と受入条件の AC-01・AC-02、`PJR-EPYS`、cli の実装とテストである。外部調査はしていない。成果物内に `_CONTEXT_` の指示はなかった。未決事項は本文の「メモ / 将来課題」に残し、主な判断者と起票の候補は申し送りに示す。
