---
specdojo:
  id: prj-0001:xer-pjr-jhnd-20261216t141821z-980a49dd
  type: exec-result
  task_id: PJR-JHND
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-JHND/20261216T141821Z-980a49dd/plan.md
  started_at: "2026-12-16T14:18:29.300Z"
  completed_at: "2026-12-16T14:30:44.376Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 影響調査の置き場・ファイル名・ID・参照の規則を、プロジェクト全体と個別の変更要求の 2 つの場面に分けて定め、命名標準・4 つの rulebook と sample・`pjr-rulebook`・雛形・参照文書・文書サイトのメニューに反映した。雛形から作ったカタログの `catalog validate` は一時の場所で終了コード 0。試行のファイル 3 件は削除が許可されず、project の worktree の `tmp/`（Git の対象外）に残っている。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/docs-structure-guide.md`: 変更
- `cli:docs/ja/specdojo/references/deliverables-reference.md`: 変更
- `cli:docs/ja/specdojo/references/directory-layout-reference.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/imp-business-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/imp-data-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/imp-interface-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/imp-operations-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/pjr-rulebook.md`: 変更
- `cli:docs/ja/specdojo/samples/imp-business-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/imp-data-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/imp-interface-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/imp-operations-sample.md`: 変更
- `cli:docs/ja/specdojo/standards/id-and-file-naming-standard.md`: 変更
- `cli:docs/ja/specdojo/templates/dct-impact-analysis-template.yaml`: 変更
- `cli:docs/ja/specdojo/templates/pjr-change-request-template.md`: 変更
- `cli:packages/docs-site/.vitepress/sidebar-config.ts`: 変更
- `cli:tests/packages/docs-site/sidebar-config.test.ts`: 追加

## 3. 申し送り

- 試行に使った `tmp/jhnd.py`・`tmp/trial.config.ts`・`tmp/trial.test.ts` が project の worktree に残っている。executor には削除が許可されなかった。Git の対象外だが、オーケストレーターが消す。
- `_ASSUMPTION_:` カタログの雛形の `imp-change-request` は `kind: control` とした。`work` は固定の `path` が必須でスケジュール展開の対象になり、変更要求から起票した todo で作る決まりと合わないため。
- カタログの `rulebook` は 1 件しか書けないため、`imp-change-request` では省き、種類ごとの rulebook に従うことを `note` に書いた。`dct-rulebook` では省略は「必要だが未整備」を表すので、複数の rulebook を持つ反復成果物の書き方を決めるかは別に判断する。
- プロジェクト全体の場面で個票がないときの `based_on` は、業務が根拠にしたプロジェクト定義の文書（例: `prj-scope`。`imp-business` の `depends_on` に先に加える）、ほかの 3 種が `imp-business` とした。雛形の `depends_on` は変えていないため、追加は利用する project が行う。
- 範囲外で直していない: `imp-interface-sample` の `_ASSUMPTION_` が、非推奨の「影響調査（テスト）」を参照している。
- 範囲外で直していない: カタログの雛形の `imp-operations` は `imp-business` だけに依存するため、プロジェクト全体の場面で `based_on` に `imp-data` を書くと推移閉包の外としてエラーになる。
- 範囲外で直していない: `directory-layout-reference` の「050- 以降の成果物ドメイン」は 060 まで載せている今のツリーと合わない。文書サイトのメニューに `040-current-state` と `060-migration-planning` の表示名がない。英語の翻訳（`docs/en/`）は今回の変更に追従していない。
- CHANGELOG の区分（変更）と文案は、個票の対応結果の「CHANGELOG に書く事項」に書いた。`CHANGELOG.md` は変えていない。
- オーケストレーターが行うこと: 差分の確認、grade、cli の develop への取り込み（作業内容の No 2）。
- 適用外の検証: `npm run validate:history-links`（project の package.json に `validate:history-links` script がない。個票では wikilink だけを使い、Markdown リンクは書いていない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-JHND` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch         | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | -------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-JHND` | `cli`      | `feature/docs-review-1216` | `exec/prj-0001-PJR-JHND` | merged    | not applicable | `6f87a2fb93a47dbd643c68195696bb234919ee5e` | 2026-12-16T14:39:50.495Z |
| `prj-0001:PJR-JHND` | `vscode`   | `develop`                  | `exec/prj-0001-PJR-JHND` | unchanged | not applicable | not applicable (no changes)                | 2026-12-16T14:39:50.495Z |

<!-- markdownlint-enable MD013 -->
