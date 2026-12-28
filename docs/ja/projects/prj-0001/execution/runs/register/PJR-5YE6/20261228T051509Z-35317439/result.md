---
specdojo:
  id: prj-0001:xer-pjr-5ye6-20261228t051509z-35317439
  type: exec-result
  task_id: PJR-5YE6
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-5YE6/20261228T051509Z-35317439/plan.md
  started_at: "2026-12-28T05:20:35.326Z"
  completed_at: "2026-12-28T05:42:28.378Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- 0.23.0 の新しいコマンドを読み直しで確かめ、個票の対応結果に書いた。公開の前に直すものは 1 件（F1: `--read-only` と `--target-path`・`--target-rulebook`・`--source` の併用を拒否しない）。次の版で直すものが 7 件、直さなくてよいものが 3 件。使い捨てのリポジトリでの再現は、executor の環境で node の起動が許可されず、1 件もできていない。確かめられなかったことは U1〜U6 に分けて書いた。プロダクトリポジトリは変えていない。

## 2. 変更ファイル

- なし

## 3. 申し送り

- 公開の前に直すもの F1: `register add --read-only` と `register update --read-only` が、`--target-path`・`--target-rulebook`・`--source` との併用を拒否しない。specdojo-cli の `src/register/approach.ts` の 295〜308 行の検査が `approach` と `targets` だけを見る。コマンドリファレンス（`docs/ja/specdojo/references/command-reference-register.md` の 140 行）は拒否すると書いている。検査に 3 つを足すか、リファレンスを実装に合わせる。
- 使い捨てのリポジトリでの再現は未実施。executor の環境で `node` の起動と、specdojo-cli の作業ツリーでの `git` が許可されなかった。指摘はすべて該当の箇所の読み直しで確かめた。個票の作業内容の行 2 は、この理由で `open` のまま残した。
- 確かめられなかったこと（個票の U1〜U6）を、公開の前に人かオーケストレーターが手元で動かして確かめる: `--batch` の `work_rows` の `no` を引用符なしで書いたときの読まれ方、別のリポジトリの project への `register update --batch`、親の `HEAD` と違う開始点から切った作業ツリーでの調べるだけの項目の検査、`kata_locale` が `en` の project での `kata confirm`、実際の GitHub に対する `wait-checks`、並行の実行。
- 次の版で直す指摘 F2〜F8 と、直さなくてよい指摘 F9〜F11 は、個票の「指摘」にある。起票するかどうかは、オーケストレーターが決める。
- 再現用のスクリプト `tmp/pjr-5ye6/setup.mjs` がプロジェクトの作業ツリーに残っている。実行も削除も許可されなかった。`tmp/` は commit の対象外なので、作業ツリーの撤去で消える。
- 個票の完了条件は「個票のほかのファイルは変えない」だが、この項目の個票には `read_only: true` の宣言が無い。同じ種類の項目は `register add --read-only` で起票すると、run が検査する。
- 適用外の検証: `npm run validate:history-links`（package.json に `validate:history-links` の script が無い（npm が Missing script を返した））

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-5YE6` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                        | state     | PR             | commit snapshot             | recorded at              |
| ------------------- | ---------- | ------------------- | ---------------------------------- | --------- | -------------- | --------------------------- | ------------------------ |
| `prj-0001:PJR-5YE6` | `cli`      | `feature/next-0230` | `feature/new-commands-review-0230` | unchanged | not applicable | not applicable (no changes) | 2026-12-28T05:43:11.762Z |
| `prj-0001:PJR-5YE6` | `vscode`   | `develop`           | `feature/new-commands-review-0230` | unchanged | not applicable | not applicable (no changes) | 2026-12-28T05:43:11.762Z |

<!-- markdownlint-enable MD013 -->
