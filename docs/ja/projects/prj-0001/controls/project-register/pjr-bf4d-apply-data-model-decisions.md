---
specdojo:
  id: prj-0001:pjr-bf4d-apply-data-model-decisions
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2027-01-02T04:14:19Z"
  completed_at: "2027-01-02T04:53:38Z"
  conclusion: データモデル・判定・ガイドの 14 文書に、9 点の決定を反映した
  derived_from:
    - PJR-69MN
---

# PJR-BF4D データモデルの決定と、review の止まる理由の順を文書に反映する

## 1. 概要

indie が決めた 9 点のうち、文書に関わるものをデータモデルの文書・br-review-verdict・review-guide に反映する

## 2. 入力

- 決定: PJR-69MN の 1・2・4・5・6
- 起票した論点: PJR-5XVR（派生情報と報告の識別）、PJR-0CJZ（図に無い操作）
- PJR-QK63 の F-04・F-05・F-09・F-10 と、PJR-4CHX の J-01・J-02 の反映が残っている
- br-review-verdict は `ready` の文書。決定に基づく直しなので変えてよい。status は変えない

## 3. 完了条件

- `stsd-deliverable` と `stsd-register-entry` が、個票の `status` を登録簿のコマンドが変えることを正規の動きとして書き、基準を `pjr-rulebook` の「個票 status の遷移基準」に置いている。再開しても戻さないことも書いてある。この点の未決の印は無い。
- 親に属する行の `key_fields` に親のキーが入り、概念クラス図の仮定の印が外れ、両者が合っている（`bdd-derived-view`・`bdd-exec-evidence`・`bdd-routine-definition`・`ccd-sharing`・`ccd-task-execution`）。同じ形のほかの辞書も確かめてある。
- `ccd-sharing`・`bdd-report-record`・`stsd-register-entry` の「起票する」とした論点に、PJR-5XVR・PJR-0CJZ の参照があり、`ready` にしても自分の記述に反しない。
- `br-review-verdict` と `review-guide`（日本語・英語）の、対象が変わったときの説明が、決めた順と `src/exec/review-completion.ts`・`br-execution-result-judgment` に合っている。英語版の `source_hash` がそろっている。
- 変えた文書と理由の表が対応結果にある。型・文書の `status`・schema・実装は変えていない。検査は親の検証で確かめる。

## 4. 作業内容

| No  | 作業                           | 担当 | 状態 | メモ                                                                                               |
| --- | ------------------------------ | ---- | ---- | -------------------------------------------------------------------------------------------------- |
| 1   | 決定を反映する                 | DEV  | done | 決定 1・2・4・6 を、業務の 12 文書と日英の `review-guide` に反映した。決定 5 は反映済みだった      |
| 2   | 関わる文書の食い違いを確かめる | DEV  | done | 16 の辞書のキーと、review の順を書く文書を確かめ、`bdd` 2 件と `bdd-register-entry` を足して直した |

## 5. 対応結果

### 5.1. 変えた文書と理由

すべて `cli` リポジトリの文書である。

| 文書                           | 変えたこと                                                                                                                  | 理由（PJR-69MN の決定） |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| `stsd-deliverable`             | 個票の `status` をコマンドが変えることを正規の動きとし、基準を `pjr-rulebook` に置いた。未決の行を消した                    | 1                       |
| `stsd-register-entry`          | 同上。`M-01` に PJR-0CJZ を付け、「起票は未設定」の記述を、決める人と時機に直した                                           | 1・4                    |
| `bdd-register-entry`           | 文書成熟度の「今の実装では」「当面の扱い」を、正規の動きに直した                                                            | 1                       |
| `bdd-derived-view`             | 登録簿一覧行のキーを `path`・`id` にした                                                                                    | 2                       |
| `bdd-exec-evidence`            | 段の実行記録・検証結果・リポジトリ統合結果のキーに、親の `task_id`・`run_id` を足した。検証結果は `source`・`repo` も足した | 2                       |
| `bdd-routine-definition`       | 委任処理の段のキーを、`kind` から `routine_id`・`index` にした                                                              | 2                       |
| `bdd-schedule-track`           | 計画タスク・マイルストーンのキーに `project_id` を足し、`ccd-project-planning` の図と合わせた                               | 2（同じ形の辞書）       |
| `bdd-operations-config`        | 人間メンバーに `project_id`、共通実行設定の中の 3 つ（承認・実行基盤別・難易度別）に `file_path` を足した                   | 2（同じ形の辞書）       |
| `bdd-report-record`            | リスク課題事項の仮定に、PJR-5XVR と決める人・時機を書いた                                                                   | 4                       |
| `ccd-sharing`                  | 未解決事項に PJR-5XVR と時機を書き、登録簿一覧行のキーの行を消した                                                          | 2・4                    |
| `ccd-task-execution`           | 検証結果と委任処理の段のキーの仮定を外し、未解決事項の 2 行を消した                                                         | 2                       |
| `br-review-verdict`            | 「runner の確認と書き換え」の節と判定例 15〜18 を足し、`E-03` の「対象の変更は常に `R-01`」を直した                         | 6                       |
| `review-guide`（日本語・英語） | 対象の照合の節に、止まる理由を調べる順と、型の整備での動きを書いた。英語版の `source_hash` を更新した                       | 6                       |

### 5.2. 確かめたこと

- 決定 5: 待ち時間の超過は `bdd-routine-definition` に、統合先の既定の違いは `bdd-project-config` と `bdd-worktree-branch` にすでに書いてある。
- ほかの辞書のキー: 残る辞書には、親のキーが欠けた行は無い。実行タスクや計算結果の `task_id`・`id` は、`ccd-task-execution` が一つの project の中で識別すると書いているため変えていない。
- review の順: `src/exec/review-completion.ts`、`src/exec/run/schedule-task.ts`、`src/exec/run/in-place.ts` と照らした。review の担当が選ぶ順（`R-01` が先）は review plan の共通規約と同じなので変えず、runner が記録の後に調べる順を分けて書いた。
- 型・文書の `status`・schema・実装は変えていない。

### 5.3. 申し送り

- 検証結果のキーは、executor が同じコマンドを重ねて申告した行を区別しない。実装が重複を除かないためで、辞書にそのまま書いた。
- lint・schema・テストは、親の検証で確かめる。

### 確かめ（specdojo-orchestrator、2027-01-02）

- 14 文書の差分を読み、PJR-69MN の 1・2・4・5・6 が反映され、論点に PJR-5XVR・PJR-0CJZ の参照が付いたことを確かめた。文書の `status` は変わっていない。
- 最初の一覧に無い 2 つの辞書（計画・運用設定）も、同じ規則で直っている。
- `ready` にしてよいかは、Fable の見直しの後に indie に聞く。

## 6. 関連ドキュメント

- 根拠: [[prj-0001:pjr-69mn-data-model-and-follow-up-decisions|PJR-69MN]]、[[prj-0001:pjr-qk63-fable-review-data-model-2|PJR-QK63]]、[[prj-0001:pjr-4chx-fable-review-data-model-1|PJR-4CHX]]、[[prj-0001:pjr-tqsn-in-place-stop-reason-order|PJR-TQSN]]
- 残る論点: [[prj-0001:pjr-5xvr-derived-and-report-identity|PJR-5XVR]]、[[prj-0001:pjr-0cjz-register-transitions-outside-diagram|PJR-0CJZ]]
