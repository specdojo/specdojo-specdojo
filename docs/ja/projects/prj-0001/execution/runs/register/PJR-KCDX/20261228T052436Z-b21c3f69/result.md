---
specdojo:
  id: prj-0001:xer-pjr-kcdx-20261228t052436z-b21c3f69
  type: exec-result
  task_id: PJR-KCDX
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-KCDX/20261228T052436Z-b21c3f69/plan.md
  started_at: "2026-12-28T05:25:35.437Z"
  completed_at: "2026-12-28T07:19:27.553Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- worktree モードの成功した統合の後の sync ブランチの取り込みを run の終わりの 1 回にまとめ、再開の前の取り込みをその項目と依存先の記帳に絞り、in-place モードでも対応結果と review への遷移を専用ブランチの 1 件の commit にした。3 項目を並べて流して close する流れで、統合先の commit は 7 件から 5 件（取り込みの merge は 4 件から 2 件）になった。日英の文書 4 組と英語版の `source_hash` を直し、個票に対応結果と CHANGELOG に書く事項を書いた。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/branch-workflow-guide.md`: 変更
- `cli:docs/en/specdojo/guides/register-operation-guide.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-exec.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-register.md`: 変更
- `cli:docs/ja/specdojo/guides/branch-workflow-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/register-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-exec.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-register.md`: 変更
- `cli:src/exec/run/register-core.ts`: 変更
- `cli:src/exec/run/register-finalize.ts`: 変更
- `cli:src/exec/run/register-mode.ts`: 変更
- `cli:src/exec/run/register-resume.ts`: 変更
- `cli:src/exec/run/register-sync.ts`: 変更
- `cli:src/exec/run/sync-intake.ts`: 変更
- `cli:tests/src/exec/register-pipeline-e2e.integration.test.ts`: 変更
- `cli:tests/src/register/register-branch-merge.integration.test.ts`: 変更
- `cli:tests/src/register/register-branch.integration.test.ts`: 変更
- `cli:tests/src/exec/register-sync-commit-count.integration.test.ts`: 追加

## 3. 申し送り

- CHANGELOG に書く事項（Changed）: 「`exec run --register --worktree` は、成功した統合のたびに行っていた sync ブランチの取り込みを、run の終わりの 1 回にまとめるようにした。3 項目を並べて流すと、統合先の取り込みの merge commit は 3 件から 1 件になる。post-review を使う run は、これまでどおり統合のたびに取り込む。」
- CHANGELOG に書く事項（Changed）: 「`exec run --register --worktree --resume` は、再開の前に、その項目か依存先の記帳が増えたときだけ sync ブランチを取り込むようにした。」
- CHANGELOG に書く事項（Changed）: 「`sync` を有効にした project の in-place の `exec run --register` は、対応結果の転記と `review` への遷移を専用ブランチの 1 件の commit にするようにした。`exec(register): publish response for &lt;file&gt;` の commit は作らない。」
- 移行の注意: run の途中は、統合した項目の `review` と対応結果が専用ブランチにだけあり、統合先の個票は run の終わりまで前の状態のまま。途中で確かめるときは `register branch-merge` を実行する。run の終わりの取り込みが失敗すると、項目がすべて成功でも終了コードが 1 になる（`register branch-merge` で取り込めば、やり直す実行は無い）。統合のたびの出力は `left the sync branch intake of &lt;ID&gt; for the end of the run` に変わる。
- 残課題: 1 項目だけの run と post-review を使う run は取り込みの件数が変わらない。さらに減らすには、取り込みを統合の commit に含める案（PJR-CRMQ の残課題）か、post-review の読み先を専用ブランチにする設計が要る。計測（2026-12-10 以降）への効き目は、複数の項目を 1 回の run で流す割合によるため、取り込んだ後に同じ計測で確かめる。
- 件数の表の「前」について: 3 項目の流れの「前」は、同じテストを、取り込みをまとめる処理だけを一時的に外して流した実測（close の後の取り込みは流しておらず、変えていない `register branch-merge` として 1 件と数えた）。in-place の「前」（専用 3 件）は流し直しておらず、削った実装の題名と PJR-797D の対応結果の表から取った。
- 確かめていないこと: `register log` と `exec status` は今回のテストで直接呼んでいない。別のプロセスの run（`--join`）と重ねた流しと、run を取り込みの前に強制終了する流しは行っていない。英語版の 4 文書が変更の前に最新だったかも確かめていない。
- sandbox で許可されなかった操作: `index stale-translations --strict`、変えたファイルへの `prettier --write`（cli）、作業用のファイル `tmp/kcdx-port-tests.py`（project の worktree、未使用、commit の対象外）の削除。翻訳の古さは親の検証（`test:docs`）で確かめ、作業用のファイルは取り込みの前に消す。
- executor が sandbox で流した親の検証のコマンド: 件数の実測と場合分けの確認のため、cli で `npm run test:integration -- &lt;ファイル&gt;` を対象限定で流した（変えた範囲の 13 ファイル、すべて通過）。作業の初めに `npm run typecheck`（cli）を 1 回流し、消した関数を使うテストの型エラー 1 件を見つけて直した。その後の修正の型検査は流していない。整形は `npm run format:check`（cli）で、変えたファイルに指摘が無いことを確かめた（残る 1 件は変更前からの `.github/dependabot.yml`）。全件のテスト・型検査・lint は親の検証の結果を正とする。
- 適用外の検証: `npm run validate:history-links`（The `validate:history-links` script does not exist in the project repository's package.json.）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-KCDX` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                        | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ---------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-KCDX` | `cli`      | `feature/next-0230` | `feature/fewer-sync-merge-commits` | merged    | not applicable | `416ae6c05862e491ad4247fb9e7354f754fd6675` | 2026-12-28T07:19:56.220Z |
| `prj-0001:PJR-KCDX` | `vscode`   | `develop`           | `feature/fewer-sync-merge-commits` | unchanged | not applicable | not applicable (no changes)                | 2026-12-28T07:19:56.220Z |

<!-- markdownlint-enable MD013 -->
