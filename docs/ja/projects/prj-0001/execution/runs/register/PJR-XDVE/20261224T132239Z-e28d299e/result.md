---
specdojo:
  id: prj-0001:xer-pjr-xdve-20261224t132239z-e28d299e
  type: exec-result
  task_id: PJR-XDVE
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-XDVE/20261224T132239Z-e28d299e/plan.md
  started_at: "2026-12-24T13:22:55.561Z"
  completed_at: "2026-12-24T13:38:12.264Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- docs-lint に警告だけのサブコマンド `active-content` を足し、`changed md` からも流すようにした。cli の docs/ja 641 件・docs/en 419 件とも警告 0 件。ガイドの日英、README、テスト、個票を更新した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/docs-editing-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/docs-editing-guide.md`: 変更
- `cli:packages/docs-lint/README.md`: 変更
- `cli:packages/docs-lint/bin/specdojo-docs-lint.js`: 変更
- `cli:packages/docs-lint/src/lint-changed.mjs`: 変更
- `cli:packages/docs-lint/src/markdownlint-rule-no-unbalanced-html-tags.cjs`: 変更
- `cli:packages/docs-lint/src/messages.ts`: 変更
- `cli:tests/helpers/docs-site-template.ts`: 変更
- `cli:vitest.unit.config.ts`: 変更
- `cli:packages/docs-lint/src/active-content.ts`: 追加
- `cli:packages/docs-lint/src/validate-active-content.ts`: 追加
- `cli:tests/packages/docs-lint/active-content.test.ts`: 追加

## 3. 申し送り

- 判断が要る点: 字下げのコードブロックの中の `{{ }}` は、文書サイトで実際に計算されることを確かめた。完了条件が「コードブロックの中は警告しない」のため警告せず、ガイドと README に制限として書いた。警告に変えるかは indie が決める。
- 流し方: 単独の `specdojo-docs-lint active-content` と `changed md` の両方にした。`changed md` の終了コードは markdownlint のものを保つ。markdownlint の独自の規則は既定で error になり、警告にとどめるには利用者ごとの設定が要るため採らなかった。
- 件数: cli の `docs/ja/` 641 件・`docs/en/` 419 件・この project の `docs/ja/` 9667 件で警告 0 件。コマンドと同じ検出関数を一時的なテストから呼んで数えた。最初の版は project の result 1 件の `{@code ...}` を 4 件誤検出したため、規則を直した（文書は変えていない）。
- テストの順: 実装前は検出のモジュールが無いため失敗し、コマンドと `changed` をつなぐ前は 6 件が失敗し、つないだ後に全件通った。検出の各ケースは、関数ができた後に初めて動いて通った。
- 保護された設定の案: cli の commit の hook でも流すなら、`lefthook.yml` の `markdown` の `run` の末尾に `&& node packages/docs-lint/bin/specdojo-docs-lint.js active-content {staged_files}` を足す。`config scaffold --lefthook` の雛形も変えていない。
- 見ないもの: `:href` などの Vue の属性の式と、`&lt;!--@include: --&gt;` で取り込む先。
- CHANGELOG の文案（追加）: `specdojo-docs-lint active-content` を足しました。文書サイトで動く `script`・イベントの属性・`javascript:` のリンク・Vue の式（`{{ }}`）を警告します。`changed md` でも `docs/` の下の変えた文書に流れます。警告だけで、終了コードは変わりません（PJR-XDVE）。
- 一時ファイル `cli:tmp/measure.test.ts` を権限の都合で消せなかった。`tmp/` は git の対象外で、消してよい。
- `docs:build` は、統合の後にオーケストレーターが確かめる。
- 適用外の検証: `npm run validate:history-links`（個票を変えた project リポジトリの package.json に `validate:history-links` の script がない。cli では履歴ファイルを変えていない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-XDVE` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch        | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-XDVE` | `cli`      | `feature/post-0200-fixes` | `exec/prj-0001-PJR-XDVE` | merged    | not applicable | `cd83ce0cc3f4c57e90a3e4a844d853e30beaec40` | 2026-12-24T13:39:03.168Z |
| `prj-0001:PJR-XDVE` | `vscode`   | `develop`                 | `exec/prj-0001-PJR-XDVE` | unchanged | not applicable | not applicable (no changes)                | 2026-12-24T13:39:03.168Z |

<!-- markdownlint-enable MD013 -->
