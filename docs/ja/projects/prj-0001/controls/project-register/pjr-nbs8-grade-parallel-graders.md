---
specdojo:
  id: prj-0001:pjr-nbs8-grade-parallel-graders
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
  registered_at: "2026-12-15T12:44:18Z"
  completed_at: "2026-12-15T16:44:49Z"
  conclusion: grade run に --parallel と --by の繰り返しを実装し、cli の develop へ取り込んだ（未リリース）。project の CLI（0.17.1）では、次の版を入れるまで使えない
---

# PJR-NBS8 grade run で複数の文書を評価役を振り分けて並べて評価できるようにする

## 1. 概要

grade run は project ごとに 1 本ずつ文書を順に評価するため、26 文書で約 2.5 時間かかった。1 つの run の中で評価役（claude・codex・agy）を振り分けて並べ、結果の書き込みだけを順にする

## 2. 入力

- 2026-12-15、indie の依頼: grade を claude 3・codex 1・agy 2 で並べて早く終わらせたい。今の CLI は project の grade のロックで直列になり、agy の同時実行は exec-defaults で 1 のため、そのままではできなかった
- 1 文書あたり codex（sol-review-executor）で約 6 分かかった（run kata-cbt-k-and-592z-grade）

## 3. 完了条件

- `specdojo grade run` が、1 つの run の中で複数の文書を並べて評価できる。並べる数と評価役の振り分けを指定できる（例: `--parallel <n>` と、`--by` の繰り返しで評価役を並べる。claude 3・codex 1・agy 1 のような混ぜ方を表せる）。指定の仕方は設計で決め、対応結果に書く。
- 評価役ごとの同時実行の上限（`.specdojo/exec-defaults.yaml` の `providers.<provider>.max_concurrency`。agy は 1）を守る。上限を超える指定は、超えた分を待たせるか、始める前に止めて理由を示す。
- 結果のファイル（文書ごとの grade の結果と基準）への書き込みと commit は、今と同じロックの下で 1 本ずつ行う。並べるのは agent の評価だけとし、project の grade のロック（`grade/generated/run.lock`）の意味は変えない。
- 途中で止めたとき（`exec stop`・SIGINT）は、評価中の文書を終えずに止め、終わった文書の結果は失わない。同じ `--run-id` での再開で、残りと途中で止めた文書だけを評価する。
- rate limit の代わりの評価役（`--fallback-by`）が、並べた評価役ごとに働く。
- テスト（並べた評価、上限、止めと再開、結果の書き込みが重ならないこと）があり、コマンドリファレンスと CHANGELOG に書く事項を対応結果に書いている。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。試行のファイルを作らない。

## 4. 作業内容

| No  | 作業                                 | 担当 | 状態 | メモ                                                                                                                                                          |
| --- | ------------------------------------ | ---- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 並列数・評価役の指定と worker の実装 | DEV  | done | `--parallel` と繰り返しの `--by` で割り当て。結果反映・commit は直列化                                                                                        |
| 2   | provider 上限、停止・再開、fallback  | DEV  | done | 共通の provider 枠で待機。中断時は評価中・枠待ちを止め、完了済み結果を保持                                                                                    |
| 3   | 回帰テストの追加                     | DEV  | done | 並列評価、反映・commit の非重複、provider 上限、停止・再開、fallback、worktree に加え、並列数変更後の再開と評価役変更の拒否をテスト化。実行は親 runner が担当 |
| 4   | 利用方法・変更履歴と対応結果の記録   | DEV  | done | コマンドリファレンスを更新し、CHANGELOG に書く事項を対応結果に記録。CHANGELOG 本体は変更前の内容に戻した                                                      |

## 5. 対応結果

- 指定方法は `--parallel <n>` と `--by <nickname>` の繰り返しとした。同じ nickname の繰り返しが枠数を表す。例: `--parallel 5 --by claude-grader --by claude-grader --by claude-grader --by codex-grader --by agy-grader`。nickname は実際の名簿に合わせる。並列数を省くと評価役の指定数、両方省くと従来の 1 枠。並列数が指定数より多ければ並びを繰り返し、少なければ開始前に拒否する。
- `cli:src/grade/run.ts` が空いた worker へ未完了文書を渡し、結果・完了条件・再試行状態と commit は共通のキューで直列に処理する。project の `grade/generated/run.lock` は run 全体を保持し、commit の lifecycle lock も維持する。worktree の最後の統合は従来どおり 1 回。
- `cli:src/exec/grade-agent.ts` は `providers.<provider>.max_concurrency` を共通の provider 枠で守る。nickname が違っても同じ provider の上限を共有し、超過分は待機する。worktree へ移動した後も元の project の実行枠を使う。agy を 2 枠指定しても設定が 1 なら同時評価は 1 件となる。保護設定の変更は不要。
- `exec stop`・SIGINT・SIGTERM はすべての実行中評価と枠待ちを中断する。中断した文書は失敗回数を増やさず未完了に残し、完了した文書の結果を保存・統合する。同じ `--run-id` の再開では未完了分だけ評価する。`REQUEST_EXCLUDED_OPTIONS` に `parallel` を加え、`--by` を維持したまま並列数だけを変更できるようにした。停止後の再開テストに並列数の増加・減少・省略と、評価役の並びを変えた場合の拒否を追加した。
- `--fallback-by` は rate limit に達した worker ごとに切り替え、他の worker の評価役は維持する。fallback も provider 上限に従う。代替不能の rate limit では新規評価を止め、他の評価中の文書を取り込んで 75 を返す。`--kata` 指定時に他の文書の評価を続ける従来の動作は維持した。
- テストは `cli:tests/src/grade/run-parallel.test.ts`・`cli:tests/src/exec/grade-agent.test.ts` に並列評価、反映と commit の非重複、provider 上限・枠待ち中断・失敗後の枠解放、SIGINT・`exec stop` 後の再開、worker ごとの fallback、rate limit 時の実行中評価の取り込みを追加した。既存の CLI・中断・worktree テストも拡張した。親検証のテスト・型検査・lint は runner の担当とし、executor 内では重複実行していない。
- コマンドリファレンスへ枠の指定方法・上限待機・直列書き込み・停止と再開・fallback の範囲を記載し、並列数だけを変えた再開の説明を 1 文追加した。CHANGELOG 本体は変更前の内容に戻し、文案を次の小節へ移した。
- executor では変更ファイルの Prettier、Markdown lint、`npx specdojo catalog validate --project prj-0001`、差分の空白検査が成功した。カタログ検査には既存の未配置文書に関する警告があるが、エラーはない。
- 実 agent CLI による混在評価は起動していない。実環境で確認する場合は、利用枠を消費するため利用者側で上記の指定例を実際の nickname に置き換え、停止・再開と実行数を確認する。

### CHANGELOG に書く事項

区分: 追加

- `grade run` に `--parallel <n>` と `--by <nickname>` の繰り返しを足し、1 つの run 内で複数の評価役へ文書を振り分けて評価できるようにしました。provider ごとの `max_concurrency` を守って空き枠を待ち、結果反映と commit は直列に行います。`--fallback-by` は rate limit に達した worker ごとに切り替わります。`exec stop`・SIGINT・SIGTERM は評価中の agent と空き枠待ちを中断し、完了済み結果を残して同じ `--run-id` で未完了分だけ再開できます（PJR-NBS8）。

## 6. 関連ドキュメント

- [[specdojo:command-reference|CLI コマンドリファレンス]]
- [[sysd-agent-settings|エージェント実行・共通設計]]
- [[sysd-critical-flows|システム設計重要フロー]]
