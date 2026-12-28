---
specdojo:
  id: prj-0001:pjr-p6d6-kata-pre-confirm-recheck
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: ARC
  registered_at: "2026-12-28T10:04:41Z"
  due_on: "2026-12-30"
  completed_at: "2026-12-28T11:21:21Z"
  conclusion: 前に見直した型 18 種の直しを確かめ、18 種とも確定してよいと判定した。確定は利用者の承認を待つ。
  derived_from:
    - PJR-BDKR
---

# PJR-P6D6 前に見直した型 18 種の直しを、確定の前に確かめる

## 1. 概要

確定を判断するために、Fable で型を全文読み、確定してよいか・直すか・決めることがあるかを分ける。

## 2. 入力

- 対象の型は `cdfd-d2`・`cdfd-d2-sequence`・`cdfd-mermaid`・`cdfd-mermaid-sequence`・`cnd`・`cnd-mermaid`・`cpd-mermaid`・`cxd-mermaid`・`stsd`・`stsd-mermaid`・`sysd`・`dct`・`mm`・`pr`・`prj-fact-ledger`・`pm-orchestrator-playbook`・`sac`・`trc-requirements-to-specs`
- 前の見直しは PJR-57RT と PJR-V3F0、直しは PJR-BDKR。前の指摘が直ったことと、直しで新しい矛盾が出ていないことを中心に確かめる。前に確定してよいと判定した型は、その後に変わった箇所だけを読めばよい
- 目的は、indie が型を確定（`ready`）するかを決めるための最後の読み込み。採点（grade）は合格済みで、採点の繰り返しは求めない。`ready` にするのは indie の判断の後で、この項目では行わない
- 1 つの型は、specdojo-cli の日本語の型のフォルダにある rulebook・recipe・sample・template の、ある物の組とする。無い物は、rulebook の宣言が省略なら「要るが、まだ無い」、`not-needed` なら「要らない」で、どちらも決定済みのため指摘しない
- 型の決まりの正本は [[specdojo:rulebook-authoring-standard]]・[[specdojo:recipe-authoring-standard]]・[[specdojo:sample-authoring-standard]]・[[specdojo:template-authoring-standard]]・[[specdojo:kata-guide]]

## 3. 完了条件

- 対象の型を 1 つずつ全文読み、次を確かめてある。
  - その型の成果物を初めて書く人（AI を含む）が、迷わず書けて、書いた物の良し悪しを判断できる。
  - rulebook・recipe・sample・template の間に矛盾が無い。sample が rulebook の決まりを満たす。
  - 隣の型と、書く内容の分担が重ならず、抜けが無い。用語と ID の決まりがそろっている。
  - 事実の誤り、実在しないコマンド・ファイル・項目への参照が無い。
  - 確定した後に変えると利用者が困る決まり（ID・ファイル名・必須の章・項目名）が、今のままでよい。
- 型ごとに「確定してよい」「直してから確定」「indie が決める」のどれかに判定し、1〜2 文の理由を付けてある。直す場所（ファイルと行）と直し方の案、選ぶことの選択肢とお勧めがある。
- 直してから確定にするのは、書く人が間違える、矛盾している、後から変えると困る、のどれかに当たるときだけにする。言い回しや好みの指摘は載せない。
- 指摘は、該当の箇所を読み直して正しいことを確かめてある。
- 対応結果に、型ごとの判定の表、直すことの一覧、型の要点（何を書く型か、主な決まり。型ごとに 2〜3 文）を書いてある。1 つの型を読み終えるたびに書き足す。
- 調べるだけで、個票のほかのファイルは変えない。`status` も変えない。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                                                 | 担当 | 状態 | メモ                                                                                                          |
| --- | ---------------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------------------------------- |
| 1   | 前の見直しと直しの個票、直しの差分を読む             | ARC  | done | PJR-57RT・PJR-V3F0・PJR-BDKR の対応結果と、見直しの後に対象の型へ入った 4 件の commit の差分を読んだ          |
| 2   | 対象の型 18 種を全文読む                             | ARC  | done | rulebook 18、recipe 4、sample 9、template 5 は全文。`dct` のドメイン別 template は、変わった 4 つだけを読んだ |
| 3   | 気づきを該当の箇所・隣の型・標準・実装で確かめ、判定 | ARC  | done | 型のファイルと `status` は変えていない                                                                        |
| 4   | 対応結果にまとめる                                   | ARC  | done | 判定の表・直すことの一覧・型の要点を「対応結果」に書いた                                                      |

## 5. 対応結果

### 5.1. 実施内容

- 対象の 18 種を、specdojo-cli の日本語の型のフォルダで読んだ。rulebook 18、recipe 4（`cnd`・`stsd`・`prj-fact-ledger`・`sac`）、sample 9（`cnd`・`stsd`・`dct`・`mm`・`pr`・`prj-fact-ledger`・`pm-orchestrator-playbook`・`sac`・`trc-requirements-to-specs`。`dct` は YAML）、template 5（`cnd`・`stsd`・`prj-fact-ledger`・`pm-orchestrator-playbook`・`sac`）は全文を読んだ。前に確定してよいと判定した型も、変わった箇所だけでなく全文を読んだ。
- `dct` のドメイン別 template 26 は、前の見直しの後に変わった 4 つ（`dct-project-management`・`dct-system-acceptance-criteria`・`dct-system-functions`・`dct-architecture`）だけを読んだ。残りの 22 は前の見直しから変わっていないため、読んでいない。
- 前の見直しの後に対象の型へ入った変更は、specdojo-cli の 4 件の commit（`ef611607`・`a880005f`・`5c099e36`・`3f66bffa`）である。差分をすべて読み、前の指摘の箇所を今のファイルで確かめた。
- 気づきは、該当の行を読み直したうえで、隣の型の関係する箇所（`cdfd-overview`・`cdfd`・`cdfd-uc`・`sch`・`bes-index` の rulebook、`cdfd`・`cdfd-uc` の sample、`cxd`・`cpd` の template と sample）、[[specdojo:rulebook-authoring-standard]]・[[specdojo:template-authoring-standard]]・[[specdojo:sample-authoring-standard]]・[[specdojo:kata-guide]]・[[specdojo:id-and-file-naming-standard]]、`dct.schema.yaml`、`trace specs` と `playbook scaffold` の実装に照らした。
- 変えたのはこの個票だけである。型のファイル・`status`・ほかのファイルは変えていない。テスト・lint・図の描画・採点は流していない。図の構文の判断は、本文を読んだ結果である。
- 英語版の型は対象外で、読んでいない。

### 5.2. 型ごとの判定

18 種とも「確定してよい」と判定した。前の指摘はすべて直っており、直しによる新しい矛盾は見つからなかった。「直してから確定」「indie が決める」に当たる型は無い。

| 型                          | 判定         | 理由                                                                                                                                                                                                          |
| --------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `cdfd-d2`                   | 確定してよい | F-1 が直り、「図の種類ごとの描き方」の例の 2 本の線に `flow_purchasing`・`flow_sales` が付いた。本文要件・「エッジ」・「色と線の決まり」と、rulebook の中の 4 つの例が合う                                    |
| `cdfd-d2-sequence`          | 確定してよい | F-2 が直り、委譲先のグループの表示ラベルの決まり・同じ rulebook の例・`cdfd-sample`・Mermaid の例が「在庫グループ」でそろった。ユースケース別の参加単位（「グループ」を添えない）とは別の決まりで、重ならない |
| `cdfd-mermaid`              | 確定してよい | F-3 が直り、凡例の注記の理由と、全体概要の凡例のサンプル図の例外が、`cdfd-d2` の「凡例と可読性」と `cdfd-overview` の「凡例（本プロダクト共通）」に合う                                                       |
| `cdfd-mermaid-sequence`     | 確定してよい | 前の見直しから変わっていない。参加者の種類・矢印の種類・番号の決まりと例が合い、例の委譲先のラベルは F-2 の直しの後の決まりに合う                                                                             |
| `cnd`                       | 確定してよい | F-4 が直り、template の最後の記入欄が rulebook の「検証・承認前の確認」（不一致は直し、未確認・未判定だけを残す）と sample に合った。章・表の列・関係 ID は 4 つの間でそろっている                            |
| `cnd-mermaid`               | 確定してよい | 変わったのは 3 つの宣言（`not-needed`）と、完成例の所在を「主 rulebook の sample」とした 2 文だけである。形状・ラベル・線種・配色は `cnd-template`・`cnd-sample` の図と合う                                   |
| `cpd-mermaid`               | 確定してよい | 変わったのは `cnd-mermaid` と同じ宣言と 2 文だけである。関係 ID 付きのラベルと配色の決まりに矛盾は無い                                                                                                        |
| `cxd-mermaid`               | 確定してよい | F-5 が直り、Person に `👤` を付け External に付けない決まりが、`cxd-template`・`cxd-sample` と `cnd-mermaid`・`cpd-mermaid` にそろった                                                                        |
| `stsd`                      | 確定してよい | 前の見直しから変わっていない。rulebook・recipe・sample・template の章・列・遷移 ID の決まりがそろい、sample は図と遷移表が一対一である                                                                        |
| `stsd-mermaid`              | 確定してよい | 変わったのは `sample` の宣言（`not-needed`）だけである。表示名・`state_id`・遷移ラベル・分割の決まりは `stsd-template`・`stsd-sample` の図と合う                                                              |
| `sysd`                      | 確定してよい | indie の決定（R3）どおり `sample` の項目を省き、「要るが、まだ無い」になった。本文の「recipe・template は不要とする」は宣言と合う。`based_on` の範囲の説明が足されたが、正本への参照で矛盾は無い              |
| `dct`                       | 確定してよい | V3F0 の 1〜4 が直り、`sf-index` の rulebook、進捗報告・議事録の実体 ID（連番付き）、個票 ID の説明が、rulebook・schema・隣の型と合った。`roles` の説明の変更は schema と人と組織の標準に合う                  |
| `mm`                        | 確定してよい | 置き場が「位置づけ」に足され、カタログの template の `base_path` と合う。sample が参照する進捗報告の ID は連番付きの形である                                                                                  |
| `pr`                        | 確定してよい | V3F0 の 5 が直り、sample の根拠 ID が `sch` のタスク ID の形（`T-<TRACK>-<local_id>-<phase_suffix>`）になった。同じ作業は進行中事項と次期予定で同じ ID である                                                 |
| `prj-fact-ledger`           | 確定してよい | sample の M-12 の追跡先が「候補」になり、recipe の仕上げチェックと rulebook の「`question` の上げ方」に合った。章・表の列・項目 ID・扱いの 4 種は 4 つの間でそろっている                                      |
| `pm-orchestrator-playbook`  | 確定してよい | 前の見直しから変わっていない。章立てと必須・任意が template・sample とそろい、既定のパスと template のファイル名は `playbook scaffold` の実装と一致する                                                       |
| `sac`                       | 確定してよい | 型の 4 ファイルは変わっていない。カタログの template の `note` と `done_criteria` が直り、H1 の形と、業務の成立条件を BAC に任せる境界が rulebook と合った                                                    |
| `trc-requirements-to-specs` | 確定してよい | V3F0 の 6 が直り、`recipe`・`template` が `not-needed` になって本文の「手で書く章はありません」と合った。sample の frontmatter は `trace specs` が書く項目と一致する                                          |

### 5.3. 直すことの一覧

確定の前に直すものは無い。

次の 3 件は、確定の後で直しても利用者の成果物が困らない気づきで、判定には入れていない。パスは specdojo-cli のリポジトリの最上位からの相対である。

| No  | 型    | 場所                                                                                                  | 気づき                                                                                                                                                                                                 | 直し方の案                                                                                                 |
| --- | ----- | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------- |
| 1   | `pr`  | `docs/ja/specdojo/samples/pr-sample.md` の 24 行                                                      | 完了事項の 2 件目は「欠品を 5 営業日すべてで日次記録した」という日々の運用の結果で、根拠 ID は成果物を作るタスク（`T-LAUNCH-opr-stockout-record-010`）である。この ID では記録した事実を確かめられない | 内容を「欠品の日次記録の手順を確定した」のように成果物の完了に直すか、根拠 ID を登録簿の項目の ID に替える |
| 2   | `cnd` | `docs/ja/specdojo/templates/dct-architecture-template.yaml` の 39〜47 行                              | カタログの雛形は `cnd-_CONTAINER_`（対象コンテナ群・サービス名の略称）で、`cnd-rulebook.md` の 40 行は `cnd-<context>`（対象を表す）である。どちらでも ID の形は同じで、書いた成果物は壊れない         | 雛形のプレースホルダと `note` を、対象システム・文脈名の略称に寄せる                                       |
| 3   | CDFD  | `docs/ja/specdojo/rulebooks/cdfd-mermaid-rulebook.md`・`cdfd-mermaid-sequence-rulebook.md` の例の全体 | Mermaid の CDFD 記法を使った完成例は、今も rulebook の中の例だけである（PJR-57RT の対応結果と同じ）。CDFD の sample と template の図はすべて D2 である                                                 | 主の型の sample を足すときに、Mermaid の図の例を 1 つ入れる                                                |

### 5.4. indie が決めること

確定を止めるものは無い。18 種とも、今のまま `ready` にするかを判断できる。

### 5.5. 前の指摘が直ったことの確認

| 由来           | 確かめた場所                                                                                                | 結果                                                                                                            |
| -------------- | ----------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| 57RT の F-1    | `cdfd-d2-rulebook.md` の 125〜139 行                                                                        | 例の `classes` に 2 つの線の class があり、2 本の線に付いている                                                 |
| 57RT の F-2    | `cdfd-d2-sequence-rulebook.md` の 74・120 行、`cdfd-sample.md` の 143 行、`cdfd-mermaid-sequence` の 78 行  | 決まりと 3 つの例が「在庫グループ」でそろう。主の型（`cdfd`・`cdfd-uc`・`cdfd-overview`）に逆の決まりは無い     |
| 57RT の F-3    | `cdfd-mermaid-rulebook.md` の 148 行、`cdfd-overview-rulebook.md` の 193 行                                 | 注記の理由と例外が、全体概要の凡例の決まりと合う                                                                |
| 57RT の F-4    | `cnd-template.md` の 125 行、`cnd-rulebook.md` の 120 行                                                    | 不一致は直し、未確認・未判定の経路だけを「メモ / 将来課題」へ書く                                               |
| 57RT の F-5    | `cxd-mermaid-rulebook.md` の 36・38 行、`cxd-template.md` の 35 行、`cxd-sample.md` の 33〜34 行            | 決まりと template・sample が合う                                                                                |
| 57RT の気づき  | `cdfd-uc-sample.md` の 194 行                                                                               | 図直後の注記に使用線種がある                                                                                    |
| V3F0 の 1      | `dct-system-functions-template.yaml` の 22 行                                                               | `specdojo:sf-index-rulebook` である                                                                             |
| V3F0 の 2・3   | `dct-project-management-template.yaml` の 378・384・390・396 行、`dct-rulebook.md` の 187 行、schema の例   | 連番付きの形で、`pr`・`mm` の rulebook の ID の形と合う。schema の `instance_id_pattern` の形にも合う           |
| V3F0 の 4      | `dct-project-management-template.yaml` の 228 行                                                            | 「個票 ID の 4 文字（小文字）」である                                                                           |
| V3F0 の 5      | `pr-sample.md` の 23〜25・33〜34・58〜59 行、`sch-rulebook.md` の 55〜59 行                                 | 5 件ともタスク ID の形で、同じ作業は同じ ID である                                                              |
| V3F0 の 6      | `trc-requirements-to-specs-rulebook.md` の 7・9 行                                                          | `recipe`・`template` とも `not-needed` である                                                                   |
| V3F0 の気づき  | `dct-system-acceptance-criteria-template.yaml` の 23・25 行、`mm-rulebook.md` の 30 行、fact ledger の M-12 | `sac` の 2 件、`mm` の置き場、`prj-fact-ledger` の言葉が直っている                                              |
| 宣言（R1〜R5） | 18 種の rulebook の frontmatter                                                                             | 図の記法の 8 種は 3 つとも `not-needed`。`undecided` は無い。宣言した recipe・sample・template はすべて実在する |

### 5.6. 確かめて、今のままでよいとした決まり

- `pr` の「template を持たないため、次の 5 章を…」（`pr-rulebook.md` の 49 行）: `template` は「要るが、まだ無い」の宣言になったが、今は template が無いので文は事実に合う。`bes-index` も同じ言い方である。template を作るときに直せば足りる。
- `dct` の `template: not-needed`: ドメイン別の template が 26 あるが、宣言に書ける ID が 1 つのため `not-needed` とし、理由を「全体方針」に書いてある。indie の決定済みの宣言である。
- `mm` は担当者を役割名で、`pr` は担当を Role code で書く。議事録はプロジェクトの外の参加者も記録し、進捗報告はプロジェクトの作業の担当を示すためで、それぞれの sample と合う。
- Markdown の template の自分の frontmatter に `rulebook` があるもの（`cnd`・`prj-fact-ledger`）と無いもの（`stsd`・`sac`・`pm-orchestrator-playbook`）がある。[[specdojo:template-authoring-standard]] が必須とするのは `id`・`type`・`status` で、生成する文書の `rulebook` は 5 つとも `frontmatter_template` にある。
- ID とファイル名: `cnd-<context>`・`stsd-<term>`・`sysd-<term>`・`dct-<domain>`・`mm-<yyyy-mm-dd>-<nn>`・`pr-<yyyy-mm-dd>-<nn>`・`prj-fact-ledger`・`pm-orchestrator-playbook`・`sac-<term>`・`trc-requirements-to-specs` と、項目の ID（`REL-<nn>`・`T-<nn>`・`F-`・`M-`・`S-`・`SAC-PERF-01` の形）は、rulebook・sample・template・命名標準の間でそろっている。

### 5.7. 型の要点

- `cdfd-d2`: 全体概要の CDFD を D2 で描く記法。プロセスグループを代表ノード 1 つ、業務のまとまりをコンテナで表し、形状・線種と「色と線の決まり」の class（`process_<group>`・`flow_<group>`・`read_flow` など）で概念を区別する。色と線は D2 の 3 種類の CDFD の正本で、各エッジに線の class を 1 つ付ける。
- `cdfd-d2-sequence`: プロセスグループ別とユースケース別の CDFD を D2 の `sequence_diagram` で描く記法。プロセスグループ別は受け渡しに手順の番号を振り、起点のイベントを ⚡ 付きの点線で表す。委譲先のグループは「グループ」を添えたラベルの 1 本の縦の線にし、ユースケース別は番号を付けず開始・終了の出来事を六角形にする。
- `cdfd-mermaid`: 全体概要の CDFD を Mermaid の `flowchart` で描く記法で、記法の宣言が無いときの既定である。構造と意味は D2 とそろえ、線は `-->`・`==>`・`-.->` の線種だけで区別して色を付けない。囲みの種類と使用線種は図直後の注記に書く。
- `cdfd-mermaid-sequence`: プロセスグループ別とユースケース別の CDFD を Mermaid の `sequenceDiagram` で描く記法。概念を参加者の種類（`database`・`collections`・`actor`・`boundary`）と矢印の種類で区別し、番号と出来事の扱いは D2 のシーケンス図とそろえる。色・枠・活性区間・`autonumber` は使わない。
- `cnd`: 対象システムを実行・配備単位のコンテナとデータストアに分け、責務・接続・配置の前提を決める C4 コンテナ図の文書。ファイルは `cnd-<context>.md`、関係に `REL-<nn>` を付け、図・定義表・関係表・検証対象を一致させる。照合で見つけた不一致は直し、未確認・未判定だけを「メモ / 将来課題」に残す。
- `cnd-mermaid`: C4 コンテナ図を `flowchart` で描く記法。Person は `👤` 付きの四角、コンテナは角丸、ストアは円柱、境界は `subgraph` とし、条件付きの関係は点線にして条件を括弧で添える。配色は 3 つの C4 記法で共通である。
- `cpd-mermaid`: C4 コンポーネント図を `flowchart` で描く記法。形状と配色は `cnd-mermaid` と同じで、線のラベルの先頭に関係 ID を置き、双方向矢印を使わない。
- `cxd-mermaid`: C4 コンテキスト図を `flowchart LR` で描く記法。境界の中に対象システムのノードを 1 つだけ置き、人（`👤` 付き）・対象システム・外部システムを形状と 3 つの class で区別し、すべての線にラベルを付ける。
- `stsd`: 一つの業務対象の状態と遷移を一文書で決める型。ファイルは `stsd-<term>.md`、状態値は `lower-kebab-case`、遷移は `T-<nn>` で、状態一覧と遷移表を正本とし、図は遷移表の投影とする。確定の後は遷移 ID を振り直さない。
- `stsd-mermaid`: STSD の状態遷移図を `stateDiagram-v2` で描く記法。表示名は `状態名<br>値`、遷移ラベルは `T-<nn> イベント / 条件` とし、疑似状態と複合状態を使わない。状態 15・遷移 20・一状態の入出力 6 を超えたら図を分ける。
- `sysd`: 個別のシステム設計（`sysd-<term>.md`、hub と子設計）を書く型。章構成は任意で、目的と適用範囲から検証観点までの 8 つの観点を追えるようにする。recipe と template は要らず、sample は要るがまだ無い。
- `dct`: ドメイン別の成果物カタログ（`dct-<domain>.yaml`）を書く型。成果物ごとに `local_id`・`kind`（`work`・`control`・`generated`）・`depends_on`・`path`・`rulebook`・`done_criteria` を持ち、構造は `dct.schema.yaml` を正本とする。雛形はドメイン別に 26 あり `catalog scaffold` が選ぶ。`roles` には標準ロールか `pm-roles.yaml` のロールを書く。
- `mm`: 議事録を書く型。ファイル名は `mm-<yyyy-mm-dd>-<nn>.md`、置き場は `reporting/meeting-minutes/`、章は会議情報・議題・決定事項・アクションアイテム（必須）と保留事項（任意）。対応の追跡は登録簿の個票に任せ、議事録は書き換えない。
- `pr`: 進捗報告を書く型。ファイル名は `pr-<yyyy-mm-dd>-<nn>.md`（日付は報告期間の終了日）、章は報告期間・完了事項・進行中事項・リスクと課題・次期予定の 5 つをすべて置く。正本は個票で、根拠 ID には文書 ID・個票 ID・schedule のタスク ID を使い、独自の連番を使わない。
- `prj-fact-ledger`: 文書の一式を作る前に、確かめた事実と足りない事実を出どころとともに書き出す型。8 章を必ず置き、事実 `F-`・足りない事実 `M-`・出どころ `S-` の通し番号で結ぶ。足りない事実は「記録だけ」「仮置き」「`question`（仮置き）」「`question`（待つ）」のどれかで扱う。
- `pm-orchestrator-playbook`: 対話型オーケストレーターが、プロジェクトに固有で長く効く知見を残す型。1 プロジェクトに 1 つで、必須の章は 6 つ、リリースの手順は公開・配布する場合に必須。回避策には直す側の項目 ID を添え、直ったら消す。
- `sac`: システムとしての合格基準を書く型。ファイル名は `sac-<term>.md`、H1 は `# システム受入条件: <受入対象>`、章は概要・受入条件・メモの 3 つで、受入条件は ID ごとに前提・操作・期待結果・判定方法を持つ。閾値は NFR などの根拠を正本とし、SAC では決めない。
- `trc-requirements-to-specs`: 要求と仕様の対応を示す、`specdojo trace specs` が生成するビューの型。対応の正本は仕様の文書の `relations.satisfies` と本文の `@req:<要求文書ID>:<項目ID>` で、生成した文書は手で直さない。章は 5 つ、充足状況は `未着手`・`一部充足`・`充足` の 3 つ。

### 5.8. 残課題

- `ready` への変更は行っていない。18 種を確定するかは indie が決める。
- 「直すことの一覧」の 3 件は、確定の後に型を直すときに拾う。起票はしていない。
- `dct` のドメイン別 template のうち、前の見直しから変わっていない 22 は読んでいない。

## 6. 関連ドキュメント

- 前の見直しと直し: [[prj-0001:pjr-57rt-kata-confirm-review-diagram-notation]]、[[prj-0001:pjr-v3f0-kata-confirm-review-project-trace]]、[[prj-0001:pjr-bdkr-kata-pre-confirm-fixes-4]]
- 対象の型: [[specdojo:cdfd-d2-rulebook]]、[[specdojo:cdfd-d2-sequence-rulebook]]、[[specdojo:cdfd-mermaid-rulebook]]、[[specdojo:cdfd-mermaid-sequence-rulebook]]、[[specdojo:cnd-rulebook]]、[[specdojo:cnd-mermaid-rulebook]]、[[specdojo:cpd-mermaid-rulebook]]、[[specdojo:cxd-mermaid-rulebook]]、[[specdojo:stsd-rulebook]]、[[specdojo:stsd-mermaid-rulebook]]、[[specdojo:sysd-rulebook]]、[[specdojo:dct-rulebook]]、[[specdojo:mm-rulebook]]、[[specdojo:pr-rulebook]]、[[specdojo:prj-fact-ledger-rulebook]]、[[specdojo:pm-orchestrator-playbook-rulebook]]、[[specdojo:sac-rulebook]]、[[specdojo:trc-requirements-to-specs-rulebook]]
- 型の決まりの正本: [[specdojo:rulebook-authoring-standard]]、[[specdojo:recipe-authoring-standard]]、[[specdojo:sample-authoring-standard]]、[[specdojo:template-authoring-standard]]、[[specdojo:kata-guide]]、[[specdojo:id-and-file-naming-standard]]
- 突き合わせた隣の型: [[specdojo:cdfd-overview-rulebook]]、[[specdojo:cdfd-rulebook]]、[[specdojo:cdfd-uc-rulebook]]、[[specdojo:sch-rulebook]]、[[specdojo:bes-index-rulebook]]
