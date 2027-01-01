---
specdojo:
  id: prj-0001:pjr-x3nk-reflect-decisions-tests-and-business
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: PM
  registered_at: "2027-01-01T11:36:58Z"
  completed_at: "2027-01-01T12:23:14Z"
  conclusion: 決定 5〜9 をテスト仕様・業務仕様・業務受入条件へ反映した。見つかった食い違いは PJR-RGA9 で直す
  derived_from:
    - PJR-Q4KD
---

# PJR-X3NK 決まったテストと業務の方針を、関係する文書へ反映する

## 1. 概要

PJR-Q4KD の 5〜9 を、テスト仕様・業務仕様・業務受入条件の文書へ反映し、決まった点の未決の印を消す

## 2. 入力

- PJR-Q4KD の「入力」の表の 5・6・7・8・9。indie が 2027-01-01 にお勧めどおりと決めた
- 対象: `cbt-*`・`bac-*`・`bps-init-*`・`br-agent-config-safety-boundary`・`br-deprecation-route-selection`・`stsd-register-entry`・`stsd-deliverable`（プロダクト文書）。決定に触れていない文書は変えない

## 3. 完了条件

- PJR-Q4KD の 5・6・7・8・9 に当たる未決の印（`_UNDECIDED_`・`_ASSUMPTION_`・`_TODO_`）が、対象の文書から消え、決めた内容と PJR-Q4KD への参照に置き換わっている。
- 決まっていない点の印は残し、値を作っていない。残した印の一覧（文書と論点）を対応結果に書いてある。
- 同じ決定について、対象の文書どうしが食い違わない。
- 2 件目以降のプロジェクトの追加を受ける業務の流れが決まった場所に書いてあり、`bac-multi-project` の範囲と受入条件がそれに合っている。
- 対象の文書の `status` は変えていない。
- `catalog validate` と lint は親の検証で確かめる。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ                                            |
| --- | -------------------------------------- | ---- | ---- | ----------------------------------------------- |
| 1   | 対象の文書の印を洗い出し、決定に当てる | DEV  | done | 印を検索し、5〜9 に当たるものと残すものに分けた |
| 2   | 反映し、文書どうしの食い違いを確かめる | DEV  | done | 21 文書へ反映し、差分と印を見直した             |

## 5. 対応結果

### 5.1. 決定ごとの反映

| 決定 | 反映した内容                                                                                                                                                  | 反映先                                                                                                                                                        |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 5    | テストの 5 段と関門は 0.24.0 は記録だけ、0.25.0 から公開の条件にする。人が行うテストの記録は登録簿の個票に残す                                                | `cbt-policy`・`cbt-contracts`・`cbt-smoke`・`cbt-test-code`・`cbt-consistency`                                                                                |
| 6    | 2 件目以降は、初期化と別の「プロジェクトの追加」とする。流れの正本は `bps-init-required` の「プロジェクトの追加」で、受入条件は `bac-multi-project` の BAC-06 | `bps-init-required`・`bac-init`・`bac-multi-project`・`cdfd-project-config`                                                                                   |
| 7    | 緊急の例外は設けない。守りを弱める変更は禁止せず、`PO` の承認を必須にする                                                                                     | `br-agent-config-safety-boundary`・`bac-agent-config-operation`・`bps-config-change-evaluation`・`bps-config-change-proposal-approval`・`cdfd-project-config` |
| 8    | 承認・証跡・理由は CLI で強制せず、人の確認で足りる。終端の理由だけは必須                                                                                     | `stsd-register-entry`・`bac-register-lifecycle`・`cdfd-register`                                                                                              |
| 9    | 下書きは後継なしで消してよい。吸収は吸収先を後継として記録する                                                                                                | `br-deprecation-route-selection`・`stsd-deliverable`・`bac-deprecation`・`bps-deprecation-process`・`cdfd-deprecation`                                        |

`cdfd-*` の 3 文書と、`bps-config-change-*`・`bps-deprecation-process` は「入力」の対象に名前がないが、同じ論点を未決と書いていたため、食い違いを残さないよう該当する箇所だけを直した。`status` はどの文書も変えていない。

### 5.2. 残した印

どれも決定 5〜9 では決まらない論点で、値は作っていない。

| 文書                                                                  | 残した論点                                                                                                                                                                                                               |
| --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `cbt-policy`                                                          | 人が契約を確かめる担当、`nfr-sec-004` の例外の期限、例外を認める範囲、外部 CLI の更新後の確認、Git・GitHub CLI の未決、草案の対応付け、合格記録の引き継ぎ、CI のレポートの形式、`test:agent` と WSL の扱い、探索的テスト |
| `cbt-contracts`                                                       | 母集団の仕分け、`nfr-sec-004` の例外の期限、Git・GitHub CLI の上限と認証、evidence の `OD-01`〜`OD-04` とその担当、provider の失敗の起こし方                                                                             |
| `cbt-smoke`                                                           | 所要時間の上限、公開時の環境と手順、更新・文書用パッケージを含めるか、文書サイトの契約、公開物の同一性の照合                                                                                                             |
| `cbt-test-code`                                                       | 代役の応答の例の形式、CLI の版の範囲、CI の成果物の保存期間                                                                                                                                                              |
| `cbt-consistency`                                                     | 妥当性・両立性・互換を破る変更の判断担当、相手の約束の比較元、先行成果物で保留している契約                                                                                                                               |
| `bac-init`                                                            | 確認の分担、定義の不足で止まる処理の有無、受入の試行                                                                                                                                                                     |
| `bac-multi-project`                                                   | `main` への昇格の業務条件、業務側の確認者と合意者、設計で満たせるかの確認                                                                                                                                                |
| `bac-agent-config-operation`                                          | 確認の分担、守りを弱める変更のほかの承認ロール、まとめて反映する指定の扱い、既定の検証                                                                                                                                   |
| `bac-register-lifecycle`                                              | ID が重複したときに移す側                                                                                                                                                                                                |
| `bac-deprecation`                                                     | `deprecated` でない文書の保管、下書きを消すときのカタログのエントリと参照元、別リポジトリの文書の保管、カタログ更新の失敗時の戻し、現行文書の探索から外れることの確認                                                    |
| `bac-catalog-planning`                                                | 確認の分担、雛形作成の配置領域、event の形式違反の復旧、データ辞書との照合、受入の試行（変更なし）                                                                                                                       |
| `bac-task-execution`                                                  | 確認の分担、追跡しない実行の着手条件、範囲指定の業務イベント、設計との対応、受入の試行（変更なし）                                                                                                                       |
| `bac-task-completion`                                                 | 代表試行、「一部不足」の条件、権限を確認できないときの引き継ぎ（変更なし）                                                                                                                                               |
| `bac-reporting`                                                       | 確認の経路と記録、入力の時点の固定、集計の表示、会議結果の取り込み、公開範囲、費用の粒度、定期起動（変更なし）                                                                                                           |
| `bac-derived-content`                                                 | 閲覧の証跡、登録簿と新しいディレクトリの監視、要求が重なる場合、「型」の列の更新（変更なし）                                                                                                                             |
| `bac-routine`                                                         | 確認の分担、起動の主体、残った job run の確定、受入の試行（変更なし）                                                                                                                                                    |
| `bps-init-optional`                                                   | `U-01`（不足したときに止めるか続けるか）（変更なし）                                                                                                                                                                     |
| `br-agent-config-safety-boundary`                                     | 守りを弱める変更のほかの承認ロール                                                                                                                                                                                       |
| `br-deprecation-route-selection`                                      | 下書きを消すときのカタログのエントリと参照元、内容の改訂と再定義を分ける基準                                                                                                                                             |
| `stsd-register-entry`                                                 | `M-01`（業務図にない操作の採否）                                                                                                                                                                                         |
| `stsd-deliverable`                                                    | 業務データ辞書、状態変更の検証の要否、降格・復帰・読み替えの規則                                                                                                                                                         |
| `bps-config-change-evaluation`・`bps-config-change-proposal-approval` | 守りを弱める変更のほかの承認ロール、変更要求と承認の記録の場所、境界の確かめを独立の段にするか                                                                                                                           |
| `bps-deprecation-process`                                             | 判断の担当の不一致、経路選択の規則を未作成とする記述、反映を確かめる仕組み                                                                                                                                               |
| `cdfd-project-config`                                                 | 「プロジェクトの追加」のプロセス ID と図への載せ方、守りを弱める変更のほかの承認ロール、検証の失敗時の戻し                                                                                                               |
| `cdfd-register`                                                       | type 別の終了先を記録時に制限するか                                                                                                                                                                                      |
| `cdfd-deprecation`                                                    | 廃止でない文書の移動、カタログ更新の失敗時の戻し                                                                                                                                                                         |

### 5.3. 残課題

どれも登録簿には未起票で、起票は `PM` が判断する。

- [[trc-requirements-to-specs]] は `bac-*` から生成する文書で、手で直さない。BAC-06・BAC-07 を足し、`bac-deprecation` の BAC-02 の題名を変えたため、統合の後に生成し直す（79 件から 81 件になる見込み）。
- [[sysd-cross-cutting-policy]]（`ready`）には、緊急権限を期限付きで認める記述が残り、決定 7 と食い違う。対象外のため直していない。
- 終端の理由は必須と決まったが、CLI が欠落を拒むのは `note` の close だけである。今は人の確認で補う記述にした。
- 0.25.0 までに、公開の手順（`CONTRIBUTING.md`・`tools/release/publish.mjs`）を 5 段の関門に合わせる必要がある。
- `id-and-file-naming-standard` は経路B に新しい ID を前提とし、既存の文書への吸収を書いていない。

## 6. 関連ドキュメント

- 決定: [[prj-0001:pjr-q4kd-full-docs-open-decisions|PJR-Q4KD]]
- テスト: [[cbt-policy]]・[[cbt-contracts]]・[[cbt-smoke]]・[[cbt-test-code]]・[[cbt-consistency]]
- プロジェクトの追加: [[bps-init-required]]・[[bac-init]]・[[bac-multi-project]]・[[cdfd-project-config]]
- 守りの境界: [[br-agent-config-safety-boundary]]・[[bac-agent-config-operation]]・[[bps-config-change-evaluation]]・[[bps-config-change-proposal-approval]]
- 登録項目: [[stsd-register-entry]]・[[bac-register-lifecycle]]・[[cdfd-register]]
- 文書の廃止: [[br-deprecation-route-selection]]・[[stsd-deliverable]]・[[bac-deprecation]]・[[bps-deprecation-process]]・[[cdfd-deprecation]]
