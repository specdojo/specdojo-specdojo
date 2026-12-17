---
specdojo:
  id: prj-0001:xer-t-doc-grade-1216-d2mr-20261217t030802z-51649ec8
  type: exec-result
  task_id: T-DOC-GRADE-1216-D2MR
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-D2MR/20261217T030802Z-51649ec8/plan.md
  started_at: "2026-12-17T03:08:15.292Z"
  completed_at: "2026-12-17T03:12:06.379Z"
  agent: carbon-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/references/directory-layout-reference.md
---

# Edit Result

## 1. 実施内容

- grade の指摘 F001〜F011 を `cli:docs/ja/specdojo/references/directory-layout-reference.md` で解消した。executor は指摘をガイド・rulebook・実装と照合し、誤った指摘はなかったと報告している。
- 主な修正は、実行記録の配置の更新、業務データ辞書と用語集の拡張子の訂正、`defaults/` と `trash/` の追加、ガイドと重複する説明の参照への置き換え、プロジェクトのツリーの分割である。
- 変更した Markdown の Prettier チェックは成功した。runner が実行した検査に失敗はなく、変更内容に当てはまらない検査は `not_applicable` となった。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/references/directory-layout-reference.md`: 実行記録の配置は `jobs/runs/` を外し、`job-run.json` と `jobs/seeds/` を追加した（F001、F006）。省略行は「070- 以降」に直した（F002）。リポジトリ構成の説明の再掲は、ドキュメント構成ガイドの章への案内に置き換えた（F003、F007）。章名の案内は「詳細の参照先」にまとめた（F004）。`defaults/` を追加した（F005）。業務データ辞書（`bdd`）と用語集（`gl`）の拡張子は `.yaml` に直した（F008、F009）。型・プロジェクト・プロダクトの各ツリーに `trash/` を追加した（F010）。プロジェクトのツリーは 2.1〜2.6 の小見出しに分割し、既存の H2 見出し名は維持した（F011）。

## 3. 申し送り

- 適用外の検証: `npm run validate:history-links`（変更は product リポジトリのリファレンス 1 件だけで、個票・plan・result を変更していない）
- 適用外の検証: `specdojo catalog validate`（`docs/ja/projects/` 配下の変更がない）
- rate limit後に carbon-executor から sonnet-executor へ切り替え、2026-12-17T03:09:33.777Z に再開

## 4. 進め方と型の適用

plan の rulebook・recipe・sample はいずれも `_MISSING_` のため適用していない。grade の指摘 F001〜F011 を対象に、ガイド・rulebook・実装と照合したうえで既存の対象成果物を磨き込んだ。ドキュメント構成ガイドと重複していたリポジトリ構成の説明（F003、F007）と、方針の参照先の重ねた案内（F004）は、参照への置き換えと 1 か所への集約で整理した。対象成果物の `status` は `draft` のまま据え置いた。
