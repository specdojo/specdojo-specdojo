---
specdojo:
  id: prj-0001:xer-pjr-mjbs-20261216t145405z-18d64429
  type: exec-result
  task_id: PJR-MJBS
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-MJBS/20261216T145405Z-18d64429/plan.md
  started_at: "2026-12-16T15:00:42.348Z"
  completed_at: "2026-12-16T15:13:19.308Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- ガイドのメニューを「型で作る」「流を選ぶ」「技で回す」に分け、approach の一覧を新しい `cli:docs/ja/specdojo/references/approach-reference.md` へ移した。流のガイドの冒頭と構成を直し、一覧を指す参照（ガイド 7 件、用語集、exec-templates 9 件）を新しいリファレンスへ向けた。メニューの並びのテストを足し、個票の作業内容・対応結果・CHANGELOG の文案を記入した。足したテストは親の検証で実行する。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/060-glossary/gl-planning.yaml`: 変更
- `cli:docs/ja/specdojo/exec-templates/xep-bootstrap-template.md`: 変更
- `cli:docs/ja/specdojo/exec-templates/xep-freeform-template.md`: 変更
- `cli:docs/ja/specdojo/exec-templates/xep-fully-guided-template.md`: 変更
- `cli:docs/ja/specdojo/exec-templates/xep-recipe-guided-template.md`: 変更
- `cli:docs/ja/specdojo/exec-templates/xep-retrofit-template.md`: 変更
- `cli:docs/ja/specdojo/exec-templates/xrp-freeform-template.md`: 変更
- `cli:docs/ja/specdojo/exec-templates/xrp-fully-guided-template.md`: 変更
- `cli:docs/ja/specdojo/exec-templates/xrp-recipe-guided-template.md`: 変更
- `cli:docs/ja/specdojo/exec-templates/xrp-retrofit-template.md`: 変更
- `cli:docs/ja/specdojo/guides/civic-tech-starter-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/docs-structure-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/kata-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/practice-system-composition-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/ryu-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/schedule-design-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/specdojo-overview-guide.md`: 変更
- `cli:packages/docs-site/.vitepress/sidebar-config.ts`: 変更
- `cli:tests/packages/docs-site/sidebar-config.test.ts`: 変更
- `cli:docs/ja/specdojo/references/approach-reference.md`: 追加

## 3. 申し送り

- CHANGELOG に書く事項（区分: 変更）: 文書サイトのガイドのメニューを「型で作る」「流を選ぶ」「技で回す」に分け、流（進め方）ガイドを「流を選ぶ」に置きました。`approach` の値ごとの流の名前・参照方針・対応テンプレートの一覧は、新しい「approach リファレンス」（`specdojo:approach-reference`）へ移しました。流のガイドの ID と、`approach` の値・動きは変わりません（PJR-MJBS）。
- 英語のシビックテック入門ガイド（`docs/en/`）は、`retrofit` の説明の参照先が流のガイドのままである。リンクは切れない。英語の翻訳は変えない条件のため直していない。
- `status: ready` の全体概要ガイドと型の構成ガイドを、参照先と案内の行だけ変えた。`status` は変えていない。
- 未使用の作業用ファイル `tmp/split.py` が project の worktree に残っている。削除のコマンドが許可されなかった。`tmp/` は Git の対象外で commit には入らない。
- 個票の作業内容 2（差分の確認と cli の develop への取り込み）は、run の後にオーケストレーターが行うため `open` のまま残した。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に validate:history-links script がない。個票では Markdown リンクを使わず wikilink とインラインコードで書いた）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-MJBS` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch         | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | -------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-MJBS` | `cli`      | `feature/docs-review-1216` | `exec/prj-0001-PJR-MJBS` | merged    | not applicable | `83d269a76a550b1d8842bd3a914882f79de8b2e6` | 2026-12-16T15:26:09.352Z |
| `prj-0001:PJR-MJBS` | `vscode`   | `develop`                  | `exec/prj-0001-PJR-MJBS` | unchanged | not applicable | not applicable (no changes)                | 2026-12-16T15:26:09.352Z |

<!-- markdownlint-enable MD013 -->
