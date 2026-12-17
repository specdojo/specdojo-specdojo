---
specdojo:
  id: prj-0001:xer-pjr-1a84-20261217t205604z-15ca628e
  type: exec-result
  task_id: PJR-1A84
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-1A84/20261217T205604Z-15ca628e/plan.md
  started_at: "2026-12-17T20:57:10.368Z"
  completed_at: "2026-12-17T21:01:20.512Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- cli:docs/ja/specdojo/rulebooks/sch-rulebook.md の生成の仕組みの再掲を schedule-design-guide への参照に置き換え、作成者が宣言する規則だけを残した。major 4 件はすべて対応し、minor は 8 件を直し 3 件（F003・F007・F008）は理由を個票に記録した。個票の作業内容・対応結果・関連ドキュメントも更新した。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/rulebooks/sch-rulebook.md`: 変更

## 3. 申し送り

- 型の grade の採り直しは executor が起動できないため、run の後にオーケストレーターが行う（個票の作業 4 は open のまま）。
- F007: 互換性を壊す schema 変更で上げる「版」の対象は決まりの変更になるため直していない。選択肢は (a) schema の版（`schemas/v1`）、(b) データの `version`（`version` を持たない strategy の扱いは別に決める）。
- F003（禁止事項と本文の重なり）と F008（検証の手順の追記）は、対象の箇所の外で明らかな誤りでもないため直していない。F008 は分量も増える。
- CHANGELOG に書く事項（変更）: スケジュール作成ルール（`sch-rulebook`）から strategy 生成の仕組みの再掲を外し、Schedule設計ガイドへの参照に置き換えました。作成者が宣言する規則の意味は変えていません（PJR-1A84）。
- 作業用の `tmp/e.py` が worktree に残っている（削除に承認が要るため消せなかった）。git の対象外で、削除してよい。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に validate:history-links script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-1A84` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                          | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-1A84` | `cli`      | `feature/prj-0001/sch-rulebook-conciseness` | `exec/prj-0001-PJR-1A84` | merged    | not applicable | `14c4e07f040cb60c71e75d063ecc8f5af84b1fe0` | 2026-12-17T21:01:55.310Z |
| `prj-0001:PJR-1A84` | `vscode`   | `develop`                                   | `exec/prj-0001-PJR-1A84` | unchanged | not applicable | not applicable (no changes)                | 2026-12-17T21:01:55.310Z |

<!-- markdownlint-enable MD013 -->
