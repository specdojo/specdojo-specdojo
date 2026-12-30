---
specdojo:
  id: prj-0005:xer-pjr-01x5-20261230t170758z-ea6f29e8
  type: exec-result
  task_id: PJR-01X5
  mode: edit
  status: complete
  project_id: prj-0005
  origin: register
  plan_ref: runs/register/PJR-01X5/20261230T170758Z-ea6f29e8/plan.md
  started_at: "2026-12-30T17:07:58.736Z"
  completed_at: "2026-12-30T17:12:58.567Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- リポジトリを 3 つに分けた経緯の分析の下書きを `specdojo-research:docs/history/repository-split-2026-12.md` に作り、`specdojo-research:README.md` の一覧に載せ、個票 PJR-01X5 の作業内容・対応結果・関連ドキュメントを更新した。

## 2. 変更ファイル

- `specdojo-research:README.md`: 変更
- `specdojo-research:docs/history/repository-split-2026-12.md`: 追加

## 3. 申し送り

- PJR-CT5Q は open のままで、prj-0000 と prj-0002 への共通の `main` の適用が残る。文書には 2026-12-31 の時点の状態として書いた。
- 旧リポジトリ（specdojo/specdojo）の公開の `main` の `README.md` に、移り先の記載が見つからなかった。PJR-S3PZ の作業 11 は done になっている。prj-0001 の側で確かめるとよい。
- PJR-KD66 には公開していないリポジトリに触れる記述があるため、文書ではその部分を書いていない。
- 移した後の不具合 15 件と準備の項目の多くは、個票の `conclusion` と必要な箇所だけを読んだ。CLI の修正のコードは確かめていない。文書の「確かめられなかったこと」には、コードを確かめていないことを書いた。
- 文書の `status` は `draft` のまま。公開の前に、教訓の節を人が読んで確かめる。
- 適用外の検証: `npm run validate:history-links`（package.json に `validate:history-links` script が無い）
- 適用外の検証: `specdojo catalog validate`（prj-0005 の設定に `catalog_path` が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0005:PJR-01X5` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository          | integration branch | exec branch                        | state  | PR             | commit snapshot                            | recorded at              |
| ------------------- | ------------------- | ------------------ | ---------------------------------- | ------ | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0005:PJR-01X5` | `specdojo-research` | `develop`          | `feature/repository-split-history` | merged | not applicable | `93c0156638c5862903ac6e2276a8b24d5db8df91` | 2026-12-30T17:13:03.314Z |

<!-- markdownlint-enable MD013 -->
