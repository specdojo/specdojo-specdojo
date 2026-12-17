---
specdojo:
  id: prj-0001:xer-t-doc-grade-1216-4x6m-20261216t233402z-40d917d5
  type: exec-result
  task_id: T-DOC-GRADE-1216-4X6M
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-4X6M/20261216T233402Z-40d917d5/plan.md
  started_at: "2026-12-16T23:34:14.332Z"
  completed_at: "2026-12-17T00:25:39.123Z"
  agent: carbon-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/standards/job-definition-standard.md
---

# Edit Result

## 1. 実施内容

- Job 定義標準に対する採点の指摘 F001〜F015（major と minor）をすべて直したと、executor が報告した。
- 手順と判断の切り分け基準と、template で参照できる値の一覧を、それぞれ 1 か所にまとめ、schema の制約の再掲を外した。
- `--executor-by`、dry-run、出力の上限の記述を実装に合わせた。executor の報告では、`status`・ID・見出しの名前は変えていない。
- 親 runner の検証のうち、適用対象の `lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`test:docs`、`validate:schema` は成功した。型検査、TypeScript の lint、単体テスト、結合テストなどは、対象となる変更がないため非適用と判定された。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/standards/job-definition-standard.md`: 採点の指摘 F001〜F015 を反映した（57 行追加、53 行削除）。重複していた手順と判断の切り分けの説明と、template で参照できる値の一覧を集約した。nickname の書式や終了コードの範囲などの schema の再掲と、`job checkpoint seed --carry-from` の内部動作の説明を外した。`--executor-by`、dry-run で確認できる範囲、出力の上限の記述は実装に合わせた。

## 3. 申し送り

- 参照元の更新候補: `command-reference` の `job` の節と `sysd-job-execution` の「定義形式」は、`--executor-by` / `--reporter-by` が常に Job の指名より優先すると書いている。実装（`src/exec/run/job.ts`）では、executor と reporter の両方が決まる場合だけ効き、`task.review` を宣言した Job では `--executor-by` が子プロセスへ渡らない。標準は現在の動作に合わせた。
- 実装の確認候補: `task.review` を宣言した Job で `--executor-by` が警告なく無視される動作が、意図したものかを確認する。意図しないなら `jobChildArgs` で渡すか、エラーにする。
- 参照元の更新候補: `docs-structure-guide` は checkpoint の移行の「手順と値の規則」を Job 定義標準に委ねているが、`seed` の引数と動作の説明は `command-reference` の `job` への参照に置き換えた。参照先の追加を検討する。
- 標準への追記候補: `task.steps` の Job では、analysis に渡る stdout は各段の状態の JSON だけで、各段の出力は含まれない（`src/exec/run/job-sequence.ts`）。指摘の範囲外のため本文には書いていない。
- 削除・統合の根拠: 切り分けの言い直し（F003）、`job_run_id` を冪等キーで使えない旨の箇条書き（「基本方針」の表へ統合、F010）、nickname 書式・終了コードの範囲・未知キーの扱いなど schema の再掲（F004）、`seed --carry-from` の内部動作（`command-reference` に同じ説明あり、F005）を外した。
- 作業用の `tmp/edit-job-std.mjs` は、sandbox で削除が許可されず残っている。commit の対象外で、成果物への影響はない。
- rate limit後に carbon-executor から opus-executor へ切り替え、2026-12-17T00:22:14.086Z に再開

## 4. 進め方と型の適用

plan の approach は `fully-guided`。rulebook、recipe、sample はいずれも `_MISSING_` のため型は基準にせず、既存の対象成果物を採点の指摘に沿って磨き込んだ。 指摘への対応は次のとおり。executor は F001〜F015 をすべて直したと報告している。重複は 1 か所にまとめ、schema や `command-reference` にある説明の再掲は外した。`job_run_id` を冪等キーに使えない旨の箇条書きは「基本方針」の表へ統合した（F010）。 `--executor-by` の効く条件は、`src/exec/run/job.ts` の現在の動作に合わせた。この点で `command-reference` と `sysd-job-execution` の記述と食い違うため、参照元の更新候補として申し送りに残した。 executor の申し送りに「判断が要る指摘」として挙げられた項目はない。
