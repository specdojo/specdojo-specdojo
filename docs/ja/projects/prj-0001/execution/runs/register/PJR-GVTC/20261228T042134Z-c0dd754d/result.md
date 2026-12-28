---
specdojo:
  id: prj-0001:xer-pjr-gvtc-20261228t042134z-c0dd754d
  type: exec-result
  task_id: PJR-GVTC
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-GVTC/20261228T042134Z-c0dd754d/plan.md
  started_at: "2026-12-28T04:22:05.955Z"
  completed_at: "2026-12-28T05:56:53.763Z"
  agent: agy-opus-executor
---

# Edit Result

## 1. 実施内容

- 非機能要件の 8 分冊で共通に使う `nfr-recipe` を日英で作り、日英の rulebook 8 本ずつから宣言し、`deliverables-reference.md`（日英）にリンクを足し、共有の宣言を確かめるテストを足した。今回の再開ではファイルを変えていない。型の列の検査、prj-0001 の `catalog validate`、翻訳元のハッシュ 10 組の一致を確かめ直し、すべて通った。共有の宣言のテストを含む `npm run test:docs` は、前回の親の検証で通っている。試し書きの `tmp/nfr-trial/` は残っており、削除が要る（commit には入らない）。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/deliverables-reference.md`: 変更
- `cli:docs/en/specdojo/rulebooks/nfr-availability-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/nfr-integrity-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/nfr-maintainability-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/nfr-operations-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/nfr-performance-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/nfr-reliability-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/nfr-security-safety-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/nfr-usability-rulebook.md`: 変更
- `cli:docs/ja/specdojo/references/deliverables-reference.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/nfr-availability-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/nfr-integrity-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/nfr-maintainability-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/nfr-operations-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/nfr-performance-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/nfr-reliability-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/nfr-security-safety-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/nfr-usability-rulebook.md`: 変更
- `cli:vitest.docs.config.ts`: 変更
- `cli:docs/en/specdojo/recipes/nfr-recipe.md`: 追加
- `cli:docs/ja/specdojo/recipes/nfr-recipe.md`: 追加
- `cli:tests/docs/specdojo/shared-recipe.test.ts`: 追加

## 3. 申し送り

- `tmp/nfr-trial/`（`nfr-operations.md` と `nfr-performance.md`）を消す。完了条件の「書き起こした物は残さない」は、これを消すまで満たされない。前回の executor では削除コマンドが承認待ちで拒否された。`/tmp/` は `.gitignore` の対象で、commit には入らない。
- executor が流せなかった検査は、オーケストレーターの指示により `validations` に載せていない。内訳: `npx specdojo grade plan` は agent の実行中は拒否されるため未実施で、採点は後でオーケストレーターが行う。`npm run validate:history-links` は project リポジトリに script が無く流せない（今回も Missing script を確認。個票に Markdown リンクが無いことは前回 grep で確認）。`npx specdojo-docs-lint translation-structure` はオーケストレーターが流し、エラー 0、用語集の語の警告 1 件との連絡を受けた。executor はその出力を見ていない。
- 個票の記述が古い。作業内容の表、対応結果の冒頭、「1 つの recipe を複数の rulebook から宣言したときの動き」の表に、共有の宣言のテストが未実行とある。前回の親の検証では `npm run test:docs` が終了 0 で通っている。「翻訳の確認」の、構造検査を流せていないという記述も同じく古い。文書は変えなくてよいとの指示のため直していない。close の前に直すかを判断する。
- `nfr-recipe` の採点と人による確定が要る。確定までは ready の rulebook 8 本が draft の recipe を引く警告が 8 件出る。採点の記録が無い間は、`author-deliverable` の approach が `undecided` になり得る。
- recipe の採点が古いかの判定は、recipe の `rulebook` に書いた `nfr-reliability-rulebook` だけを追う。ほかの 7 本を変えても古いと判定されないため、手で採点し直すか、判定を直す項目を起こす。
- 試し書きは、recipe を作った agent が rulebook と sample を読んだ後に行った。初めて読む人や別の agent での確認にはなっていない。
- `nfr-index-rulebook` の `recipe` は `undecided` のまま。PJR-SQNJ で要らないと判定済みで、この項目の範囲外。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-GVTC` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                 | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | --------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-GVTC` | `cli`      | `feature/next-0230` | `feature/nfr-shared-recipe` | merged    | not applicable | `519a8034fa5740f3561b757d520c5653e238ce8e` | 2026-12-28T05:57:45.678Z |
| `prj-0001:PJR-GVTC` | `vscode`   | `develop`           | `feature/nfr-shared-recipe` | unchanged | not applicable | not applicable (no changes)                | 2026-12-28T05:57:45.678Z |

<!-- markdownlint-enable MD013 -->
