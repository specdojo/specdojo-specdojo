---
specdojo:
  id: prj-0001:pjr-b3qg-grade-selection-options
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-29T06:46:45Z"
  due_on: "2026-12-30"
  completed_at: "2026-12-29T09:22:32Z"
  conclusion: 採点の対象を、条件の和集合と件数の上限で選ぶオプションを grade list と grade run に足した。job の YAML の差し替えは、このリポジトリを 0.23.0 に上げるときに行う。
---

# PJR-B3QG 採点の対象の選択と上限を grade のコマンドで受ける

## 1. 概要

夜間の採点の job が、grade list を条件ごとに呼んで和集合を作り上限で切る 70 行ほどの shell を持つ。選択の和集合と上限を grade のオプションで受け、job は入口を 1 つだけ呼ぶ形にする。

## 2. 入力

- job は `docs/ja/projects/prj-0001/` の下の `job-grade-kata.yaml` と `job-grade-deliverable.yaml` である。今の shell の選び方と同じ結果になることを基準にする。
- 今ある grade list と grade run のオプションの意味は変えない。
- job の YAML の差し替えは、0.23.0 をこのリポジトリに入れた後に行う。差し替える YAML の案を対応結果に書く。
- 同じ 2 件と `job-night-approved-register.yaml` が agent の別名を書いている。差し替えの案では nickname に直す。

## 3. 完了条件

- 条件の和集合と件数の上限を grade list と grade run のオプションで指定でき、両者が同じ対象を選ぶ
- 今の job の shell と同じ対象・順・上限になることを示すテストがある
- コマンドリファレンスが日英とも直っている
- job の YAML の差し替えの案が対応結果にある
- 検査とテストは親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                                                                        | 担当 | 状態 | メモ                          |
| --- | --------------------------------------------------------------------------- | ---- | ---- | ----------------------------- |
| 1   | `cli:src/grade/` にオプションを足し、`cli:tests/src/grade/` で確かめる      | DEV  | done | テストの実行は親の検証で行う  |
| 2   | `cli:docs/ja/specdojo/references/command-reference-grade.md` と英語版を直す | DEV  | done | 英語版の `source_hash` も更新 |

## 5. 対応結果

### 5.1. 実施内容

`grade list` と `grade run` に、同じ選び方を使う次のオプションを足した。

- `--any`: 指定した条件のどれかに当たる文書を選ぶ。条件が無ければ全件を選ぶ。並びは今の shell の `LC_ALL=C sort` と同じ、出力するパスのバイト順である。
- `--exhausted`: `--any` と一緒に使い、連続失敗の上限に達した文書も選ぶ。件数の上限に数え、`grade run` は評価せずに `retry exhausted: <path>` と報告する。今の job の扱いと同じである。
- `--limit`: `grade list` にも足した。job の入力 `limit` の既定値 0 をそのまま渡せるよう、両方で 0 を上限なしとして受ける。`grade run --limit 0` は今まで入力エラーだった。

`--any` を付けないときの選び方と、すでにあるオプションの意味は変えていない。`grade run` は `--kata` の指定に `--limit` を適用しない今の動きのままで、`grade list` では結果が食い違わないよう、この組み合わせを入力エラーにした。

`cli:tests/src/grade/selection-union.integration.test.ts` が、今の job の写し（`cli:tests/fixtures/project-docs/prj-0001/jobs/`）の shell を実際に動かし、対象・順・上限と、上限に達した文書の報告が新しいオプションと同じになることを比べる。kata と成果物の 14 通りを対象にする。executor はテストを流していない。

### 5.2. job の YAML の差し替えの案

0.23.0 をこのリポジトリに入れた後に差し替える。入力・`analysis`・`paths` は変えないため、routine の直しは要らない。

`job-grade-kata.yaml` は、`task.precondition`・`task.command`・`task.review`・`run` を次に置き換える。

```yaml
task:
  precondition:
    command: |
      # 選択の条件・順・上限は command の grade run と同じにする。
      set -- --any --limit {{inputs.limit}}
      [ "{{inputs.dependency_changed}}" = "true" ] && set -- "$@" --dependency-changed
      [ "{{inputs.rulebook_changed}}" = "true" ] && set -- "$@" --rulebook-changed
      [ "{{inputs.unreviewed}}" = "true" ] && set -- "$@" --unreviewed
      [ "{{inputs.changed_only}}" = "true" ] && set -- "$@" --changed-only
      [ "{{inputs.ungraded}}" = "true" ] && set -- "$@" --ungraded
      [ "{{inputs.incomplete}}" = "true" ] && set -- "$@" --incomplete --exhausted
      [ "{{inputs.rubric_outdated}}" = "true" ] && set -- "$@" --rubric-outdated
      {{specdojo}} grade list --target kata --project {{project_id}} --kind {{inputs.kind}} "$@"
    skip_when: empty-output
  command: |
    # 選択は grade run が run-id ごとに固定する。同じ job_run_id の再試行は続きから再開する。
    # 上限に達した文書は評価せず、retry exhausted: の行で報告する。
    # 終了コードは grade run のまま返す（完了と失敗の混在は 2、rate limit は 75）。
    set -- --any --limit {{inputs.limit}}
    [ "{{inputs.dependency_changed}}" = "true" ] && set -- "$@" --dependency-changed
    [ "{{inputs.rulebook_changed}}" = "true" ] && set -- "$@" --rulebook-changed
    [ "{{inputs.unreviewed}}" = "true" ] && set -- "$@" --unreviewed
    [ "{{inputs.changed_only}}" = "true" ] && set -- "$@" --changed-only
    [ "{{inputs.ungraded}}" = "true" ] && set -- "$@" --ungraded
    [ "{{inputs.incomplete}}" = "true" ] && set -- "$@" --incomplete --exhausted
    [ "{{inputs.rubric_outdated}}" = "true" ] && set -- "$@" --rubric-outdated
    [ -n "{{inputs.fallback_by}}" ] && set -- "$@" --fallback-by {{inputs.fallback_by}}
    # job は exec の worktree で動き runner が結果を commit するため、その作業ツリーで評価する（PJR-SG6X）。
    {{specdojo}} grade run --in-place --run-id {{job_run_id}} --target kata --project {{project_id}} --kind {{inputs.kind}} --reference-per-kind --by {{inputs.by}} "$@"
  review:
    agent:
      executor: opus-review-executor
      reporter: sonnet-reporter
run:
  idempotency_key: "{{job_id}}:command-v12:{{scheduled_at}}:{{inputs.kind}}:{{inputs.limit}}:{{inputs.dependency_changed}}:{{inputs.rulebook_changed}}:{{inputs.unreviewed}}:{{inputs.changed_only}}:{{inputs.ungraded}}:{{inputs.incomplete}}:{{inputs.rubric_outdated}}"
```

`job-grade-deliverable.yaml` は、上と同じ `set --` の行を使い、次の行だけを変える。`review` は同じである。

```yaml
task:
  precondition:
    command: |
      # （set -- から --rubric-outdated までは job-grade-kata.yaml と同じ）
      {{specdojo}} grade list --target deliverable --project {{project_id}} "$@"
  command: |
    # （set -- から --fallback-by までは job-grade-kata.yaml と同じ）
    {{specdojo}} grade run --in-place --run-id {{job_run_id}} --target deliverable --project {{project_id}} --by {{inputs.by}} "$@"
run:
  idempotency_key: "{{job_id}}:command-v10:{{scheduled_at}}:{{inputs.limit}}:{{inputs.dependency_changed}}:{{inputs.rulebook_changed}}:{{inputs.unreviewed}}:{{inputs.changed_only}}:{{inputs.ungraded}}:{{inputs.incomplete}}:{{inputs.rubric_outdated}}"
```

`job-night-approved-register.yaml` は、別名を次の nickname に直す。採点の 2 件の `task.analysis.agent` にある `gemma-reporter` は nickname なので変えない。

| 場所                               | 今の別名                        | 直す nickname          |
| ---------------------------------- | ------------------------------- | ---------------------- |
| `inputs.fallback_executor.default` | `codex-executor`                | `luna-executor`        |
| `task.review.agent.executor`       | `claude-expert-review-executor` | `opus-review-executor` |
| `task.review.agent.reporter`       | `claude-reporter`               | `sonnet-reporter`      |

差し替えると、`grade run partial:` と `grade run failed:` の行は出なくなる。同じ内容は、`grade run` の `grade run incomplete:` などの行と終了コードで分かる。

### 5.3. 残課題

- 0.23.0 を入れた後に、上の案で job の YAML 3 件を差し替える。
- 差し替えに合わせて、[[specdojo:job-definition-standard|Job 定義標準]] の「調べるリポジトリと checkpoint」にある、`grade list` のパスを `--path` に渡す決まりを日英で見直す。
- 0.23.0 の変更履歴（`cli:CHANGELOG.md`）に、3 つのオプションの追加を書く。

## 6. 関連ドキュメント

- [[specdojo:command-reference-grade|CLIコマンドリファレンス（grade）]]
- [[specdojo:job-definition-standard|Job 定義標準]]
- [[specdojo:routine-operation-guide|routine運用ガイド]]
