---
specdojo:
  id: prj-0001:xer-pjr-h3jf-20261229t054304z-e1d0e9b8
  type: exec-result
  task_id: PJR-H3JF
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-H3JF/20261229T054304Z-e1d0e9b8/plan.md
  started_at: "2026-12-29T05:43:20.751Z"
  completed_at: "2026-12-29T05:58:01.602Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- 執筆の標準 6 件を CLI の実装・schema・実際の文書と照らし、4 件（Guide・Reference・Template・Standard）とガイド 2 件を日英で直した。5 件は確定してよく、Standard 記述標準だけ、対象外の標準 1 件の章の順が残るため「直しが残る」と判断した。`status`・`CHANGELOG.md`・保護された設定は変えていない。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/docs-editing-guide.md`: 変更
- `cli:docs/en/specdojo/guides/orchestrator-operation-guide.md`: 変更
- `cli:docs/en/specdojo/standards/guide-authoring-standard.md`: 変更
- `cli:docs/en/specdojo/standards/philosophy-authoring-standard.md`: 変更
- `cli:docs/en/specdojo/standards/reference-authoring-standard.md`: 変更
- `cli:docs/en/specdojo/standards/standard-authoring-standard.md`: 変更
- `cli:docs/en/specdojo/standards/template-authoring-standard.md`: 変更
- `cli:docs/ja/specdojo/guides/docs-editing-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/orchestrator-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/standards/guide-authoring-standard.md`: 変更
- `cli:docs/ja/specdojo/standards/reference-authoring-standard.md`: 変更
- `cli:docs/ja/specdojo/standards/standard-authoring-standard.md`: 変更
- `cli:docs/ja/specdojo/standards/template-authoring-standard.md`: 変更

## 3. 申し送り

- 対象ごとの判断: Guide・Philosophy・Reference・Sample・Template 記述標準は確定してよい。Standard 記述標準は直しが残る（標準そのものは直したが、章の順の決まりに合わない `people-and-organization-definition-standard` が 1 件残る）。根拠は個票の対応結果の「対象ごとの判断」に書いた。
- 残る食い違い 1: `people-and-organization-definition-standard` は `禁止事項` が `見直し条件` の後ろにある。案は 2 つの章を入れ替えること。章の番号が変わるだけで利用者の文書への影響は無い。対象の 6 件の外なので直していない。
- 残る食い違い 2: Standard 記述標準に文体の決まりが無い。Guide 記述標準は「standard の規範文は『である』体」と書くが、標準の側には無く、Reference 記述標準などは「です・ます」体と混ざる。案は Standard 記述標準に文体の決まりを足すこと。今の標準 17 件の書き直しが要るため、直さずに案とした。
- 設定の変更の案: specdojo-cli の `.remarkrc.yaml` は、英語のガイド・考え方・リファレンスに content schema を当てていない。`docs/en/specdojo/schemas/v1/` の 3 件は置いてあるが検査で使われていない。`md-content` の `schemas` に英語の 3 件を足す案。設定は変えていない。
- `status: ready` のガイド 2 件（`docs-editing-guide`・`orchestrator-operation-guide`）の「次に読む文書」を、2〜4 件の決まりに合わせて直した。`status` は変えていない。対象の 6 件の外の文書なので、直しを残すかは確かめてほしい。
- CHANGELOG に書く事項: (1) Guide 記述標準に、必須の 3 ブロックの後ろへ任意のブロックを足してよいと書いた。(2) Reference 記述標準の章の順を変えた（`禁止事項` が 6 章、`更新と正本の管理` が 7 章）。ファイル名は local-id と一致させる決まりにした。(3) Template 記述標準に、`catalog build`・`register add`・`playbook scaffold` が専用の雛形で置き換える名前の表を足した。(4) Standard 記述標準で、用語や対応表の付録の章を末尾に置けるようにした。(5) 英語版の Guide・Philosophy・Reference 記述標準のリンクを英語の content schema に直した。(6) `docs-editing-guide` と `orchestrator-operation-guide` の「次に読む文書」を決まりに合わせた。
- 実際の文書の件数の調べは、`grep` と `find` で行った。用意した集計スクリプト `tmp/h3jf/check.mjs` は実行の許可が得られず使っていない。削除の許可も得られず project の worktree に残っている。commit の対象外で、消してよい。
- 検査は個票の完了条件に従い流していない。変更した 13 ファイルと個票には `npx prettier --write` だけ実行した。英語版と日本語版の構造の比較、lint、テストは親の検証で確かめてほしい。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-H3JF` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                          | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ------------------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-H3JF` | `cli`      | `feature/next-0230` | `feature/standards-review-authoring` | merged    | not applicable | `e79cbdd8c6893dfbcd9ab129813d1245be856c80` | 2026-12-29T05:58:30.902Z |
| `prj-0001:PJR-H3JF` | `vscode`   | `develop`           | `feature/standards-review-authoring` | unchanged | not applicable | not applicable (no changes)                | 2026-12-29T05:58:30.902Z |

<!-- markdownlint-enable MD013 -->
