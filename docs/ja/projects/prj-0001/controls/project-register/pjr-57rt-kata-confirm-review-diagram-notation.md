---
specdojo:
  id: prj-0001:pjr-57rt-kata-confirm-review-diagram-notation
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
  registered_at: "2026-12-27T23:58:42Z"
  due_on: null
  completed_at: "2026-12-28T01:30:04Z"
  conclusion: 図と記法の型 10 種のうち、5 種は確定してよく、5 種は小さな直しが要ることがわかった
  commit_type: docs
  commit_scope: kata
---

# PJR-57RT 図と記法の型 10 種を、確定の前に Fable で review する

## 1. 概要

確定を判断するために、Fable で型を全文読み、確定してよいか・直すか・決めることがあるかを分ける。

## 2. 入力

- 目的: indie が型を確定（`ready`）するかを決めるための、最後の読み込みである。型の採点（grade）は合格済みで、採点の繰り返しは求めない
- 進め方（indie の案、2026-12-28）: Fable で review し、問題がなければ確定していく。`ready` にするのは indie の判断の後で、この項目では行わない
- 対象の型: `cdfd-d2`・`cdfd-d2-sequence`・`cdfd-mermaid`・`cdfd-mermaid-sequence`・`cnd`・`cnd-mermaid`・`cpd-mermaid`・`cxd-mermaid`・`stsd`・`stsd-mermaid`
- 1 つの型は、specdojo-cli の日本語の型のフォルダにある rulebook・recipe・sample・template の、ある物の組とする
- 型の決まりの正本: [[specdojo:rulebook-authoring-standard]]・[[specdojo:sample-authoring-standard]]・[[specdojo:template-authoring-standard]]・[[specdojo:kata-guide]]
- 前の採点の結果: project の実行記録にある、cli の採点の結果のフォルダ。読むだけで、変えない
- 記法の型の多くは、sample の採点の記録が無い。sample がある場合は、図の書き方が決まりに合うかも確かめる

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

| No  | 作業                                         | 担当 | 状態 | メモ                                                                                                                   |
| --- | -------------------------------------------- | ---- | ---- | ---------------------------------------------------------------------------------------------------------------------- |
| 1   | 対象の型 10 種と、主の型・隣の型・標準を読む | DEV  | done | 起票時の雛形の行（再現を試す）を、この項目の作業に書き換えた。対象 16 ファイルは全文、主の型と標準は関係する章を読んだ |
| 2   | 指摘を該当の箇所で読み直し、型ごとに判定する | DEV  | done | 起票時の雛形の行（直してテストを足す）を書き換えた。調べるだけの項目のため、型のファイルは直していない                 |
| 3   | 対応結果にまとめる                           | DEV  | done | 判定の表・直すことの一覧・決めることを「対応結果」に書いた                                                             |

## 5. 対応結果

### 5.1. 実施内容

- 対象 10 種の型の 16 ファイル（rulebook 10、`cnd` と `stsd` の recipe・sample・template 各 1）を全文読んだ。
- 記法の型は自分の sample を持たないため、主の型の sample の図（`cxd-sample`・`cpd-sample`・`cnd-sample`・`stsd-sample`・`cdfd-overview-sample`・`cdfd-sample`・`cdfd-uc-sample`）を記法の決まりと照らした。CDFD の sample と template の図はすべて D2 で、Mermaid の CDFD 記法（`cdfd-mermaid`・`cdfd-mermaid-sequence`）を使った完成例は無く、rulebook の中の例だけで確かめた。
- 参照先の実在を確かめた。`npm run lint:d2`・`npm run lint:mermaid`・`npm run docs:build` は `cli:package.json` にあり、`cli:packages/docs-site/mermaid-config.json` と `cli:docs/specdojo/schemas/v1/deliverable-frontmatter.schema.yaml` は実在し、文書サイトの Mermaid は 12.3.0 である。章の名前での参照（`cnd-rulebook` の「検証・承認前の確認」、`cpd-rulebook` の「検証と合意の判定」、`cxd-rulebook` の「運用ルール」など）も参照先にある。
- 個票のほかのファイルは変えていない。`status` も変えていない。前の採点の結果のフォルダは読んでいない（採点は合格済みで、この項目は型の本文を直接読んで判定したため）。
- 図の描画（SVG）と lint は流していない。図の構文の判断は、本文を読んだ結果である。

### 5.2. 型ごとの判定

| 型                      | 判定           | 理由                                                                                                                                                                                    |
| ----------------------- | -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `cdfd-d2`               | 直してから確定 | 「図の種類ごとの描き方」の例の線に class が無く、「各エッジに線の class を一つ付ける」という自分の決まりに反する（F-1）。ほかの決まりと `cdfd-overview-sample` の図は合っている         |
| `cdfd-d2-sequence`      | 直してから確定 | 委譲先のグループの表示ラベルの決まりと、同じ rulebook の例・`cdfd-sample` の図が食い違う（F-2）。表示ラベルは確定の後に変えると利用者の図を直すことになる                               |
| `cdfd-mermaid`          | 直してから確定 | 「凡例と可読性」が、D2 記法がすでに禁じている図の中の凡例（`d2-legend`）を前提に書かれ、「凡例用のノードは置きません」が共通凡例のサンプル図まで禁じるように読める（F-3）               |
| `cdfd-mermaid-sequence` | 確定してよい   | 参加者の種類・矢印の種類・番号の決まりに矛盾が無く、例も決まりに合う。F-2 を案 A で直すなら、この型は直さなくてよい                                                                     |
| `cnd`                   | 直してから確定 | template が「検証・承認前の確認」の確認結果を本文に記入させるが、rulebook は記入を求めず、sample にも無い（F-4）。ほかは 4 つの間で章・列・関係 ID がそろい、sample は決まりを満たす    |
| `cnd-mermaid`           | 確定してよい   | 形状・ラベル・線種・配色の決まりが `cnd-template` と `cnd-sample` の図と一致する                                                                                                        |
| `cpd-mermaid`           | 確定してよい   | 形状・関係 ID 付きのラベル・配色の決まりが `cpd-template` と `cpd-sample` の図と一致する                                                                                                |
| `cxd-mermaid`           | 直してから確定 | Person の表示ラベルに `👤` を付ける決まりが無い。`cxd-template`・`cxd-sample` と `cnd-mermaid`・`cpd-mermaid` は付けており、付けないと色の無い図で人と外部システムが同じ形になる（F-5） |
| `stsd`                  | 確定してよい   | rulebook・recipe・sample・template の章・列・遷移 ID の決まりがそろい、sample は図と遷移表が一対一で、分割の決まりも満たす                                                              |
| `stsd-mermaid`          | 確定してよい   | 表示名・`state_id`・遷移ラベル・分割の決まりが `stsd-template` と `stsd-sample` の図と一致し、`stsd` との分担も重ならない                                                               |

### 5.3. 直すことの一覧

確定の前に直すもの。

| ID  | ファイルと行                                                           | 今の内容                                                                                                                                                                                                                                                    | 直し方の案                                                                                                                                                                                                                                               |
| --- | ---------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| F-1 | `cli:docs/ja/specdojo/rulebooks/cdfd-d2-rulebook.md` 132〜133 行       | 例の 2 本の線に class が無い。同じ rulebook の「本文要件」8 行目と「エッジ」は、各エッジに線の class を一つ付けると決めている                                                                                                                               | 例の `classes` に `flow_purchasing`・`flow_sales` を足し、2 本の線に `{ class: flow_purchasing }`・`{ class: flow_sales }` を付ける                                                                                                                      |
| F-2 | `cli:docs/ja/specdojo/rulebooks/cdfd-d2-sequence-rulebook.md` 74 行    | 委譲先のグループは「代表ノードと同じ表示ラベル（グループ名と領域 ID の範囲）」と決めている。全体概要の代表ノードは `在庫\nP-05〜P-06` だが、同じ rulebook の例（120 行）と `cdfd-sample`（143・252 行）は `在庫グループ\nP-05〜P-06` と書いている           | 案 A（お勧め）: 74 行を「グループ名に『グループ』を添え、領域 ID の範囲を書く」に直す。例・sample・Mermaid の例（`cdfd-mermaid-sequence-rulebook.md` 78 行）は直さなくてよい。案 B: 決まりを残し、例 2 か所と `cdfd-sample` 2 か所から「グループ」を取る |
| F-3 | `cli:docs/ja/specdojo/rulebooks/cdfd-mermaid-rulebook.md` 148 行       | 「D2 が図の中の凡例に載せる囲みの種類と使用線種を図直後の注記に書きます」「凡例用のノードは置きません」。D2 記法（`cdfd-d2-rulebook.md` 210 行）は図の中の凡例を禁じ、見本を全体概要の凡例の図に載せると決めている                                          | 理由の文を「Mermaid は線の色を付けないため、囲みの種類と使用線種を図直後の注記に書く」に直し、禁止を「各図の中に凡例用のノードを置かない（全体概要の『凡例（本プロダクト共通）』のサンプル図を除く）」に直す                                             |
| F-4 | `cli:docs/ja/specdojo/templates/cnd-template.md` 125 行                | 「範囲と経路・要素と境界・結合対象ごとの確認結果（一致・不一致・未判定と理由）を記入する」。`cnd-rulebook.md` の「検証・承認前の確認」は、不一致は直し、未確認と未判定だけを「メモ / 将来課題」に残すと決めており、`cnd-sample.md` にも確認結果の段落は無い | 125 行を「rulebook の『検証・承認前の確認』に従って照合し、不一致は直す。未確認・未判定の経路だけを、理由と後続作業の制限とともに『メモ / 将来課題』へ記入する」に直す                                                                                   |
| F-5 | `cli:docs/ja/specdojo/rulebooks/cxd-mermaid-rulebook.md` 36 行と 38 行 | Person は「四角 `[]`。業務ロールを短い日本語で表す」だけで、`👤` の決まりが無い。External も四角 `[]` で、色は必須でない                                                                                                                                    | 36 行に「`👤` と半角空白に続けて」を足し、38 行に「`👤` は付けない」を足す（`cnd-mermaid-rulebook.md` 37・40 行と同じ言い方）                                                                                                                            |

確定の後で直しても利用者が困らないもの（判定には入れていない）。

- `cli:docs/ja/specdojo/samples/cdfd-uc-sample.md` 194 行: 図直後の注記に使用線種が無い。`cdfd-d2-rulebook` の「凡例と可読性」は使用線種を書くと決めている。主の型 `cdfd-uc` の sample の直しで、対象の型の決まりは変わらない。
- `cnd-mermaid`・`cpd-mermaid`・`cxd-mermaid` は、標準の章構成（ファイル命名・ID規則、本文要件、記述ガイド）を使わず、独自の章の名前で書いている。内容は足りており、書く人は困らない。

### 5.4. indie が決めること

確定を止めるものは無い。次の 1 件は、対象の型にまたがる書き方の違いで、確定の後に変えても利用者の成果物には影響しない。

- 記法の型の frontmatter の `recipe`・`sample`・`template` の書き方が 3 通りある。CDFD の 4 種は 3 つとも `not-needed`、`cnd-mermaid`・`cpd-mermaid`・`cxd-mermaid` は主の型の ID、`stsd-mermaid` は `sample` だけ主の型の ID である。
  - 案 A（お勧め）: すべて `not-needed` にそろえる。`rulebook-authoring-standard` は、この 3 項目を「要否と所在の正本」とし、`sample`・`template` は主の rulebook の宣言を使うと決めているため。
  - 案 B: すべて主の型の ID にそろえる。
  - 案 C: 今のまま。
  - _ASSUMPTION_: 記法の型のこの 3 項目を読む処理（採点の対象の数え方など）への影響は、実装を読んで確かめていない。案 A・B を選ぶときは、起票して実装を確かめてから直す。

### 5.5. 確かめて、今のままでよいとした決まり

- 図のラベルの関係 ID: CPD は図のラベルの先頭に `REL-<nn>` を付け、CXD と CND は付けずに関係表の「図中ラベル」の列で対応させる。CXD と CND は線が少なく、それぞれの template・sample と一致しているため、今のままでよい。
- Mermaid のシーケンス図の物の矢印: 全体概要（`flowchart`）は物が太線 `==>`・見直しが点線 `-.->` で、シーケンス図は物が点線 `-->>` である。`sequenceDiagram` に太線が無いための割り当てで、共通凡例に矢印の割り当てを書く決まりがあるため、今のままでよい。見直しの線は主の型（`cdfd`・`cdfd-uc`）が使わないため、シーケンス図に割り当てが無くてよい。
- ID とファイル名: `cnd-<context>`・`stsd-<term>`・`REL-<nn>`・`T-<nn>`、D2 の class 名（`process_<group>`・`flow_<group>` など）、`state_id` の形は、型の間と sample・template でそろっている。

### 5.6. 型の要点

- `cdfd-d2`: 全体概要の CDFD を D2 で描く記法。プロセスグループを代表ノード 1 つ、業務のまとまりをコンテナで表し、形状・線種と「色と線の決まり」の class（`process_<group>`・`flow_<group>`・`read_flow` など）で概念を区別する。色と線は D2 の 3 種類の CDFD の正本である。
- `cdfd-d2-sequence`: プロセスグループ別とユースケース別の CDFD を D2 の `sequence_diagram` で描く記法。縦の線の並び順を決め、プロセスグループ別は受け渡しに手順の番号を振って起点のイベントを ⚡ 付きの点線で表し、ユースケース別は番号を付けず開始・終了の出来事を六角形の縦の線にする。
- `cdfd-mermaid`: 全体概要の CDFD を Mermaid の `flowchart` で描く記法。構造と意味は D2 とそろえ、線は `-->`・`==>`・`-.->` の線種だけで区別して色を付けない。記法の宣言が無いときの既定である。
- `cdfd-mermaid-sequence`: プロセスグループ別とユースケース別の CDFD を Mermaid の `sequenceDiagram` で描く記法。概念を参加者の種類（`database`・`collections`・`actor`・`boundary`）と矢印の種類で区別し、番号と出来事の扱いは D2 のシーケンス図とそろえる。色・枠・活性区間・`autonumber` は使わない。
- `cnd`: 対象システムを実行・配備単位のコンテナとデータストアに分け、責務・接続・配置の前提を決める C4 コンテナ図の文書。ファイルは `cnd-<context>.md`、関係に `REL-<nn>` を付け、図・定義表・関係表・検証対象を一致させる。
- `cnd-mermaid`: C4 コンテナ図を `flowchart` で描く記法。Person は `👤` 付きの四角、コンテナは角丸、ストアは円柱、境界は `subgraph` とし、条件付きの関係は点線にして条件を括弧で添える。配色は 3 つの C4 記法で共通である。
- `cpd-mermaid`: C4 コンポーネント図を `flowchart` で描く記法。形状と配色は `cnd-mermaid` と同じで、線のラベルの先頭に関係 ID を置き、双方向矢印を使わない。
- `cxd-mermaid`: C4 コンテキスト図を `flowchart LR` で描く記法。境界の中に対象システムのノードを 1 つだけ置き、人・対象システム・外部システムを形状と 3 つの class で区別し、すべての線にラベルを付ける。
- `stsd`: 一つの業務対象の状態と遷移を一文書で決める型。ファイルは `stsd-<term>.md`、状態値は `lower-kebab-case`、遷移は `T-<nn>` で、状態一覧と遷移表を正本とし、図は遷移表の投影とする。確定の後は遷移 ID を振り直さない。
- `stsd-mermaid`: STSD の状態遷移図を `stateDiagram-v2` で描く記法。表示名は `状態名<br>値`、遷移ラベルは `T-<nn> イベント / 条件` とし、疑似状態と複合状態を使わない。状態 15・遷移 20・一状態の入出力 6 を超えたら図を分ける。

### 5.7. 残課題

- F-1〜F-5 の直しは、この項目では行っていない。直す項目の起票と、F-2 の案の選択が要る。
- 5 種（`cdfd-mermaid-sequence`・`cnd-mermaid`・`cpd-mermaid`・`stsd`・`stsd-mermaid`）は、今のまま `ready` にするかを indie が判断できる。`ready` への変更はこの項目では行っていない。

## 6. 関連ドキュメント

- 対象の型: [[specdojo:cdfd-d2-rulebook]]・[[specdojo:cdfd-d2-sequence-rulebook]]・[[specdojo:cdfd-mermaid-rulebook]]・[[specdojo:cdfd-mermaid-sequence-rulebook]]・[[specdojo:cnd-rulebook]]・[[specdojo:cnd-mermaid-rulebook]]・[[specdojo:cpd-mermaid-rulebook]]・[[specdojo:cxd-mermaid-rulebook]]・[[specdojo:stsd-rulebook]]・[[specdojo:stsd-mermaid-rulebook]]
- 照らした主の型: [[specdojo:cdfd-overview-rulebook]]・[[specdojo:cdfd-rulebook]]・[[specdojo:cdfd-uc-rulebook]]・[[specdojo:cxd-rulebook]]・[[specdojo:cpd-rulebook]]
- 型の決まりの正本: [[specdojo:rulebook-authoring-standard]]・[[specdojo:sample-authoring-standard]]・[[specdojo:template-authoring-standard]]
