---
specdojo:
  id: prj-0001:xer-pjr-wv5c-20261223t055804z-0e85dafb
  type: exec-result
  task_id: PJR-WV5C
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-WV5C/20261223T055804Z-0e85dafb/plan.md
  started_at: "2026-12-23T05:58:43.614Z"
  completed_at: "2026-12-23T06:09:40.912Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- 第 14 組の英語版 2 件（`command-reference-deliverables.md`・`command-reference-grade.md`）を原文と全文照合し、英語だけで通読して直した。意味・主体・範囲の誤り 9 件（grade 7、deliverables 2）と訳語 1 種（評価結果 → evaluation record、5 箇所）、読みやすさ 6 件（grade）を直し、個票の作業内容・対応結果・関連ドキュメントを記入した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference-deliverables.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-grade.md`: 変更

## 3. 申し送り

- 構造の検査（`cli:tests/docs/specdojo/translations.test.ts`）と Markdown・frontmatter の lint は、親の検証（`cli:test-docs`、`cli:lint-md-changed`、`cli:lint-fm-changed`）に任せた。executor は英語版 2 件に Prettier の確認だけを実行した。用語の警告の一覧は orchestrator が流して見る。
- trace specs の設定例（`command-reference-deliverables.md`）は、別の組が訳した `cli:docs/en/specdojo/samples/trc-requirements-to-specs-sample.md` の今の文面（H1、Purpose and scope、Trace premises の行の名前）に合わせた。その完成例のレビューで文面が変わったら、設定例も合わせ直す。
- 英語版のない参照先は `specdojo:timeline-design-guide`。表示名 “Guide to Migrating from Timeline” は、英語版ができたときに H1 と照合する。`atc-rulebook` と `trc-requirements-to-tests-rulebook` も英語版がないが、ID をインラインコードで挙げるだけである。
- 「仕様」は用語集（型の記述）では specification、「要求」は need だが、trace と test-docs の節は CLI の英語の文言（spec、requirement。`cli:src/trace/messages/en.ts` など）と同じ語のまま据え置いた。用語の警告に出たときはこの理由で据え置く。
- 「未作成カタログ」を the list of catalogs not yet created に直した（3 箇所）。根拠は `cli:src/dashboard/messages/ja.ts` の「未作成のものを列挙します」。原文に無い語を足した形になるので、原文の側（「未作成カタログを生成します」）を直すときに合わせて確かめる。
- `command-reference-grade.md` の `cause` の例の `location` の値と、旧い機械的な検査の message は、訳者が英語にしていた。例示の値であり、日本語を残さない完了条件に合うため、そのままにした。
- 原文の側の食い違い 5 件を個票の「原文の側の食い違い」に一覧にした（直していない）: deliverables の「旧形式の設定」と見出し「旧形式の設定（非推奨）」の違い、「未作成カタログを生成します」の省略、grade の「`agent run` で起動した応答」、`--standard-changed` の段落の「`--changed-only` の判定には使いません」の主語の省略、コードのコメント「4種別」の係り先。
- 決まりの案: 2 件の両方にある同じ種類の誤りはなかった。grade だけで 3 箇所あった「agent・executor・CLI の動きを述べる文を命令形にしない（動く主体を主語に立てる）」を、ほかの組でも出るなら翻訳標準の「文体」に足す候補として個票に書いた。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの `package.json` に `validate:history-links` の script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-WV5C` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-WV5C` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-WV5C` | merged    | not applicable | `b27f7d8d93848ce6b458de5f7970692487bde39a` | 2026-12-23T06:10:20.758Z |
| `prj-0001:PJR-WV5C` | `vscode`   | `develop`              | `exec/prj-0001-PJR-WV5C` | unchanged | not applicable | not applicable (no changes)                | 2026-12-23T06:10:20.758Z |

<!-- markdownlint-enable MD013 -->
