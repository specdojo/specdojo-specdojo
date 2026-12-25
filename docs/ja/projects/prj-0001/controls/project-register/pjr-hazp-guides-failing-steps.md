---
specdojo:
  id: prj-0001:pjr-hazp-guides-failing-steps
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
  registered_at: "2026-12-25T04:06:03Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-25T04:27:08Z"
  conclusion: 再開のコマンド・agent の名簿の例・Quick Start の前提・実行場所の条件を、実装に合わせて直した
  derived_from:
    - PJR-TZA8
  commit_type: docs
  commit_scope: guides
---

# PJR-HAZP ガイドの、案内どおりに操作すると失敗する説明を直す

## 1. 概要

再開のコマンド・agent の定義の例・Quick Start の前提・実行場所の条件の、実装と合わない説明を直す

## 2. 入力

- 利用者は不在の間も自律的に進めることを指示している。方針の判断が要らない直しは、オーケストレーターの判断で起票して進める。変更は `cli` の feature ブランチに入れる。
- 直した後の版を、前回の指摘を見せずに採点した結果（run は `regrade-1225-m1`）のうち、案内どおりに操作すると失敗する、または実装の動きと違うもの。文書の分割や言い直しの指摘は含めない。

- `exec-operation-guide.md`
  - F009: 登録簿の項目の再開のコマンドに `--worktree` が無い所がある。実装は worktree の指定が無い `--resume` をエラーにする。
  - F010: 失敗の対応表が `exec resume --task` と `exec release` だけを案内し、登録簿の項目で使うコマンドが無い。
- `exec-config-guide.md`
  - F001: `copilot` の member を `disabled: true` で定義すると書くが、`templates/init-agent-members.yaml` が作る member には `disabled` が無い。
  - F006: 「エージェントの定義」の最初の member の例に `mode`・`model`・`version` が無く、本書の opencode の `command_template` では起動できない。
  - F009: member の `effort` は起動のコマンドの展開に使われないのに、定義すれば効くように読める。
- `quick-start-guide.md`
  - F005: 個票を編集した後に commit せず `register close --commit` を流すと止まるが、commit する手順が無い。
  - F007・F008・F017: 4 章の前提の `exec-defaults.yaml` と agent の名簿は、対話式の `init` では作られない。`init --exec` などの作り方が、使う前の章に無い。
- `specdojo-overview-guide.md`
  - F001・F007: 登録簿の実行で runner が commit・統合するのは worktree で実行したときだけで、`in-place` では作業ツリーに残る。実行場所の条件が書かれていない。

## 3. 完了条件

- 「入力」の指摘を 1 件ずつ、本文・実装・正本の文書と照らし、当たる・一部だけ当たる・外れるのどれかを対応結果の表に書く。当たるものだけを直す。前回までの直しと逆向きの変更はしない。
- 直した所の説明・例・コマンドが、今の実装（`cli` の `src/`・schema・配布の原本）と正本の文書に合う。例は、書いたとおりに使って検証に通るかを、手元でできる範囲で確かめる。
- 次のものは直さず、選択肢とお勧めの案を付けて対応結果の「判断が要るもの」に書く: 事実や方針を新しく決めないと直せないもの、型の決まりを変えるもの、文書を分ける・移す提案、保護された設定や実装の変更が要るもの、既存の decision と食い違うもの。
- 言い直しや長い段落の指摘は、同じ決まりが食い違う・読み手が操作を誤るおそれがあるものだけを直す。直すときに条件や既定値を落とさない。
- 確定済み（`status: ready`）の文書は、意味を変えない直しだけにする。文書の `status`・実装・テスト・保護された設定・`CHANGELOG.md` は変えない。
- `docs/en` に対応する文書があるものは同じ内容に直し、`index stale-translations` で古い翻訳が 0 件になる。
- 対応結果の「CHANGELOG に書く事項」の小節に、利用者に見える変更の区分と文案を書く。
- 変えた範囲の整形・lint が通る。全件のテストは親の検証で、`docs:build` と採点は統合の後にオーケストレーターが確かめる。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                                                                |
| --- | -------------------------------------------- | ---- | ---- | ----------------------------------------------------------------------------------- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | 指摘 10 件を `src/`・schema・配布の原本と照らした                                   |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | done | ガイド 4 件の日英を直した。実装とテストは変えていない                               |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | 全件のテストは親の検証、`docs:build` と採点は統合の後にオーケストレーターが確かめる |

## 5. 対応結果

### 5.1. 指摘ごとの判定と直し

| 文書                         | 指摘             | 判定           | 照らしたもの                                                                                                                                           | 直し                                                                                                                            |
| ---------------------------- | ---------------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------- |
| `exec-operation-guide.md`    | F009             | 一部だけ当たる | `src/exec/run/register-command.ts`。`run.register_execution: worktree` の project では `--worktree` が無くても動き、既定の `in-place` ではエラーになる | 抜けていた 2 か所に `--worktree` を足した                                                                                       |
| `exec-operation-guide.md`    | F010             | 当たる         | `src/exec/register-resume.ts`・`src/exec/run/agent-pipeline.ts`・`src/exec/run/lifecycle-commands.ts`                                                  | 対応の列を schedule と register に分け、段ごとのコマンドを書いた。executor の `failed` は `--resume` で再開できないことも書いた |
| `exec-config-guide.md`       | F001             | 一部だけ当たる | `templates/init-agent-members.yaml` は `disabled` なし、`templates/copilot/agent-members-snippet.yaml` は `disabled: true`                             | 作り方ごとの初期の状態と、起動させないときの書き方に直した                                                                      |
| `exec-config-guide.md`       | F006             | 当たる         | `agent-members.schema.yaml` は `version` が必須。`resolveMemberCommand` は埋まらない変数があると止まる                                                 | 例に `version`・`model`・`mode` を足し、どの `command_template` で起動できるかを書いた。次の例にも `version` を足した           |
| `exec-config-guide.md`       | F009             | 当たる         | `src/exec/agent-config.ts` の変数の組み立ては member の `effort` を読まない                                                                            | 例から `effort` を外し、`command_params` に書くことと、member の値は起動に使わないことを書いた                                  |
| `quick-start-guide.md`       | F005             | 当たる         | `src/register/register.ts` の `assertCommitTargetsClean`                                                                                               | decision の close の前に、個票を commit する手順を足した                                                                        |
| `quick-start-guide.md`       | F007・F008・F017 | 一部だけ当たる | `src/init/init.ts`。`init --exec` の説明は 1.1 にあるが、使う章の前提には無く、4 章は「初期化で作られた設定」と書いていた                              | 4 章の前提に作るコマンドと commit を書き、5.2 と 5.5 の前提からそこを参照した                                                   |
| `specdojo-overview-guide.md` | F001・F007       | 当たる         | `resolveRegisterWorktree`・`templates/init-exec-defaults.yaml`                                                                                         | 流れの説明・表・表の後の説明に、commit と統合は worktree の実行だけであることと、実行場所の選び方を書いた                       |

`docs/en` の 4 件も同じ内容に直し、`translated_from` の `source_hash` を更新した。

### 5.2. 検証

- `index stale-translations`: 古い翻訳は 0 件（467 件すべて最新）。
- 名簿の例 2 つを書いたとおりのファイルにし、`agent-members.schema.yaml` の検査で `valid` を確かめた。
- 変えた 8 件の Prettier と markdownlint が通った。
- `init --exec` と `register close --commit` は、一時のリポジトリの作成が executor の権限で許されず、実際には流していない。実装を読んで確かめた。

### 5.3. 判断が要るもの

- `agent-members.schema.yaml` の `effort` の説明は「provider が対応していれば渡す」と書くが、実装は渡さない。用語集 `gl-setup.yaml` の `tm-agent-effort` もこの項目を出典にしている。schema か実装の変更が要るため直していない。
  - 案 A（お勧め）: schema の説明を「起動には使わない。`command_params` に書く」と改め、用語集の出典を `command_params` に替える。設定の場所が 1 つのまま保てる。
  - 案 B: member の `effort` を `{effort}` に展開する。`by_proficiency`・`by_nickname` との優先の順を決める必要がある。
  - 案 C: schema から `effort` を外す。既に書いている名簿が検証で落ちる。

### 5.4. CHANGELOG に書く事項

- 区分: 変更
- 文案: exec 運用・exec 設定・Quick Start・全体概要の各ガイドで、案内どおりに操作すると失敗する説明を直しました。登録簿の項目の再開のコマンド、agent の名簿の例、agent の設定を作る手順、commit と統合を行う実行場所の条件が対象です（PJR-HAZP）。

## 6. 関連ドキュメント

- 元の採点の項目: [[prj-0001:pjr-tza8-regrade-changed-deliverables]]
