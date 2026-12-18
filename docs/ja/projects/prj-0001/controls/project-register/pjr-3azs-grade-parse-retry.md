---
specdojo:
  id: prj-0001:pjr-3azs-grade-parse-retry
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-18T13:32:03Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-18T14:11:29Z"
  conclusion: grade run は、agent の出力が読み取れない（解析の誤りで issue の path が $analysis そのもの）ときだけ、その文書を 1 回やり直す。観点の誤り・agent の失敗・rate limit はやり直さない。やり直しは state の retries と executor-output.attempt-N.txt に残る。
---

# PJR-3AZS 採点の agent の出力が読み取れなかったとき、その文書だけを自動でやり直す

## 1. 概要

grade run で agent の出力の形が崩れて読み取れなかった（$analysis の marker の誤りなど）とき、その文書だけを 1 回やり直す。

## 2. 入力

- 版の計画（indie、2026-12-18）: 0.19.0 に含める。期限は 12/24。
- 2026-12-18 の採点で、job-sequence-guide・id-and-file-naming-standard・docs-structure-guide が unexpected END VIEWPOINT marker などで失敗し、単独でやり直すとどれも pass だった。

## 3. 完了条件

- `grade run` で、agent の出力が読み取れなかった（`$analysis` の marker の誤りなど、出力の形の崩れ）ときに、その文書だけを 1 回やり直す。やり直しの回数の上限は 1 回とし、設定できるようにするかを決めて記録する。
- やり直すのは出力の形の崩れだけにする。agent の失敗（rate limit・時間切れ・起動の失敗）、観点の誤り（`unknown or non-applicable viewpoint`）など、やり直しても同じになる失敗はやり直さない。見分け方を対応結果に書く。
- やり直したことと、その理由（最初の崩れの 1 行）を、run の記録とログに残す。やり直しても読み取れなければ、今と同じく失敗として数える。
- `--worktree` と `--in-place` の両方で動く。`--parallel` のときも、ほかの文書の採点を止めない。
- 単体テストを足す: 崩れた出力の後に正しい出力でやり直して記録される、2 回とも崩れたら失敗、やり直さない種類の失敗はやり直さない。
- `docs/ja/specdojo/references/command-reference.md` の `grade run` の説明を直す。`CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」に文案を書く。
- 型検査・テスト・lint は親の検証で通す。

## 4. 作業内容

| No  | 作業                                                      | 担当 | 状態 | メモ                                                            |
| --- | --------------------------------------------------------- | ---- | ---- | --------------------------------------------------------------- |
| 1   | 読み取れない出力の見分けと 1 回のやり直しを実装する       | DEV  | done | `cli:src/grade/apply.ts`・`cli:src/grade/run.ts`                |
| 2   | 単体テストを足す                                          | DEV  | done | `run.test.ts`・`run-parallel.test.ts`。対象 2 ファイルは通過    |
| 3   | `command-reference.md` の `grade run` の説明を直す        | DEV  | done | ネイティブ経路の段落に追記                                      |
| 4   | 型検査・テスト・lint                                      | DEV  | done | 親の検証で通す（executor は対象テストと prettier だけ確かめた） |
| 5   | 実際の agent で崩れた出力のやり直しが起きることを確かめる | 人   | open | 実 agent の起動と利用枠が要り、executor からは実行できない      |

## 5. 対応結果

- 実施内容:
  - `grade run` は、agent の出力から評価を読み取れなかったとき、その文書だけを同じ評価者でその場で 1 回やり直す。やり直しの後は通常どおり反映し、2 回とも読み取れなければ従来どおり 1 回の失敗（`consecutive_failures` も 1 増）として数える。失敗の理由の先頭には `unreadable output after 1 retry:` を付ける。
  - やり直しの回数: 1 回に固定し、設定はできるようにしない（定数 `GRADE_PARSE_RETRY_LIMIT`）。理由は、崩れは単独でやり直せば通る一過性のもので（2026-12-18 の 3 件）、繰り返す崩れは `--max-stage-failures` と同じ `--run-id` の再実行で扱えるため、オプションを増やす利点が小さいこと。
  - 見分け方: 解析（`parseGradeExecutorAnalysis`）が投げた誤りは、issue の path が `$analysis` そのものになる（`unexpected END VIEWPOINT marker`・`No VIEWPOINT markers found`・`malformed LEVEL` など）。これだけをやり直す（`gradeAnalysisParseFailure`）。読み取れた出力の観点・完了条件の検証の誤りは path が `$analysis.<path>`（例: `unknown or non-applicable viewpoint`）になり、やり直さない。agent の失敗・時間切れ・起動の失敗（`execution.result` が `success` 以外）と rate limit・中断は、出力を解析する前に従来の扱いに進むため、やり直しの対象にならない。
  - 記録: ログに `grade run: retry <path> (1/1) after unreadable output from <actor>: <最初の崩れの 1 行>` を出し、run 記録（`run.json`）の文書ごとの `retries`（`reason`・`actor`・`at`）に残す。最初の出力は段のディレクトリに `executor-output.attempt-1.txt` として残す。同じ `--run-id` で評価し直すときは前回の `retries` を消す。
  - 実行場所と並列: やり直しは文書ごとの worker の中で行い、`runGradeUnlocked` を共有するため `--worktree`・`--in-place` の両方で動く。`--parallel` ではその worker だけが再実行し、ほかの文書の評価は止めない。やり直しの前に `exec stop` を受けていれば、その文書は未完了のまま止まる。
  - 単体テスト: 崩れた出力の後に正しい出力でやり直して記録される、2 回とも崩れたら失敗、観点の誤りと agent の失敗はやり直さない、`--parallel` で他の文書を止めない、を足した。既存の「読み取れない出力で失敗する」テストを 2 回とも崩れる形に直した。
  - `docs/ja/specdojo/references/command-reference.md` の `grade run` のネイティブ経路の段落に、やり直しの条件・記録・回数を足した。
- 成果物: `cli:src/grade/apply.ts`、`cli:src/grade/run.ts`、`cli:tests/src/grade/run.test.ts`、`cli:tests/src/grade/run-parallel.test.ts`、`cli:docs/ja/specdojo/references/command-reference.md`。
- CHANGELOG に書く事項（文案。`CHANGELOG.md` は変えていない）:
  - `grade run` で agent の出力が読み取れなかった（`$analysis` の marker の誤りなど）とき、その文書だけを 1 回やり直すようにした。やり直したことと最初の崩れの 1 行はログと `run.json` の `retries` に残る。観点の誤りや agent の失敗・rate limit はやり直さない。
- 残課題: 作業 5（実際の agent で、崩れた出力のやり直しが起きることの確かめ）は人が行う。

## 6. 関連ドキュメント

- `cli:docs/ja/specdojo/references/command-reference.md`（`grade run` の説明）
