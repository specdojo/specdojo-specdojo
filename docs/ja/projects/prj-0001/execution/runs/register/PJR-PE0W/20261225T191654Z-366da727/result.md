---
specdojo:
  id: prj-0001:xer-pjr-pe0w-20261225t191654z-366da727
  type: exec-result
  task_id: PJR-PE0W
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-PE0W/20261225T191654Z-366da727/plan.md
  started_at: "2026-12-25T19:17:52.849Z"
  completed_at: "2026-12-25T19:31:42.125Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- `gl-common.yaml` に 4 語（理解の負債・継続的仕様工学・道場・Spec道）を足し、訳を入力の案に合わせた。個票の作業内容・対応結果・関連ドキュメントも更新した。古い翻訳の全件の確かめだけは、権限のため人の確認に回した。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/060-glossary/gl-common.yaml`: 変更

## 3. 申し送り

- 統合の前に `cli` で `npx tsx src/specdojo.ts index stale-translations --strict` を流し、古い翻訳が 0 件であることを確かめる。executor の権限では起動できなかった。翻訳元の文書は変えておらず、4 語に関わる英語の文書 6 件はハッシュの一致を確かめた。
- 訳の違い: `cli:docs/en/specdojo/guides/waza-guide.md` の 50 行目が `Spec-do (the way of specifications)` で、入力の案の `Spec-Dō (the way of specification)` と違う。完了条件に従い直していない。直すかを決める。
- LP のページはこのタスクのリポジトリに無いため、訳を照合していない。
- CHANGELOG に書く事項: 用語集（共通）に「理解の負債」「継続的仕様工学（CSpE）」「道場」「Spec道（仕様道）」を足し、英語の訳を定めた（PJR-PE0W）。
- indie が 4 語の追加を確かめてから、feature ブランチを develop へ取り込む。
- 適用外の検証: `npm run validate:history-links`（project の package.json に validate:history-links script が無い。個票の参照は wikilink とインラインコードだけで書いた）
- 人の確認が必要: `npx tsx src/specdojo.ts index stale-translations --strict`（executor の権限で起動できなかった。統合の前に cli で流し、古い翻訳が 0 件であることを確かめる）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-PE0W` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch          | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-PE0W` | `cli`      | `feature/glossary-lp-terms` | `exec/prj-0001-PJR-PE0W` | merged    | not applicable | `d949507e3c5c194fdbb30640d243f98a61d1ecf3` | 2026-12-25T19:33:13.212Z |
| `prj-0001:PJR-PE0W` | `vscode`   | `develop`                   | `exec/prj-0001-PJR-PE0W` | unchanged | not applicable | not applicable (no changes)                | 2026-12-25T19:33:13.212Z |

<!-- markdownlint-enable MD013 -->
