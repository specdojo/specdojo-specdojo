---
specdojo:
  id: prj-0001:pjr-k0e2-regrade-1224-fix-b
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: DEV
  registered_at: "2026-12-23T22:50:50Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-24T00:11:34Z"
  conclusion: 16 文書の major 65 件を仕分け、当たっているものを 14 文書で直した。採点のし直しは PJR-TZA8 で流す。判断が要る 9 件は選択肢を付けて残した
  derived_from:
    - PJR-TZA8
---

# PJR-K0E2 再採点で見つかった当たっている指摘を直す（画面・機能・用語集・外部連携・システム設計）

## 1. 概要

2026-12-24 の再採点で要修正になった文書の重い指摘を本文と照らし、当たっているものだけを直す

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。親の項目は PJR-TZA8 で、2026-12-24 の採点の結果を使う。採点はオーケストレーターが流すので、executor は流さない。

- 対象の文書は次のとおりである。
  - `cli:docs/ja/product/010-business-specs/040-user-interface-model/bds-progress-report.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/bds-progress-report.yaml`）
  - `cli:docs/ja/product/010-business-specs/040-user-interface-model/clis-exec-commands.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/clis-exec-commands.yaml`）
  - `cli:docs/ja/product/010-business-specs/040-user-interface-model/uis-open-document-by-id.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/uis-open-document-by-id.yaml`）
  - `cli:docs/ja/product/010-business-specs/050-system-functions/sf-index.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/sf-index.yaml`）
  - `cli:docs/ja/product/010-business-specs/050-system-functions/sf-task-execution.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/sf-task-execution.yaml`）
  - `cli:docs/ja/product/010-business-specs/060-glossary/gl-common.yaml`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/gl-common.yaml`）
  - `cli:docs/ja/product/010-business-specs/060-glossary/gl-execution.yaml`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/gl-execution.yaml`）
  - `cli:docs/ja/product/010-business-specs/060-glossary/gl-planning.yaml`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/gl-planning.yaml`）
  - `cli:docs/ja/product/010-business-specs/060-glossary/gl-quality.yaml`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/gl-quality.yaml`）
  - `cli:docs/ja/product/020-external-interface-specs/ifx-cmd-ai-provider-cli.yaml`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/ifx-cmd-ai-provider-cli.yaml`）
  - `cli:docs/ja/product/020-external-interface-specs/ifx-cmd-github-cli.yaml`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/ifx-cmd-github-cli.yaml`）
  - `cli:docs/ja/product/020-external-interface-specs/ifx-file-agent-evidence.yaml`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/ifx-file-agent-evidence.yaml`）
  - `cli:docs/ja/product/040-system-design/sysd-antigravity-agent-settings.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/sysd-antigravity-agent-settings.yaml`）
  - `cli:docs/ja/product/040-system-design/sysd-critical-flows.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/sysd-critical-flows.yaml`）
  - `cli:docs/ja/product/040-system-design/sysd-index.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/sysd-index.yaml`）
  - `cli:docs/ja/product/050-business-acceptance-criteria/bac-task-completion.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/bac-task-completion.yaml`）
- 各文書の採点結果にある major の指摘を 1 件ずつ、本文と関係する文書・コードに照らし、「当たっている」「当たっていない」「事実を新しく決めないと直せない」に分けてある。minor は、当たっていて同じ箇所の直しで済むものだけを扱う。
- 当たっている指摘だけを直してある。コードと文書が食い違うときは、今のコードの動きに文書を合わせ、コードは変えない。コードの側が誤っていると思われるものは、直さずに一覧にする。
- 確定済み（`status: ready`）の文書の決まりの意味を変える直しと、事実を新しく決める直しは、変えずに一覧にし、選択肢とお勧めを書く。
- 点数を上げるためだけの言い回しの追加や、文書の量を増やすだけの直しはしない。
- 指摘ごとの仕分け・直した箇所・直さない理由が、対応結果の表にある。
- ID・`depends_on`・リンク・用語集の訳語を変えない。`docs/en/` に対になる英語版がある文書は、英語版も同じ意味に直し、`translated_from` を更新する。
- 整形・lint が通る。流せない検査は親の検証とオーケストレーターに任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。全件のテストと `docs:build` も validations に載せない。
- `CHANGELOG.md` と保護された設定は変えない。一時ファイルを残さない（消せなかったものは、パスを申し送りに書けばよい）。

## 4. 作業内容

| No  | 作業                                                                   | 担当               | 状態 | メモ                                                                                                        |
| --- | ---------------------------------------------------------------------- | ------------------ | ---- | ----------------------------------------------------------------------------------------------------------- |
| 1   | 16 文書の major の指摘を、本文・関係する文書・コードと照らして仕分ける | DEV                | done | 65 件。仕分けは「対応結果」の表のとおり                                                                     |
| 2   | 当たっている指摘を直す                                                 | DEV                | done | 14 文書を直した。`bds-progress-report` と `sysd-antigravity-agent-settings` は変えていない                  |
| 3   | 決めることが要る指摘と、コード側の誤りの候補を一覧にする               | DEV                | done | 「決めることが要る項目」と「コード側の確認候補」                                                            |
| 4   | 直した文書を採点し直す                                                 | オーケストレーター | done | 採点は cli の develop の版を見るため、i18n ブランチの取り込みの後に PJR-TZA8 で流す（ここでは流していない） |

## 5. 対応結果

16 文書の major の指摘 65 件を照合し、14 文書を直した。対になる英語版（`cli:docs/en/product/`）はないため、英語版の直しはない。

仕分けの記号は次のとおり。「当」は当たっている、「否」は当たっていない、「決」は事実か決まりを新しく決めないと直せない。

### 5.1. 指摘ごとの仕分け

| 文書                              | 指摘                               | 仕分け | 直した箇所、または直さない理由                                                                                                                           |
| --------------------------------- | ---------------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `bds-progress-report`             | F004                               | 決     | 判断点が完了済みのタスクを指すのは事実。新しい期限と起票が要る（決定 1）                                                                                 |
| `bds-progress-report`             | F010                               | 決     | 起票の時点が `pr-rulebook` と違うのは事実。確定済みの決まりの意味が変わる（決定 2）                                                                      |
| `bds-progress-report`             | F011                               | 決     | 期間の境界が `pr-rulebook` と違うのは事実。確定済みの決まりの意味が変わる（決定 3）                                                                      |
| `clis-exec-commands`              | F003・F013・F015                   | 当     | 操作の流れとコマンドの表に `exec queue`・`exec watch`・`exec stop` を足した。終了コードの表に 76・124・75 と予約の列の停止を足した                       |
| `uis-open-document-by-id`         | F001・F003・F007・F009・F011・F013 | 当     | 索引の値の `<repo>:<path>` の形、リポジトリの場所の決め方、場所を決められないときの警告を、表示項目・操作・遷移・バリデーション・エラーの表に足した      |
| `sf-index`                        | F004                               | 当     | `Q-05` の未割り当てのコマンドに `orchestrator attach` を足した。機能への割り当ては `Q-05` で決める                                                       |
| `sf-index`                        | F009・F010                         | 決     | `Q-02` として既に示してある判断待ちで、本文に誤りはない（決定 4）                                                                                        |
| `sf-task-execution`               | F006・F008・F009                   | 当     | 「未作成」としていた BPS と `ifx-cmd-ai-provider-cli` をリンクに直し、契約の正本を示した                                                                 |
| `sf-task-execution`               | F010・F011・F017                   | 当     | 証跡と段の状態の正本（schema と `ifx-file-agent-evidence`）を示し、未決は版を上げるときの互換性だけにした                                                |
| `sf-task-execution`               | F016                               | 当     | 文書の検査の記述を削った。受入条件の表は判断に要るため残した                                                                                             |
| `sf-task-execution`               | F004・F019                         | 当     | 未決事項を今の状態に合わせた。詳細ステップ ID の対応と受入値は決定が要る（決定 5）                                                                       |
| `gl-common`                       | F001・F003・F008                   | 当     | `trial` の定義を、複数の agent による比較試行とその記録に直した                                                                                          |
| `gl-execution`                    | F001                               | 否     | `exec queue` は「予約の列」（`tm-execution-queue`）として収録済み                                                                                        |
| `gl-execution`                    | F002・F008                         | 当     | lock で skip した回を 24 回まで流し直すことと、流し直さない場合に直した                                                                                  |
| `gl-execution`                    | F003                               | 当     | `task.steps` と、`partial_exit_code` が `task.command` の場合だけであることを足した                                                                      |
| `gl-execution`                    | F007                               | 当     | 上の F002・F003 の直しで解消した。`exec queue` の欠落の部分は当たっていない                                                                              |
| `gl-planning`                     | F001・F003・F006                   | 当     | 実装エビデンス参照を `retrofit` 以外の edit でも読むことを、定義と補足に反映した                                                                         |
| `gl-quality`                      | F005・F007                         | 当     | 6 つの判定に `verdict` の値を添えた                                                                                                                      |
| `ifx-cmd-ai-provider-cli`         | F004・F008・F010・F011・F012       | 当     | 接続失敗は待機せず、代替 agent があれば 1 回だけ切り替え、なければ失敗で止まることを明記した。待機と再パスは利用制限だけに絞った                         |
| `ifx-cmd-ai-provider-cli`         | F005                               | 否     | 本書はコードと一致する。食い違いは `ifx-index` の側にある（決定 6）                                                                                      |
| `ifx-cmd-github-cli`              | F007                               | 当     | 許す主体と範囲を `authentication.secret_source` にまとめ、ほかの言い直しを削った                                                                         |
| `ifx-file-agent-evidence`         | F002                               | 当     | 置き場所を `<run-dir>` とし、run ID からの決まり方を書いた                                                                                               |
| `ifx-file-agent-evidence`         | F005・F012                         | 当     | 証跡の欠落・不正時の回復を、register（停止し、`--force-restart` でやり直す）と schedule（reporter 段からの再開では executor から自動でやり直す）に分けた |
| `ifx-file-agent-evidence`         | F010                               | 当     | 上の 2 つの直しで解消した                                                                                                                                |
| `sysd-antigravity-agent-settings` | F022                               | 決     | 設定の結合か置換かは、実機で確かめないと書けない（決定 7）                                                                                               |
| `sysd-critical-flows`             | F008                               | 当     | 文書の検査の記述と、概要の言い直しを削った。検知・受入・留保の表はフローごとの判断に要るため残した。比率は上限を超えたままの可能性がある                 |
| `sysd-index`                      | F005・F006・F007・F020             | 当     | `ifd-specdojo` と `ifx-index` を整備済みに直した                                                                                                         |
| `sysd-index`                      | F013・F018・F024                   | 当     | 移行処理の正本を `src/migrations/` に直し、検証の対象を足した                                                                                            |
| `sysd-index`                      | F014                               | 当     | パスの基準になるリポジトリを示した。VS Code 拡張は別リポジトリに直した                                                                                   |
| `bac-task-completion`             | F009・F011・F014・F016             | 当     | 実装の列を、処理を実際に持つファイルに直した。BAC-04 と BAC-07 は、コードで確かめた範囲だけを確認済みにした                                              |
| `bac-task-completion`             | F017                               | 当     | 「28 観点すべて」を「評価対象に適用される全観点」に直した                                                                                                |
| `bac-task-completion`             | F019                               | 決     | 指摘は当たっているが、確定済みの受入条件を増やす（決定 8）                                                                                               |
| `bac-task-completion`             | F003                               | 決     | 留保の追跡先が完了済みなのは事実。新しい起票が要る（決定 9）                                                                                             |

minor は、同じ箇所の直しで済むものだけを直した。

- `uis-open-document-by-id`: 索引のファイルを消したときの動き。
- `sysd-index`: 配布物のパス、`status` の記述、文書のサイトの公開手順への導線。

### 5.2. 決めることが要る項目

| No  | 対象                                                                       | 選択肢                                                               | お勧め                                                                                        |
| --- | -------------------------------------------------------------------------- | -------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| 1   | `bds-progress-report` の未整備事項の期限と追跡先                           | 定期起動を有効にする前を期限にして起票する／留保のまま本書だけで持つ | 前者。「登録簿で追跡」とある項目を起票し、ID を本書へ書く                                     |
| 2   | `bds-progress-report` のリスク・課題を起票する時点                         | 報告を書く前に起票する／2 回持ち越してから起票する                   | 前者。`pr-rulebook` に合わせる                                                                |
| 3   | `bds-progress-report` の対象期間の境界                                     | rulebook に時刻で区切る書き方を足す／本書を日付の区切りに直す        | 前者。金曜 17 時の区切りを保てる                                                              |
| 4   | `sf-index` の対話型起動の BPS（`Q-02`）                                    | BPS を作る／BPS の対象外と記録する                                   | 後者。対話の判断は人と外部 agent の責務である。追跡先の PJR-RHY2 は完了済みのため、付け替える |
| 5   | `sf-task-execution` の詳細ステップ ID の対応、資源制約の受入値、版の互換性 | 確定の前に決める／留保を明示して確定する                             | 詳細ステップ ID は確定の前に PJR-2GD6 で照合する。残り 2 つは個票を起票して追う               |
| 6   | `ifx-index` の「出力欠落を完了扱いにしない」という記述                     | `ifx-index` をコードに合わせる／コードを変える                       | 前者。報告タグの欠落だけでは未完了とせず、プロセスの結果と親検証で決める、と書く              |
| 7   | `sysd-antigravity-agent-settings` の `--settings` の結合か置換か           | 人が実機で確かめる／仮定のまま残す                                   | 前者。結果で `_ASSUMPTION_` を置き換える                                                      |
| 8   | `bac-task-completion` の BAC-01 に完了条件ごとの判定を加えるか             | 期待結果と判定方法に加える／加えない                                 | 前者。成果物評価の BPS が必須の出力としている                                                 |
| 9   | `bac-task-completion` の留保 3 件の追跡先                                  | 1 件の個票にまとめて起票する／3 件に分ける                           | 前者。PJR-TN43 と PJR-W63Q は完了済みである                                                   |

### 5.3. コード側の確認候補

コードは変えていない。どちらも `ifx-file-agent-evidence` の未決事項（OD-01・OD-03）にある。

- register の再開を拒むときの表示が理由だけで、対象のパス・失敗の種類・回復のコマンドを含まない（`cli:src/exec/register-resume.ts`）。
- 証跡の読み込みが `changes`・`validations`・`final_message` の欠落を検知しない（`cli:src/exec/pipeline-state.ts`）。

### 5.4. 残課題

- 直した文書の採点のやり直しは、オーケストレーターが流す。
- `ifx-file-agent-evidence` の未決事項の追跡先 PJR-TN43 は完了済みのため、付け替えが要る。
- 成果物カタログの `bac-task-completion` の `evidence_refs` は `cli:src/grade/grade.ts` などを指したままである。本書に合わせて見直す。

## 6. 関連ドキュメント

- [[bds-progress-report]]
- [[clis-exec-commands]]
- [[uis-open-document-by-id]]
- [[sf-index]]
- [[sf-task-execution]]
- [[gl-common]]
- [[gl-execution]]
- [[gl-planning]]
- [[gl-quality]]
- [[ifx-cmd-ai-provider-cli]]
- [[ifx-cmd-github-cli]]
- [[ifx-file-agent-evidence]]
- [[ifx-index]]
- [[sysd-antigravity-agent-settings]]
- [[sysd-critical-flows]]
- [[sysd-index]]
- [[bac-task-completion]]
