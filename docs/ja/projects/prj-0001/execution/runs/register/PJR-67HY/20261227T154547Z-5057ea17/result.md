---
specdojo:
  id: prj-0001:xer-pjr-67hy-20261227t154547z-5057ea17
  type: exec-result
  task_id: PJR-67HY
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-67HY/20261227T154547Z-5057ea17/plan.md
  started_at: "2026-12-27T15:50:19.479Z"
  completed_at: "2026-12-27T16:16:03.061Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- project の設定 `finalize.require_approval` を足した。true のとき、人の確定のタスクは確定判断を承認と読み取れなければ（差し戻し・読み取れない語・未記入・result なし）`exec complete` が完了を記録せず、理由と直し方を示して止まる（`--force` でも通さない）。設定しないときは今までどおり差し戻しだけで止まり、未記入と result なしにも警告を出す。人の確定でないタスクは変わらない。場合分けを日本語と英語の語でテストし、schema・設定リファレンス・確定の標準とレシピ（日英）、状態定義と BAC-06（日本語）を合わせ、個票の作業内容・対応結果・関連ドキュメントを記入した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/recipes/exec-human-finalize-recipe.md`: 変更
- `cli:docs/en/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:docs/en/specdojo/standards/exec-human-finalize-standard.md`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/stsd-task-execution.md`: 変更
- `cli:docs/ja/product/050-business-acceptance-criteria/bac-task-completion.md`: 変更
- `cli:docs/ja/specdojo/recipes/exec-human-finalize-recipe.md`: 変更
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:docs/ja/specdojo/standards/exec-human-finalize-standard.md`: 変更
- `cli:docs/specdojo/schemas/v1/specdojo-config.schema.yaml`: 変更
- `cli:src/exec/commands.ts`: 変更
- `cli:src/exec/finalize-gate.ts`: 変更
- `cli:src/exec/messages/en.ts`: 変更
- `cli:src/exec/messages/ja.ts`: 変更
- `cli:src/shared/specdojo-config.ts`: 変更
- `cli:tests/docs/specdojo/schemas/specdojo-config-schema.test.ts`: 変更
- `cli:tests/src/exec/complete-finalize-gate.test.ts`: 変更
- `cli:tests/src/exec/finalize-gate.test.ts`: 変更
- `cli:src/shared/finalize-config.ts`: 追加
- `cli:tests/src/shared/finalize-config.test.ts`: 追加

## 3. 申し送り

- 設定の名前と置き場: `.specdojo/specdojo.config.json` の `projects.&lt;project-id&gt;.finalize.require_approval`（真偽値、既定 false）。`run` は `exec run` の設定で、人が流す `exec complete` の判定に合わないため、`evidence` と同じく project 直下の対象ごとのキーにした。`strict` より意味が名前から読める `require_approval` を選んだ。ローカル設定の許可キーには足しておらず、共有の設定だけに書ける。
- 確定済みの文書を変えた箇所: `cli:docs/ja/product/050-business-acceptance-criteria/bac-task-completion.md`（`status: ready`、`status` は変えていない）の「実装との対応」の表の 3 か所。(1) BAC-06 の実装の列で `src/exec/finalize-gate.ts` の説明を「確定判断から確定のタスクの完了の可否を決める」にし、`src/shared/finalize-config.ts` を足した。(2) BAC-06 の状況の列の末尾「確定判断を書かずに完了を記録した場合は止まらない」を、既定では警告して記録し、設定を選ぶと承認と読み取れない限り記録しない、という記述に替えた。(3) BAC-05 の状況の列の、完了が止まる場合の括弧書きに設定の場合を足した。理由は、判定が差し戻しだけでなくなり、元の文が前の動きを述べていたため。表の幅が変わり、整形で表の全行の空白がそろえ直されている。受入条件の本文は変えていない。
- CHANGELOG に書く事項（`CHANGELOG.md` は変えていない）。Added: project の設定 `finalize.require_approval` を足した。true にすると、人の確定のタスクは、確定用の result の確定判断が承認と読み取れるときだけ `exec complete` で完了を記録できる。差し戻し・読み取れない語・未記入・result なしは、`--force` でも記録せず、理由と直し方を示す。既定は false で、今までどおり差し戻しだけで止まる。Changed: 人の確定のタスクを `exec complete` で完了にするとき、確定判断が未記入、または確定用の result が無い場合に警告を出すようにした。完了は今までどおり記録する。
- `_ASSUMPTION_:` 英語の 3 文書（設定リファレンス・確定の標準・レシピ）の `translated_from.source_hash` と `date` を、直した後の日本語の文書に合わせた。レシピは変更前の一致を実物で確かめた。標準と設定リファレンスは、executor が cli の git の履歴を読めず、変更前に日本語と同じ版だったとみなしている。次のアクション: 変更前の commit で `specdojo docs stale-translations` を流せば確かめられる。
- 流せなかった検査: cli の hook の `specdojo-docs-lint active-content`（変えた md 8 件）と、変えた ts だけの eslint は、executor の実行環境が起動を許可しなかった。eslint は親の `lint:ts` が確かめる。`active-content` は commit の hook で確かめる必要がある。
- 隣のテスト `cli:tests/src/shared/local-config.test.ts` を project の作業ディレクトリから `--root ../cli` で流すと 1 件が失敗した。schema を作業ディレクトリからの相対パスで読むテストで、cli の外から起動したことが原因であり、今回の変更とは関係がない。親の `test:unit` は cli の中で流れる。
- 照合の場所は、差し戻しの照合と同じ `exec complete` だけである。ほかに人の確定のタスクの完了を記録する経路があるかは調べていない。
- 保護された設定は変えていない。prj-0001 自身で承認を必須にするかは決めていない。選ぶ場合の案: `.specdojo/specdojo.config.json` の `projects.prj-0001` に `"finalize": { "require_approval": true }` を足す。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの `package.json` に `validate:history-links` script が無い）
- 人の確認が必要: `node packages/docs-lint/bin/specdojo-docs-lint.js active-content &lt;変えた cli の md 8 件&gt;`（executor の実行環境が起動を許可しなかった。cli の commit の hook が同じ検査を流すので、そこで確かめる）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-67HY` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                         | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ----------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-67HY` | `cli`      | `feature/next-0230` | `feature/strict-finalize-judgement` | merged    | not applicable | `e28535b2b1c2b05b522c79357ef2516eab024443` | 2026-12-27T16:16:40.537Z |
| `prj-0001:PJR-67HY` | `vscode`   | `develop`           | `feature/strict-finalize-judgement` | unchanged | not applicable | not applicable (no changes)                | 2026-12-27T16:16:40.537Z |

<!-- markdownlint-enable MD013 -->
