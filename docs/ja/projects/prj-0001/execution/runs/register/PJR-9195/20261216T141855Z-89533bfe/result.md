---
specdojo:
  id: prj-0001:xer-pjr-9195-20261216t141855z-89533bfe
  type: exec-result
  task_id: PJR-9195
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-9195/20261216T141855Z-89533bfe/plan.md
  started_at: "2026-12-16T14:20:09.982Z"
  completed_at: "2026-12-16T14:40:04.388Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- `specdojo trace specs` の対応表から手で書く章をなくし、要求文書・仕様の文書・生成の設定だけから全体を作るようにした。手書きの章が残る出力先では、`--check` の有無によらず、書き込まずに終了コード 2 で止めて移す先を示す。テスト・rulebook・sample・コマンドリファレンス・個票を更新した。executor の環境では CLI とテストを実行しておらず、動きは親の検証と取り込み前の実物確認で確かめる。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/references/command-reference.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/trc-requirements-to-specs-rulebook.md`: 変更
- `cli:docs/ja/specdojo/samples/trc-requirements-to-specs-sample.md`: 変更
- `cli:src/trace/command.ts`: 変更
- `cli:src/trace/specs-config.ts`: 変更
- `cli:src/trace/specs-generate.ts`: 変更
- `cli:src/trace/specs-render.ts`: 変更
- `cli:src/trace/specs-types.ts`: 変更
- `cli:tests/src/trace/specs-generate.test.ts`: 変更
- `cli:vitest.docs.config.ts`: 変更
- `cli:src/trace/specs-handwritten.ts`: 追加
- `cli:tests/src/trace/specs-sample.test.ts`: 追加

## 3. 申し送り

- executor の環境では CLI とテストの実行に承認が要る、または親の検証に委ねる規約のため、動きを実行で確かめていない。親の検証（unit・docs）の結果と、オーケストレーターの実物確認で確かめる。とくに `tests/src/trace/specs-sample.test.ts` が、コマンドリファレンスの設定の例と sample の一致を確かめる。
- 決めたこと: 「目的と適用範囲」は前の形と章の名前が同じため、冒頭に必ず置く定型の文で、生成した章と手書きの章を見分ける。`_TODO_` の仮置き・未記入のギャップの表・`なし` だけの章は手書きとみなさず上書きする。
- 決めたこと: 手書きの章がなく、frontmatter の `status` だけが設定と違う前の版では止めず、設定の値（既定は `draft`）になる。手書きの章で止まるときは、`status` の違いも案内に出す。
- 決めたこと: どの要求項目にも対応しない仕様は「ギャップ」の章に出さず、「トレースマトリクス」の 2 つ目の表に残した。
- 範囲の外のため直していない点: prj-0001 のカタログ `dct-test-specs.yaml` の `trc-requirements-to-specs` は `kind: work` のまま。手で書く章がなくなったため、`generated` に改めるかを判断する。
- `CHANGELOG.md` は変えず、区分と文案を個票の「CHANGELOG に書く事項」に書いた。型の grade は run の後にオーケストレーターが流す。
- 作業用の `tmp/docs.py`・`tmp/trial.mjs` は、削除に承認が要り project の worktree に残った。commit の対象外だが、worktree を残す場合は消す。
- 適用外の検証: `npm run validate:history-links`（個票を変えた project リポジトリの `package.json` に `validate:history-links` の script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-9195` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch         | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | -------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-9195` | `cli`      | `feature/docs-review-1216` | `exec/prj-0001-PJR-9195` | merged    | not applicable | `a88a748ff71b13d411e38f881e22a86fd1f3ae43` | 2026-12-16T14:48:05.982Z |
| `prj-0001:PJR-9195` | `vscode`   | `develop`                  | `exec/prj-0001-PJR-9195` | unchanged | not applicable | not applicable (no changes)                | 2026-12-16T14:48:05.982Z |

<!-- markdownlint-enable MD013 -->
