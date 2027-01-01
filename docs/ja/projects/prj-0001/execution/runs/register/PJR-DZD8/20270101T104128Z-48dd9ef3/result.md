---
specdojo:
  id: prj-0001:xer-pjr-dzd8-20270101t104128z-48dd9ef3
  type: exec-result
  task_id: PJR-DZD8
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-DZD8/20270101T104128Z-48dd9ef3/plan.md
  started_at: "2027-01-01T10:41:39.309Z"
  completed_at: "2027-01-01T10:56:26.304Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 統合先の公開側のファイルに run の前からある断片の一致を、引用とみなさないようにした。公開側に無い断片が 1 つでも一致すれば今までどおり止める。一致した言葉は対話の端末にだけ示し、記録には残さない。設定リファレンス（日本語版・英語版）、テスト、個票の対応結果を更新した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:src/exec/private-repo-gate.ts`: 変更
- `cli:src/exec/run/register-core.ts`: 変更
- `cli:src/exec/run/register-finalize.ts`: 変更
- `cli:src/exec/worktree-ops-commit.ts`: 変更
- `cli:src/shared/private-repos.ts`: 変更
- `cli:tests/src/exec/private-repo-records.test.ts`: 変更
- `cli:tests/src/exec/zz-measure.test.ts`: 追加

## 3. 申し送り

- `cli:tests/src/exec/zz-measure.test.ts` は計測用に作ったファイルで、executor の権限では `rm` が許可されず消せなかった。中身は `fragmentsInText` の単体テストに書き換えた。名前が合わないため、`private-repo-fragments.test.ts` などへの改名を勧める。
- project の worktree の `tmp/patch1.mjs` と `tmp/patch2.mjs` も同じ理由で消せず、中身を 1 行のコメントだけにして残した。`tmp/` は commit の対象外。
- 検査の時間の測定値: 約 1.6 万ファイル・7,100 万字のリポジトリで、公開側の読み取りが約 0.5 秒、照合が断片 1〜20 個で約 0.8〜1.0 秒、2,000 個で約 3.7 秒。一致が無い run では読まない。検査は統合の中で 2 回動くため、公開済みの言葉だけが一致した run では合わせて約 3 秒増える。非公開側の索引を作る時間は変更前 3.8 秒、変更後 3.6 秒。
- 残る制約: 断片 2 つ分（全角を含む文で 24 字、それ以外で 48 字）以上の一致では、公開済みの名前の前後に付いた 1 字が公開側に無いだけでも止まる。見逃しを増やさないことを優先した。
- CHANGELOG に書く事項: 非公開と宣言したリポジトリの検査が、公開側のファイルにすでにある言葉（製品名など）の一致だけで統合を止めないようにした。止めたときは、一致した言葉を対話の端末にだけ示す。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-DZD8` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                     | exec branch                              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | -------------------------------------- | ---------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-DZD8` | `cli`      | `feature/private-content-public-words` | `feature/private-content-false-positive` | merged    | not applicable | `0141b478eb6197dac9998a5342244432604aba2f` | 2027-01-01T10:57:01.133Z |
| `prj-0001:PJR-DZD8` | `vscode`   | `develop`                              | `feature/private-content-false-positive` | unchanged | not applicable | not applicable (no changes)                | 2027-01-01T10:57:01.133Z |

<!-- markdownlint-enable MD013 -->
