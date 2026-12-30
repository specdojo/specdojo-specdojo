---
specdojo:
  id: prj-0001:xer-pjr-15hw-20261230t105134z-14bcc9a1
  type: exec-result
  task_id: PJR-15HW
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-15HW/20261230T105134Z-14bcc9a1/plan.md
  started_at: "2026-12-30T10:51:40.703Z"
  completed_at: "2026-12-30T11:15:10.761Z"
  agent: opus-executor
  block_reason: "parent validation failed: cli:test-unit"
---

# Edit Result

## 1. 実施内容

- `repos[].private: true` の宣言を追加し、宣言したプロダクトリポジトリの中身を `exec run` の実行記録に残さないようにした。
- agent の出力と、宣言したリポジトリで流した親の検証の出力は丸ごと省き、`evidence.json`、`result.md`、統合のログ、止まった理由、イベントはリポジトリの中身との照合で引用した行だけを省く。
- 統合の前に記録と個票を照合し、引用が残っていれば止め、照合で見つけられない写り方があることを警告する。宣言が無い場合の記録は変わらない。
- 設定スキーマと日英の設定リファレンスを更新し、架空のリポジトリを使う単体テスト 21 件を追加した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/specdojo-config-reference.md`: 英文の設定リファレンスに `repos[].private` の宣言方法と、省く範囲・省けない範囲を追記した。
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: 日本語の設定リファレンスに `repos[].private` の宣言方法と、省く範囲・省けない範囲を追記した。
- `cli:docs/specdojo/schemas/v1/specdojo-config.schema.yaml`: 設定スキーマに `repos[].private` の宣言を扱えるようにした。
- `cli:src/exec/evidence.ts`: `evidence.json` の生成側で、宣言したリポジトリの中身に照合し、引用された行を省く処理に対応した。
- `cli:src/exec/parent-validation.ts`: 親の検証の出力を記録する際に、宣言したリポジトリで実行した検証の出力全体を省く処理に対応した。
- `cli:src/exec/post-integration.ts`: 統合の記録まわりで、宣言したリポジトリの中身を省く処理と残存確認に対応した。
- `cli:src/exec/protection-handoff.ts`: 申し送りと止まった理由に残る、宣言したリポジトリの中身の引用を省く処理に対応した。
- `cli:src/exec/register.ts`: 登録簿・個票の記録側で、宣言したリポジトリの中身の引用を省き、統合前に残存を照合する処理に対応した。
- `cli:src/exec/results.ts`: `result.md` の生成側で、宣言したリポジトリの中身に照合し、引用された行を省く処理に対応した。
- `cli:src/exec/run/agent.ts`: agent の出力を記録する側で、宣言がある場合に出力を丸ごと省く処理に対応した。
- `cli:src/exec/run/job.ts`: 実行ジョブの記録まわりで、宣言したリポジトリの扱いを適用し、出力の省き方を切り替える処理に対応した。
- `cli:src/exec/run/register-core.ts`: 登録簿実行のコア処理で、記録と個票の照合や統合前の残存確認に対応した。
- `cli:src/exec/run/register-finalize.ts`: 登録簿実行の最終化で、統合の記録と個票の照合結果を反映し、引用が残れば止める処理に対応した。
- `cli:src/exec/task-repos.ts`: タスクの対象リポジトリを解決する処理で、`repos[].private` の宣言を参照できるようにした。
- `cli:src/exec/trial-commands.ts`: 試行コマンドの出力を記録する側で、宣言したリポジトリの出力を省く処理に対応した。
- `cli:src/exec/worktree-ops-commit.ts`: worktree のコミット処理で、統合前に記録と個票を照合し、引用が残れば止める処理に対応した。
- `cli:src/shared/record-paths.ts`: 記録のパスを扱う共通処理で、省く対象の記録を特定できるようにした。
- `cli:src/shared/specdojo-config.ts`: 設定の読み込み側で `repos[].private` を扱えるようにした。
- `cli:src/exec/private-repo-gate.ts`: 新規追加。宣言したリポジトリの記録を省く判定と、統合前の照合・警告を担う処理を置いた。
- `cli:src/shared/private-repos.ts`: 新規追加。設定から非公開と宣言したリポジトリを判定・参照するための共通処理を置いた。
- `cli:tests/src/exec/private-repo-records.test.ts`: 新規追加。架空のリポジトリを使い、宣言時の出力の省き方・照合・警告などを確かめる単体テスト 21 件を追加した。

## 3. 申し送り

- 親の検証 `npm run test:unit` は 1 件失敗した。`tests/src/shared/git-environment-isolation.test.ts` が `tests/src/exec/private-repo-records.test.ts:46` の git 起動で `gitEnvironment()` を使っていないことを指摘している。
- executor の単体テスト実行の後、不要な eslint のコメントの削除、テスト 1 件の spy の書き方の変更、整形を行い流し直していない。最終形の確認は親の検証に委ねられていたが、上記の 1 件が残っている。
- 実際の agent を使う run では確かめていない。単体テストは架空のリポジトリを使った確認に限る。
- `prj-0002` の設定への `private: true` の追加は行っていない。PJR-PEVV を再開する前に、設定の持ち主が足す必要がある。
- 宣言した project では、非公開のリポジトリに触れない run でも agent の出力が `executor.log` に残らない。失敗の調査は、保持した worktree で同じ検査を流して行う。
- 画像、要約や言い換え、短い引用、commit 済みの過去の版だけにある文、パス、コマンドは省けない。統合の前に毎回警告を出す。範囲は設定のリファレンスに書いた。
- `grade` の実行の記録と `exec queue` の標準出力は対象外である。公開する場合は別に扱いを決める。
- 文書サイトは、宣言があっても `repos` の `docs/ja/product/` を取り込む。サイトも公開する project では、別の項目で扱いを決める必要がある。
- CHANGELOG に書く事項（区分: Added）: `repos[].private` を足しました。`true` にしたプロダクトリポジトリの中身を、`exec run` の実行の記録（agent と検証の出力、`evidence.json`、`result.md`、統合のログ）に残しません。記録か個票に引用が残っているときは統合の前に止まり、照合で見つけられない写り方があることを警告します。宣言が無ければ、記録の中身は変わりません。
- 編集用に作った `tmp/edit.py` は、python3 の実行も rm による削除も許可されず、使わないまま project worktree の `tmp/` に残っている。commit の対象外であり、削除してよい。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に validate:history-links script が無い。）

## 4. 進め方

設定の読み込みとスキーマに `repos[].private` を足し、宣言したリポジトリを共通判定で扱えるようにした。agent と検証の出力は符号化や折り返しによる写りを防ぐため丸ごと省き、残す必要がある記録は中身との照合で引用行だけを省く方式にした。統合前に記録と個票を再照合し、残存時は止め、検出できない写り方は警告する。
