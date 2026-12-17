---
specdojo:
  id: prj-0001:xer-t-doc-grade-1216-0jxm-20261217t023206z-b47699f5
  type: exec-result
  task_id: T-DOC-GRADE-1216-0JXM
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-0JXM/20261217T023206Z-b47699f5/plan.md
  started_at: "2026-12-17T02:32:17.731Z"
  completed_at: "2026-12-17T11:44:57.327Z"
  agent: carbon-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/track-design-guide.md
---

# Edit Result

## 1. 実施内容

- `cli:docs/ja/specdojo/guides/track-design-guide.md` について、採点指摘 F001〜F013（major 2件、minor 11件）をすべて解消したと executor が報告した。誤った指摘や、決まりの変更を要して保留した事項はない。
- 21文字を超えていた標準トラック ID を21文字以内の ID へ更新し、命名の制約と規則を本文に反映した。
- executor が対象ファイルに実行した Prettier 整形と markdownlint 検査は成功した。親 runner の検査は、適用されたものがすべて成功した。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/track-design-guide.md`: 次の修正を行った。 - F001・F004・F007: `track` id の21文字以内という制約と参照を追記した。21文字を超えるドメインには短い id を付ける規則へ改めた。該当する標準トラック ID は `external-interfaces`、`business-acceptance`、`non-functional`、`system-acceptance` へ更新した。想定ドメイン列は既存のドメイン名を維持した。 - F002: トラック間の順序と期間は登録簿の `epic`、タスク単位の順序・日付・担当は `sch-track-&lt;track&gt;.yaml` が正本であると書き分けた。 - F003・F013: `implementation` トラックに `実装（コーディング規約）` を追加した。成果物カテゴリの表記は成果物リファレンスの章タイトルに揃えた。 - F005・F006: 重複した説明と `local_ids`、`catalog_status: primary` などの再掲を、正本の章タイトルへの参照に集約した。 - F008〜F012: `current-state` を目指す姿への書き直し対象から除外した。`current-state` と `impact-analysis` の対象範囲を表と本文で揃え、文体を「です・ます」体へ統一した。未定義の参照を実在する章タイトルへ改め、登録簿運用ガイドの epic 管理の節への参照を追加した。

## 3. 申し送り

- 適用外の検証: `npm run validate:schema:file`（変更したファイルに `*.yaml` / `*.yml` が含まれないため）
- 適用外の検証: `npm run validate:catalog`（成果物の変更が `cli:docs/ja/specdojo/guides/track-design-guide.md` のみであり、`docs/ja/projects/` 配下の変更を含まないため）
- 適用外の検証: `npm run validate:history-links`（変更したファイルに履歴蓄積ファイル（`pjr-*.md` や既存の `plan.md` / `result.md`）が含まれないため）

## 4. 進め方と型の適用

rulebook、併せて適用する rulebook、recipe、sample はすべて `_MISSING_` だった。そのため、`depends_on` の `specdojo:guide-authoring-standard` とプロジェクトコンテキスト `prj-0001:prj-overview` を基準にし、既存の章構成、見出し名、frontmatter を維持した。 指摘の修正にあたって照らした根拠は次のとおり。 - 21文字の上限: `cli:src/shared/schedule-task-id.ts` と `specdojo:schedule-design-guide` の「タスクID」 - 順序・期間の正本: `specdojo:specdojo-overview-guide` と `specdojo:register-operation-guide` - 成果物カテゴリ: `specdojo:deliverables-reference` の章タイトル 重複していた説明は、正本の章への参照に置き換えた。
