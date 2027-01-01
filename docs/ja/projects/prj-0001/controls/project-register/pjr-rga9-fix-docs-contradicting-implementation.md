---
specdojo:
  id: prj-0001:pjr-rga9-fix-docs-contradicting-implementation
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: PM
  registered_at: "2027-01-01T10:28:31Z"
  completed_at: "2027-01-01T12:41:21Z"
  conclusion: 実装・決定と食い違う記述を直し、要求と仕様の対応表を 81 件で作り直した。採点し直しは Fable のレビューと合わせて行う
  derived_from:
    - PJR-1HKX
---

# PJR-RGA9 実装と食い違う仕様の文書を直す

## 1. 概要

今回の文書作りの対象外だった文書に、今の実装や新しい文書と合わない記述が残っている。正しいほうにそろえる

## 2. 入力

- `bps-init-optional` と `cdfd-project-config`: provider を選ばないときの配置と、すでにある名簿への追記。実装と PJR-CFMZ の決定に合わせる
- `cxd-specdojo`・`ifx-index`・`ifx-cmd-git-cli`: 「SpecDojo は `gh` を起動しない」は誤りで、`wait-checks` と `guarded-push --wait-checks` が読み取りのために起動する
- `dct-business-model-br.yaml` の `br-routine-action-routing` の説明が、古い種類の名前のまま
- `bps-routine-register-schedule-cycle` の `S-02`: 複数の段を持つ Job は待つ
- `cbt-policy`: 文書サイトの案内先の確認は、npm の承認の前に行う
- `cbt-policy` の「段と関門」: `nfr-avl-001`（月間の稼働率）を月の終了後に測る記述が残る。PJR-Q4KD の 2 で使わないと決めた
- `sysd-cross-cutting-policy` の `scp-SEC-001` の例外と「例外」の章: 緊急権限を期限付きで認める記述が、緊急の例外を設けない決定（PJR-Q4KD の 7）と食い違う。status は変えない
- `bps-deprecation-process` の未決事項: `br-deprecation-route-selection` を未作成と書いているが、もうある
- `trc-requirements-to-specs`: `bac-*` から生成する文書。BAC-06・BAC-07 などが増えたため、決まった手順で生成し直す

## 3. 完了条件

- 入力の 1 件ごとに、両方の文書と実装（specdojo-cli の `src/`）を読んで正しいほうを確かめ、直してある。正しいとした根拠（ファイルか決定の ID）を対応結果に書いてある。
- 人の判断が要る食い違いは直さず、分けて対応結果に書いてある。
- 直した内容について、同じことを書いているほかの文書を検索し、同じ食い違いが残っていない。
- 対象の文書の `status` は変えていない。
- 採点し直しは、この項目の後にオーケストレーターが行う。

## 4. 作業内容

| No  | 作業                           | 担当 | 状態 | メモ                                                 |
| --- | ------------------------------ | ---- | ---- | ---------------------------------------------------- |
| 1   | 入力の食い違いを確かめて直す   | DEV  | done | 4 文書は着手の時点で直っていたため、照合だけを行った |
| 2   | 同じ記述をほかの文書で検索する | DEV  | done | 3 ファイルで見つけて直した                           |

## 5. 対応結果

### 5.1. 入力ごとの結果と根拠

| 対象                                           | 結果                                                                                                                                                                                                                                            | 正しいとした根拠                                                                                                 |
| ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `bps-init-optional`                            | 変更なし。先行の作業で実装に合わせてあり、食い違いは残っていない                                                                                                                                                                                | `cli:src/init/init.ts` の `placesAllProviders`、`cli:src/init/exec-settings.ts` の `writeExecSettings`、PJR-CFMZ |
| `cdfd-project-config`                          | `P-01-03` を、新しい初期化では provider なしでも起動し、全 provider の定義・名簿・実行既定値を置く形に直した。既にある名簿・実行既定値は、上書きせず不足分だけ足すと直した。段 1 の表、図、例外 `E-01-03`・`E-01-04` もそろえた                 | 同上                                                                                                             |
| `cxd-specdojo`・`ifx-index`・`ifx-cmd-git-cli` | 変更なし。3 文書とも、検査待ちのときだけ `gh` を読み取りで起動すると書いてある                                                                                                                                                                  | `cli:src/git/github-checks.ts`、`ifx-cmd-github-cli`                                                             |
| `dct-business-model-br.yaml`                   | 種類の名前を `job` / `specdojo` に直した                                                                                                                                                                                                        | `cli:src/routine/definition.ts` の `RoutineActionKind`、PJR-78MQ                                                 |
| `bps-routine-register-schedule-cycle`          | `S-02` に、複数の段（`task.steps`）を持つジョブは上限の時間まで待ち、超過したらスキップすると足した。超過は busy に数えないことも書いた                                                                                                         | `cli:src/exec/run/job-lock.ts`、`br-routine-action-routing` の `R-04`                                            |
| `cbt-policy`（案内先）                         | 案内先の確認を、公開後から npm の承認の前へ移し、通らなければ承認へ進まないとした                                                                                                                                                               | `cli:tools/release/publish.mjs` の段 8・9、`cli:CONTRIBUTING.md` の「npm への公開」                              |
| `cbt-policy`（稼働率）                         | 運用中に測る契約から `nfr-avl-001` を外した                                                                                                                                                                                                     | PJR-Q4KD の 2、`nfr-availability`                                                                                |
| `sysd-cross-cutting-policy`                    | `scp-SEC-001` の例外を「なし」とし、「例外」の章の緊急権限の記述も直した。守りを弱める変更は `PO` の承認を必須とした                                                                                                                            | PJR-Q4KD の 7、`br-agent-config-safety-boundary`                                                                 |
| `bps-deprecation-process`                      | 未作成とする未決事項を消した。入力・根拠の記録・受入観点にあった「未作成の間」の扱いも、実在するルールを使う形に直した                                                                                                                          | `br-deprecation-route-selection`                                                                                 |
| `trc-requirements-to-specs`                    | `specdojo trace specs` で生成し直し、要求は 79 件から 81 件になった（`bac-multi-project` の BAC-06 と `bac-deprecation` の BAC-07）。設定の生成元の版と、BAC-06 の対応の候補も更新した。`based_on` は、設定に書かれた例外の手順どおり空に戻した | `trc-requirements-to-specs.yaml`、`sf-index`                                                                     |

### 5.2. ほかの文書の検索

- `cdt-routine-action-kind`: ジョブは常に busy スキップすると書いていた。複数の段を持つ Job は待つと足した。
- `cdfd-exec-cycle` の `E-07-07`: 同じ理由で、複数の段を持つ Job は当たらないと足した。
- `dct-data-model-cdt.yaml`: 古い種類の名前が 2 か所にあり、直した。
- `gh`、稼働率、緊急の例外、案内先の確認は、製品の文書に同じ食い違いが残っていない。

対象の文書の `status` は変えていない。

### 5.3. 人の判断が要るもの・残課題

- `bps-init-optional` の `U-01`（選んだ provider の原本が足りないときに止めるか続けるか）は未決である。実装は続けるが、`cdfd-project-config` の `E-01-04` は止めると書く。決まるまで直さない。
- 可用性の成果物の説明に「稼働率」が残る（`dct-non-functional-requirements.yaml` の説明と完了条件、`dct-system-acceptance-criteria.yaml` の説明）。完了条件の変更は採点の基準を変えるため、直すかを `PM` が決める。
- `sysd-cross-cutting-policy`（5 か所）と `nfr-security-safety`（1 か所）は、すでにある `nfr-index`・`opd-*`・`opr-*` を未作成と書いている。入力にない食い違いのため直していない。別に起票する。
- 直した文書の採点し直しは、オーケストレーターが行う。

## 6. 関連ドキュメント

- [[prj-0001:pjr-q4kd-full-docs-open-decisions|PJR-Q4KD]]: 稼働率と緊急の例外の決定。
- [[prj-0001:pjr-cfmz-init-exec-all-providers|PJR-CFMZ]]: 初期化で全 provider の設定を置く決定。
- [[prj-0001:pjr-78mq-routine-action-kind-unification|PJR-78MQ]]: 定期処理の種類の統一。
- [[br-routine-action-routing|routine action の委譲先と実行制御の判定]]: 待つジョブと待たないジョブの区別。
