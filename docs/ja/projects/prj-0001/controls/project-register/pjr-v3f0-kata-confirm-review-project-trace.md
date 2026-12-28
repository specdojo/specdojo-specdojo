---
specdojo:
  id: prj-0001:pjr-v3f0-kata-confirm-review-project-trace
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
  registered_at: "2026-12-27T23:59:04Z"
  due_on: null
  completed_at: "2026-12-28T01:30:25Z"
  conclusion: プロジェクトと追跡の型 8 種のうち、4 種は確定してよく、3 種は小さな直し、1 種は決定が要ることがわかった
  commit_type: docs
  commit_scope: kata
---

# PJR-V3F0 プロジェクトと追跡の型 8 種を、確定の前に Fable で review する

## 1. 概要

確定を判断するために、Fable で型を全文読み、確定してよいか・直すか・決めることがあるかを分ける。

## 2. 入力

- 目的: indie が型を確定（`ready`）するかを決めるための、最後の読み込みである。型の採点（grade）は合格済みで、採点の繰り返しは求めない
- 進め方（indie の案、2026-12-28）: Fable で review し、問題がなければ確定していく。`ready` にするのは indie の判断の後で、この項目では行わない
- 対象の型: `sysd`・`dct`・`mm`・`pr`・`prj-fact-ledger`・`pm-orchestrator-playbook`・`sac`・`trc-requirements-to-specs`
- 1 つの型は、specdojo-cli の日本語の型のフォルダにある rulebook・recipe・sample・template の、ある物の組とする
- 型の決まりの正本: [[specdojo:rulebook-authoring-standard]]・[[specdojo:sample-authoring-standard]]・[[specdojo:template-authoring-standard]]・[[specdojo:kata-guide]]
- 前の採点の結果: project の実行記録にある、cli の採点の結果のフォルダ。読むだけで、変えない

## 3. 完了条件

- 対象の型を 1 つずつ全文読み、次を確かめてある。
  - その型の成果物を初めて書く人（AI を含む）が、迷わず書けて、書いた物の良し悪しを判断できる。
  - rulebook・recipe・sample・template の間に矛盾が無い。sample が rulebook の決まりを満たす。
  - 隣の型と、書く内容の分担が重ならず、抜けが無い。用語と ID の決まりがそろっている。
  - 事実の誤り、実在しないコマンド・ファイル・項目への参照が無い。
  - 確定した後に変えると利用者が困る決まり（ID・ファイル名・必須の章・項目名）が、今のままでよい。
- 型ごとに、次の 3 つのどれかに判定し、1〜2 文の理由を付けてある。
  - 確定してよい: 直しが要らないか、確定の後で直しても利用者が困らない。
  - 直してから確定: 直す場所（ファイルと行）と、直し方の案がある。
  - indie が決める: 選ぶことがある。選択肢とお勧めがある。
- 直してから確定にするのは、書く人が間違える、矛盾している、後から変えると困る、のどれかに当たるときだけにする。言い回しや好みの指摘は載せない。
- 指摘は、該当の箇所を読み直して正しいことを確かめてある。
- 対応結果に、型ごとの判定の表と、直すことの一覧がある。型の要点（何を書く型か、主な決まり）を、indie が確定を判断できるように型ごとに 2〜3 文で書いてある。
- 調べるだけで、個票のほかのファイルは変えない。`status` も変えない。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                                                   | 担当 | 状態 | メモ                                                                                        |
| --- | ------------------------------------------------------ | ---- | ---- | ------------------------------------------------------------------------------------------- |
| 1   | 型の決まりの正本と、対象の型 8 種を全文読む            | DEV  | done | rulebook 8、recipe 2、sample 7、template 29（うち `dct` のドメイン別 26）と、隣の型を読んだ |
| 2   | 指摘の箇所を読み直し、隣の型・標準・実装と突き合わせる | DEV  | done | 型のファイルは変えていない。直しは「直すことの一覧」に案として残した                        |
| 3   | 対応結果にまとめる                                     | DEV  | done | 判定の表、型の要点、直すことの一覧、indie が決めることを書いた                              |

## 5. 対応結果

### 5.1. 実施内容

- 対象の 8 種を、specdojo-cli の日本語の型のフォルダで全文読んだ。変えたのはこの個票だけで、型のファイルと `status` は変えていない。
- 指摘は、該当の行を読み直したうえで、隣の型（`pjr`・`sch`・`sf`・`bac`・`cbt-contracts`・`nfr-performance`）、[[specdojo:id-and-file-naming-standard]]、[[specdojo:kata-guide]]、`dct.schema.yaml`、`specdojo trace specs`・`specdojo playbook scaffold` の実装とリファレンスに照らして確かめた。
- `dct` のテンプレートが宣言する rulebook の ID 81 種は、すべて実在する。sample が挙げる `exec run` のオプション 9 種は、コマンドリファレンスにある。
- 機械的な突き合わせ用に書いたスクリプトは、実行が許可されなかったため使っていない。同じ確認は grep と通読で行った。
- 前の採点の結果のフォルダは読んでいない。判定は型の本文だけに基づく。

### 5.2. 型ごとの判定

次の表は、型ごとの判定と理由を示す。判定は「確定してよい」「直してから確定」「indie が決める」のどれかである。

| 型                          | 判定           | 理由                                                                                                                                                                        |
| --------------------------- | -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `sysd`                      | indie が決める | rulebook の中に矛盾は無い。ただし sample を `not-needed` としており、型ガイドの「rulebook がある系統には sample を一律に作る」と食い違う。作るか、例外とするかを選ぶ        |
| `dct`                       | 直してから確定 | テンプレートが、`sf-index` に誤った rulebook を当て、進捗報告・議事録の実体 ID の規則が rulebook と違う。どちらも書く人がそのまま写す。`recipe` の要否は別に indie が決める |
| `mm`                        | 確定してよい   | rulebook と sample に矛盾が無く、ファイル名・ID・必須の 4 章は命名標準とそろっている。食い違いは `dct` のテンプレートの側にある                                             |
| `pr`                        | 直してから確定 | sample の根拠 ID `T-11`〜`T-15` が、rulebook の「独自の連番は使わない」と `sch` のタスク ID の形に合わない。sample を写すと誤る                                             |
| `prj-fact-ledger`           | 確定してよい   | rulebook・recipe・template・sample の章、表の列、項目 ID（`F-`・`M-`・`S-`）、扱いの 4 種がそろっている。残る食い違いは言葉 1 つで、確定の後に直せる                        |
| `pm-orchestrator-playbook`  | 確定してよい   | 章立てと必須・任意が template・sample とそろい、既定のパスと ID は `playbook scaffold` の実装と一致する。sample のコマンドと設定項目は実在する                              |
| `sac`                       | 確定してよい   | 3 章と受入条件の 4 要素が rulebook・recipe・template・sample でそろい、sample の要件 ID と受入条件 ID は `nfr-performance`・`cbt-contracts` の sample と一致する            |
| `trc-requirements-to-specs` | 直してから確定 | 本文は「手で書く章はない」と定めるのに、frontmatter は `recipe` と `template` を省いており、型ガイドの読みでは「必要だが未整備」になる。宣言 2 行で直る                     |

### 5.3. 型の要点

- `sysd`: 個別のシステム設計（`sysd-<term>.md`、hub と子設計）を書く型である。章構成は任意で、目的と適用範囲、設計方針、責務境界、構成とフロー、設定、失敗時の扱い、子設計一覧、検証観点の 8 つの観点を追えるようにする。recipe・sample・template は持たない。索引・重要フロー・横断ルールは別の型で、3 つともすでに `ready` である。
- `dct`: ドメイン別の成果物カタログ（`dct-<domain>.yaml`）を書く型である。成果物ごとに `local_id`・`kind`（`work`・`control`・`generated`）・`depends_on`・`path`・`rulebook`・`done_criteria` を持ち、構造は `dct.schema.yaml` を正本とする。テンプレートはドメイン別に 26（うち 1 つは非推奨）あり、`catalog scaffold` が選ぶ。
- `mm`: 議事録を書く型である。ファイル名は `mm-<yyyy-mm-dd>-<nn>.md`、章は会議情報・議題・決定事項・アクションアイテム（必須）と保留事項（任意）。対応の追跡は登録簿の個票に任せ、議事録は書き換えない。
- `pr`: 進捗報告を書く型である。ファイル名は `pr-<yyyy-mm-dd>-<nn>.md`（日付は報告期間の終了日）、章は報告期間・完了事項・進行中事項・リスクと課題・次期予定の 5 つをすべて置く。正本は個票で、報告は ID で参照する要約とする。
- `prj-fact-ledger`: 文書の一式を作る前に、確かめた事実と足りない事実を出どころとともに書き出す型である。8 章を必ず置き、事実 `F-`・足りない事実 `M-`・出どころ `S-` の通し番号で結ぶ。足りない事実は「記録だけ」「仮置き」「`question`（仮置き）」「`question`（待つ）」のどれかで扱う。
- `pm-orchestrator-playbook`: 対話型オーケストレーターが、プロジェクトに固有で長く効く知見を残す型である。1 プロジェクトに 1 つで、必須の章は 6 つ、リリースの手順は公開・配布する場合に必須。回避策には直す側の項目 ID を添え、直ったら消す。
- `sac`: システムとしての合格基準を書く型である。ファイル名は `sac-<term>.md`、章は概要・受入条件・メモの 3 つで、受入条件は ID ごとに前提・操作・期待結果・判定方法を持つ。閾値は NFR などの根拠を正本とし、SAC では決めない。
- `trc-requirements-to-specs`: 要求と仕様の対応を示す、`specdojo trace specs` が生成するビューの型である。対応の正本は仕様の文書の `relations.satisfies` と本文の `@req:<要求文書ID>:<項目ID>` で、生成した文書は手で直さない。章は 5 つ、充足状況は `未着手`・`一部充足`・`充足` の 3 つ。

### 5.4. 直すことの一覧

次の表は、「直してから確定」とした型の、直す場所と直し方の案を示す。パスは specdojo-cli のリポジトリの最上位からの相対である。

| No  | 型                          | 直す場所                                                                                        | 今の記述と困ること                                                                                                                                                                | 直し方の案                                                                                                                                  |
| --- | --------------------------- | ----------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | `dct`                       | `docs/ja/specdojo/templates/dct-system-functions-template.yaml` の 22 行                        | `sf-index` に `rulebook: specdojo:sf-rulebook` を宣言している。`sf-rulebook` の 29 行は、一覧には `sf-index-rulebook` を当てると定める。plan が個別機能の型で一覧を書かせる       | `rulebook: specdojo:sf-index-rulebook` にする                                                                                               |
| 2   | `dct`                       | `docs/ja/specdojo/templates/dct-project-management-template.yaml` の 378 行と 390 行            | `instance_id_pattern` が `pr-{yyyy}-{mm}-{dd}`・`mm-{yyyy}-{mm}-{dd}` で、連番が無い。`pr`・`mm` の rulebook と命名標準は `pr-<yyyy-mm-dd>-<nn>`・`mm-<yyyy-mm-dd>-<nn>` と定める | `pr-{yyyy}-{mm}-{dd}-{nn}`・`mm-{yyyy}-{mm}-{dd}-{nn}` にする。384 行の `note` は「yyyy-mm-dd は報告期間の終了日、nn は同日内の連番」にする |
| 3   | `dct`                       | `docs/ja/specdojo/rulebooks/dct-rulebook.md` の 185 行                                          | 反復成果物の例が `pr-{yyyy}-{mm}-{dd}` で、No 2 と同じ食い違いを rulebook の例が持つ                                                                                              | 例を `pr-{yyyy}-{mm}-{dd}-{nn}` にする。`docs/specdojo/schemas/v1/dct.schema.yaml` の 292 行の説明の例もそろえる                            |
| 4   | `dct`                       | `docs/ja/specdojo/templates/dct-project-management-template.yaml` の 228 行                     | `pjr-entry` の `note` が「sequence は4桁連番」と書く。`pjr-rulebook` の ID は、数字と英字の 4 文字で連番ではない                                                                  | 「sequence は個票 ID の 4 文字（小文字）」にする。`dct-impact-analysis-template.yaml` の 125 行は、すでにこの書き方である                   |
| 5   | `pr`                        | `docs/ja/specdojo/samples/pr-sample.md` の 23〜25 行、33〜34 行、58〜59 行                      | 根拠 ID が `T-11`〜`T-15` である。`sch-rulebook` のタスク ID は `T-<TRACK>-<local_id>-<phase_suffix>`（例: `T-LAUNCH-prj-overview-010`）で、独自の連番に見える                    | schedule の形の ID に替える（例: `T-LAUNCH-br-stock-replenishment-010`）。5 件とも、同じ ID を完了事項・進行中事項と次期予定でそろえる      |
| 6   | `trc-requirements-to-specs` | `docs/ja/specdojo/rulebooks/trc-requirements-to-specs-rulebook.md` の frontmatter（7 行の前後） | `recipe` と `template` を省いている。型ガイドでは省略は「必要だが未整備」で、型の見直しの対象に数えられる。本文の「手で書く章はありません」と合わない                             | `recipe: not-needed` と `template: not-needed` を足す                                                                                       |

### 5.5. indie が決めること

次の表は、選ぶことと、選択肢・お勧めを示す。

| No  | 型     | 決めること                                              | 選択肢                                                                                                                                           | お勧め                                                                                                                                                                          |
| --- | ------ | ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | `sysd` | sample を持たないまま確定するか                         | A: `sample: not-needed` のまま確定し、例外の理由を rulebook に 1 文書く。B: 完成例を作ってから確定する。C: A で確定し、sample を後の todo にする | C。章構成が任意で template も無いため、初めて書く人は手本が欲しい。一方で sample を後から足しても、書かれた成果物は困らない。specdojo-cli の製品文書に実例が 8 件あり、起こせる |
| 2   | `dct`  | `recipe` の要否を宣言するか（今は省略＝必要だが未整備） | A: `recipe: not-needed` と宣言する。B: recipe を作る前提で省略のままにする                                                                       | A。カタログは `catalog scaffold` と判定計画から作り、書き方の判断は rulebook の記述ガイドが持つ。`done_criteria` の書き方で同じ指摘が続くなら、その時に B へ変えられる          |

### 5.6. 確定の後で直せる気づき

確定を止めないが、次に型を直すときに拾うとよい食い違いである。

- `sac`: template の H1 は `_DELIVERABLE_NAME_` で、カタログの雛形の名前は「システム受入条件」である。rulebook の H1 の形 `# システム受入条件: <受入対象>` にするには、カタログの `name` を書き換える必要がある。
- `sac`: `dct-system-acceptance-criteria-template.yaml` の 25 行の `done_criteria` が「業務機能・非機能の受入条件が業務観点で」と書き、業務の成立条件を BAC に任せる rulebook の境界と言葉が合わない。
- `prj-fact-ledger`: sample の M-12 の追跡先は「未起票」で、recipe の仕上げチェックの言葉は「候補」である。
- `prj-fact-ledger`・`pm-orchestrator-playbook`・`sysd`: `dct` のテンプレートに、この 3 種の成果物の行が無い。足しても既存のカタログは壊れない。
- `mm`: 置き場（`reporting/meeting-minutes/`）が rulebook に無く、`dct` のテンプレートだけにある。`pr` の rulebook は置き場を書いている。

### 5.7. 残課題

- 直すことの一覧の 6 件と、indie が決めることの 2 件は、この項目では反映していない。indie の判断の後に、別の項目で直す。
- `ready` への変更は行っていない。

## 6. 関連ドキュメント

- 対象の型: [[specdojo:sysd-rulebook]]、[[specdojo:dct-rulebook]]、[[specdojo:mm-rulebook]]、[[specdojo:pr-rulebook]]、[[specdojo:prj-fact-ledger-rulebook]]、[[specdojo:pm-orchestrator-playbook-rulebook]]、[[specdojo:sac-rulebook]]、[[specdojo:trc-requirements-to-specs-rulebook]]
- 型の決まりの正本: [[specdojo:rulebook-authoring-standard]]、[[specdojo:sample-authoring-standard]]、[[specdojo:template-authoring-standard]]、[[specdojo:kata-guide]]、[[specdojo:id-and-file-naming-standard]]
- 突き合わせた隣の型: [[specdojo:pjr-rulebook]]、[[specdojo:sch-rulebook]]、[[specdojo:sf-rulebook]]、[[specdojo:sf-index-rulebook]]、[[specdojo:dct-index-rulebook]]
