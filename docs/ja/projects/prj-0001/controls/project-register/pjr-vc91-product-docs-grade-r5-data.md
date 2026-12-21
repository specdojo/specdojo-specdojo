---
specdojo:
  id: prj-0001:pjr-vc91-product-docs-grade-r5-data
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-21T22:58:05Z"
  due_on: "2026-12-26"
  completed_at: "2026-12-21T23:51:46Z"
  conclusion: データと業務の 8 文書で、採点の重い指摘を実装と照らして分け、当たっているものを直した。
  derived_from:
    - PJR-H8HW
---

# PJR-VC91 製品の文書の採点の指摘を直す（データと業務の 8 件）

## 1. 概要

採点 deliv-r5-1222 の重い指摘を実装と照らして分け、当たっているものを直す（CDSD・保管場所・状態遷移・業務イベント・概念・情報の 8 件）

## 2. 入力

- 採点 run-id deliv-r5-1222（2026-12-22、sol と opus の採点者）で needs-work になった文書の直し
- 製品の文書は開発者が使う手順書や設計で、型の観点のうち業務の価値・承認者・ライセンスなどは合わないことがある。合わない指摘は直さず理由を残す

## 3. 完了条件

- 対象（`cli:docs/ja/product/` の下）: `cdsd-planning`・`cdsd-sharing`・`sld-specdojo`・`stsd-register-entry`・`stsd-routine-run`・`bes-task-ready-selected`・`cnd-specdojo`・`ifd-specdojo`。
- 採点 run-id `deliv-r5-1222` の記録（`project:docs/ja/projects/prj-0001/execution/grade/results/cli/` の各文書の YAML）の重い指摘（major）を 1 件ずつ読み、本文・実装・関係する文書と照らして、次の 3 つに分ける。分けた結果を、文書ごとの表で対応結果に書く。
  - 当たっている（実装や決定済みの項目と食い違う、文書の中で食い違う、必要な事実が欠けている）: 直す。
  - 文書の役割に合わない（開発者が手元で使う手順書に、ライセンス・承認者・業務の価値などを求めるもの）: 直さず、理由を書く。
  - 事実と違う（本文にすでにある、実装と違う）: 直さず、根拠を書く。
- 直すときは実装（`cli:src/`）・設定・決定済みの登録簿の項目を確かめ、根拠の場所を対応結果に書く。判断が要るもの（方針が決まっていないもの）は推測で埋めず、残課題に書く。
- 軽い指摘は、直す箇所の近くで手間なく直せるものだけ直してよい。
- 範囲の外の文書と、保護された設定（`package.json`・agent の定義・`.specdojo/` の設定など）は変えない。直す必要があれば、案を対応結果に書く。`status` は変えない。`CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」を書く。
- 整形・lint を流す。全件のテストと `docs:build` は親の検証が流す。報告の validations では、全件のテストを `not_applicable` とし、理由に「親の検証が流す」と書く（`not_run` は runner が失敗と扱う）。

## 4. 作業内容

| No  | 作業                                                   | 担当               | 状態 | メモ                                                                              |
| --- | ------------------------------------------------------ | ------------------ | ---- | --------------------------------------------------------------------------------- |
| 1   | 8 文書の重い指摘 47 件を実装・関係文書と照らして分ける | DEV                | done | 結果は対応結果の表                                                                |
| 2   | 当たっている指摘と、近くの軽い指摘を直す               | DEV                | done | 対象の 8 文書だけを変更した                                                       |
| 3   | 変更した文書の整形・lint とカタログの検証              | DEV                | done | 全件のテストと `docs:build` は親の検証が流す                                      |
| 4   | 直した 8 文書を採点し直す                              | オーケストレーター | open | 採点は executor の範囲の外。統合の後にオーケストレーターが `grade run` で起動する |

## 5. 対応結果

### 5.1. 指摘の分類

重い指摘を 1 件ずつ分けた。「一部」は、当たっている部分だけを直したことを示す。

`cdsd-planning`（根拠: `cli:src/register/item.ts` の `VALID_TYPES`、[[specdojo:pjr-rulebook]]、`cli:docs/specdojo/schemas/v1/`、[[prj-0001:pjr-ca6g-note-closable]]）:

| 指摘                         | 分類         | 対応                                                                                        |
| ---------------------------- | ------------ | ------------------------------------------------------------------------------------------- |
| F001・F017                   | 当たっている | 辞書が未作成の間に使える範囲と使えない範囲を書いた                                          |
| F003                         | 一部         | 依存先と未作成の影響を書いた。登録簿・Schedule への登録の仕方は共通標準の役割のため書かない |
| F006・F007                   | 当たっている | `epic`・`handoff` の行を足し、`note` の扱いを決定に合わせた                                 |
| F009・F010                   | 当たっている | 管理単位ごとの正本（schema・仕様）への参照を足した                                          |
| F011・F012・F013・F014・F015 | 当たっている | 「関連仕様と検証」「確認事項と変更影響」の章を足した                                        |
| F019                         | 当たっている | `_TODO_` を 1 か所にまとめた。業務データ辞書 5 件が未作成のため、`_TODO_` 自体は残る        |

`cdsd-sharing`（根拠: [[specdojo:pr-rulebook]]、[[specdojo:mm-rulebook]]、[[bps-reporting-monitoring-detection]]、`cli:src/docs/doc-index.ts`、`cli:src/register/views.ts`、[[cdfd-schedule]]）:

| 指摘             | 分類                 | 対応                                                                                       |
| ---------------- | -------------------- | ------------------------------------------------------------------------------------------ |
| F001             | 一部                 | 未決の影響と当面の扱いを書いた。判断者・時期は、文書でなく登録簿で追う決まりのため書かない |
| F002             | 一部                 | 公開範囲は未決として影響を書いた。承認者は文書の役割に合わない                             |
| F003             | 一部                 | 照合の内容と合格条件を書いた。担当の割り当ては共通標準の役割のため書かない                 |
| F004・F010       | 当たっている         | 依存先と、項目・生成の正本への参照を足した                                                 |
| F005             | 当たっている         | 報告・議事録から個票へ転記する条件を書いた                                                 |
| F006             | 文書の役割に合わない | 業務の価値は [[prj-0001:prj-overview]] が持つ。データの保管単位の定義では書かない          |
| F008             | 当たっている         | 参照先の `cdfd-schedule` に該当の未決がなかったため、古い参照を消し、未決を本書に書いた    |
| F009・F013       | 一部                 | 費用・作業記録の記録単位は方針がないため、保留の範囲だけを書いた（残課題）                 |
| F011・F012・F015 | 当たっている         | 変更の影響と検証の章を足した                                                               |
| F014・F021       | 当たっている         | 陳腐化・未転記の合格条件と、合わないとき・再生成に失敗したときの扱いを書いた               |
| F016・F022       | 当たっている         | `_TODO_` をまとめた。業務データ辞書 3 件が未作成のため、`_TODO_` 自体は残る                |
| F020             | 当たっている         | 公開・運用を始める判定は方針がないため、未決として扱いを書いた（残課題）                   |

ほかの 6 文書:

| 文書                      | 指摘                   | 分類         | 対応                                                                                                                        | 根拠                                                                                                                                         |
| ------------------------- | ---------------------- | ------------ | --------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `sld-specdojo`            | F002                   | 当たっている | ローカル設定を「共有なし・条件付き削除可」の別の行にした                                                                    | 両リポジトリの `.gitignore`、[[specdojo:specdojo-config-reference]]                                                                          |
| `sld-specdojo`            | F009・F011             | 当たっている | `queues/`・`reports/`・`routines/{leases,failures}/`・`watch/`・`exec/{stops,trials}/` と、同期ブランチの worktree を足した | `cli:src/shared/local-execution-records.ts`、`cli:src/routine/sync.ts`、`cli:src/exec/{queue,stop-request,watch-control}.ts`                 |
| `stsd-register-entry`     | F003・F004・F015・F016 | 当たっている | `handoff` を対象に足し、完了の遷移 `T-43`、適用外の範囲、審査・承認の行を定めた                                             | `cli:src/register/item.ts` の `ITEM_TYPE_ALLOWED_STATUSES`、`cli:tests/src/register/register.test.ts`、[[specdojo:register-operation-guide]] |
| `stsd-register-entry`     | F012                   | 当たっている | CLI が終了先を強制する type を `note`・`handoff` に直した                                                                   | `cli:src/register/update.ts` の `applyItemUpdate`                                                                                            |
| `stsd-register-entry`     | F006                   | 当たっている | `note` の規則を共通条件に一本化し、ほかは遷移 ID の参照に縮めた                                                             | 同じ文書の中の重複                                                                                                                           |
| `stsd-register-entry`     | F010                   | 一部         | 重複を削ったが、大きさは上限の中に収まらない。43 の遷移を図と表の両方に書くことを型が求めるため                             | [[specdojo:stsd-rulebook]]                                                                                                                   |
| `stsd-routine-run`        | F001・F009             | 当たっている | 別の端末で完了済みの実行機会をスキップにする遷移 `T-12`〜`T-17` を足した                                                    | `cli:src/routine/routine.ts` の `settleLeaseSkip`                                                                                            |
| `stsd-routine-run`        | F002                   | 当たっている | lease によるスキップの記録と、消化済み・取り直しの区別を表にした                                                            | 同上、`cli:tests/src/routine/routine-sync.integration.test.ts`                                                                               |
| `bes-task-ready-selected` | F011                   | 当たっている | 判断が要るため直さず、残課題にした。並列の要求の識別子に当たる項目は正本になく、項目が決まるまで制限事項とする決定がある    | `cli:src/exec/types.ts`、[[bdd-exec-event]]、[[prj-0001:pjr-v875-task-selection-decisions-docs]]                                             |
| `cnd-specdojo`            | F002                   | 当たっている | 2 つのサイトが公開済みであることに合わせ、残る論点を閲覧の認証だけにした                                                    | [[tsd-docs-site-hosting]]、`project:.github/workflows/publish-project-docs.yml`、PJR-56GF                                                    |
| `ifd-specdojo`            | F006                   | 当たっている | `PATH-06` を「作業ホストと同じ Mac（今の構成）」と「別の Mac（未検証の案）」に分け、図・表・制約をそろえた                  | [[tsd-home-mac-dev-server]]、[[tsd-ollama]]                                                                                                  |

軽い指摘は、直した箇所の近くにあるもの（重複の削減、古い追跡先、章番号での参照、解消済みの行、参照するテスト名、用語の揺れなど）だけを直した。

### 5.2. 残課題

人の判断が要るもの:

- 並列の要求を識別する項目を足すか、`run_id` の定義を変えるか（`bes-task-ready-selected`）。
- `stsd-register-entry` の `M-01`。業務の条件を CLI で強制するかと、CLI だけが許す操作（完了した `handoff` の再開を含む）の採否。追う登録項目がない。
- 費用・作業記録の記録単位と保管先、監視結果の保管先・保持期間、進捗報告・議事録の公開範囲。追う登録項目がない。
- Git・GitHub の認証の標準。PJR-CJMN は完了済みで、追う開いた項目がない。
- PJR-TN43 は「Tailscale 経由の Ollama 利用」を今の構成として承認したと書くが、技術スタック定義では同じ Mac の中で `host.docker.internal` でつなぐ。`ifd-specdojo` は後者に合わせたので、承認の文が指す構成を確かめる。

範囲の外の文書を直す案:

- `bdd-routine-definition`: `last_skip_reason` の `lease` の説明「次の定時の起動で取り直す」に、別の端末で完了済みなら消化済みとする場合を足す。
- `cdt-register-type`・`bdd-register-entry`・`cdfd-register`: `handoff` と遷移 `T-43` を足す。
- 業務データ辞書 8 件（計画の 5 件、共有の 3 件）を作り、CDSD の 2 文書の `_TODO_` を消す。

採点のやり直しは、作業内容の 4 行目のとおりオーケストレーターが行う。

### 5.3. CHANGELOG に書く事項

製品の動作の変更はない。文書の変更として次を書く。

- 製品の文書 8 件を実装に合わせて直した。登録項目の `handoff` の状態遷移、定期処理の lease によるスキップ、実行記録とローカル設定の保管場所、文書のサイトの公開、ローカル推論の接続経路を含む。

## 6. 関連ドキュメント

- [[cdsd-planning]]・[[cdsd-sharing]]・[[sld-specdojo]]・[[stsd-register-entry]]・[[stsd-routine-run]]・[[bes-task-ready-selected]]・[[cnd-specdojo]]・[[ifd-specdojo]]: 直した文書
- [[prj-0001:pjr-h8hw-product-docs-stale-facts]]: 派生元
- [[prj-0001:pjr-pst5-docs-site-auth-and-delivery]]: 文書の閲覧の認証
