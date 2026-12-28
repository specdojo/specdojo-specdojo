---
specdojo:
  id: prj-0001:pjr-v9rd-kata-confirm-review-business-data
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: review
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-27T23:57:55Z"
  due_on: null
  commit_type: docs
  commit_scope: kata
---

# PJR-V9RD 業務とデータの型 7 種を、確定の前に Fable で review する

## 1. 概要

確定を判断するために、Fable で型を全文読み、確定してよいか・直すか・決めることがあるかを分ける。

## 2. 入力

- 目的: indie が型を確定（`ready`）するかを決めるための、最後の読み込みである。型の採点（grade）は合格済みで、採点の繰り返しは求めない
- 進め方（indie の案、2026-12-28）: Fable で review し、問題がなければ確定していく。`ready` にするのは indie の判断の後で、この項目では行わない
- 対象の型: `bes-index`・`bps`・`cdfd-uc`・`gl`・`dmd-index`・`dmd`・`dss`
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

| No  | 作業                                   | 担当 | 状態 | メモ                                                                                                         |
| --- | -------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------------------------------ |
| 1   | 由来の項目の対応結果を読み、再現を試す | DEV  | done | 7 種の型の 20 ファイルと、型の決まりの正本 4 本を全文読んだ。指摘は該当の行と参照先を読み直して確かめた      |
| 2   | 直してテストを足す                     | DEV  | open | 調べるだけの項目で、個票のほかのファイルは変えない（完了条件）。直しは「直すことの一覧」の案を別の項目で行う |
| 3   | 対応結果にまとめる                     | DEV  | done | 判定の表、直すことの一覧、型の要点を「対応結果」に書いた                                                     |

## 5. 対応結果

### 5.1. 実施内容

- 読んだ物: 型 7 種の rulebook 7・recipe 3・sample 7・template 3（`cli:docs/ja/specdojo/` の `rulebooks/`・`recipes/`・`samples/`・`templates/`）。recipe と template があるのは `bps`・`cdfd-uc`・`dmd` で、残り 4 種は rulebook が `not-needed` と宣言している。
- 突き合わせた正本: 型の決まりの正本 4 本、ID・ファイル命名標準、ドキュメント構成ガイド、`cli:docs/specdojo/schemas/v1/gl.schema.yaml`、隣の型（`bes`・`cdfd-overview`・`cdfd`・`mip-index`・`mtp`）の rulebook と sample、前の採点の結果。
- 変えたファイル: この個票だけ。型と `status` は変えていない。
- 結果: 確定してよい 3、直してから確定 3、indie が決める 1。

### 5.2. 型ごとの判定

| 型          | 判定           | 理由                                                                                                                                                                                 |
| ----------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `bes-index` | 確定してよい   | rulebook と sample に矛盾が無く、sample の 10 行は `cdfd-overview` の sample の 10 領域・起点イベントと 1 対 1 で合う。残る直しは実在しない選択肢への言及 1 件で、書く内容を変えない |
| `bps`       | 確定してよい   | rulebook・recipe・sample・template の章と表の列がそろい、sample のトリガーと受領情報は `bes-index` の sample の行と合う。残る直しは禁止事項の理由の欄 2 件だけである                 |
| `cdfd-uc`   | 確定してよい   | template の骨組み、sample の図と表、rulebook の決まりが合い、参照する隣の rulebook の章名はすべて実在する。ケース ID・領域 ID・図の題は `cdfd-overview` の sample と合う             |
| `gl`        | 直してから確定 | rulebook が示す参照検査のコマンドは specdojo-cli のリポジトリにしか無いパスで、利用者のリポジトリでは動かない。書いた用語集を確かめる手順なので、確定の前に直す                      |
| `dmd-index` | 直してから確定 | rulebook の本文は `recipe`・`template` の要否を未判断と書くが、Frontmatter は両方 `not-needed` で、矛盾する。本文自身が「ready 化前に解消する」と書いている                          |
| `dmd`       | indie が決める | `<term>` を「用語集の論理名キー」とする決まりが、`gl` の型に無い項目を指す。同じ文言がほかの 10 本の rulebook にもあり、直す範囲を選ぶ必要がある                                     |
| `dss`       | 直してから確定 | rulebook の配置と ID の文が、プロダクト成果物の ID にも project ID を付けると読める。ID は確定の後に変えると参照が切れる                                                             |

### 5.3. 直すことの一覧

確定の前に直すもの:

| No  | 型          | 場所                                                            | 問題                                                                                                                                                                                                                                                                     | 直し方の案                                                                                                                                                                                      |
| --- | ----------- | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| F1  | `gl`        | `cli:docs/ja/specdojo/rulebooks/gl-rulebook.md` の 65 行        | 参照検査が `node packages/docs-lint/bin/specdojo-docs-lint.js glossary-references` で、`packages/docs-lint/` は specdojo-cli にしか無い。構造検査の `npm run validate:schema:file` も、利用者のリポジトリの `package.json` には無い（この project のリポジトリにも無い） | 構造検査を `npx specdojo-docs-lint yaml-schema --schema docs/specdojo/schemas/v1/gl.schema.yaml --data <対象.yaml>`、参照検査を `npx specdojo-docs-lint glossary-references <対象.yaml>` にする |
| F2  | `dmd-index` | `cli:docs/ja/specdojo/rulebooks/dmd-index-rulebook.md` の 23 行 | `_UNDECIDED_` の箇条書きが `recipe`・`template` の要否を未判断と書き、7・9 行の `not-needed` と矛盾する。扱い先とする PJR-WYTX は 2026-11-29 に完了済みで、同梱の型に project の登録簿の ID が残っている。前の採点も minor の finding 2 件で同じ点を指している           | 23 行の箇条書きを消す。`not-needed` の理由を残すなら、`dss` の rulebook と同じ形で「章構成・判断基準・完成例が揃うため、`recipe`・`template` は `not-needed` とする」と書く                     |
| F3  | `dss`       | `cli:docs/ja/specdojo/rulebooks/dss-rulebook.md` の 45 行       | 「プロダクト成果物は…、プロジェクト限定なら…に置き、ID は `<project-id>:dss-<term>` とします」が、プロダクト成果物の ID にもかかる。ID・ファイル命名標準の「一つの題材で通しの文書を作るときのID」は、`docs/ja/product/` の配下に namespace を付けないと定めている       | 文を分ける。「プロダクト成果物は `docs/ja/product/040-system-design/` に置き、ID は `dss-<term>` とします。プロジェクト限定なら…に置き、ID は `<project-id>:dss-<term>` とします」              |

indie が決めるもの:

| No  | 型    | 場所                                                      | 選ぶこと                                                                                                                                                                                                                                                                                                                                                                                                                                          | 選択肢                                                                                                                                                                                                                                                  | お勧め                                                                                                                                       |
| --- | ----- | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| D1  | `dmd` | `cli:docs/ja/specdojo/rulebooks/dmd-rulebook.md` の 43 行 | `<term>` は「用語集(GL)の論理名キー」で、用語集が無ければ「用語集を作るときにそのキーを登録します」とある。`gl` の型の用語は `tm-` の ID と `term` だけを持ち、schema は項目の追加を許さないため、登録先が無い。sample の `credit-data` も `gl` の sample に無い。同じ文言が `mtp`・`cop`・`otp`・`opd`・`opr` と、テストの一覧の型 5 本（`atc-index`・`etc-index`・`itc-index`・`stc-index`・`utc-index`）の、合わせて 10 本の rulebook にもある | A: `dmd` の 43 行だけを「対象のデータ領域を表す英小文字 kebab-case の名詞句（例: `order-data`）。用語集に同じ概念の用語があれば、その呼び方に合わせる」に直して確定し、残り 10 本は別の todo で直す。B: 今のまま確定し、11 本をまとめて別の todo で直す | A。直すのは 1 行で、既に付けたファイル名と ID は変わらない。`gl` と `dmd` を同じ回に確定するなら、2 つの型の間の食い違いを残さないほうがよい |

確定の後でよいもの（書く内容を変えず、利用者が困らない）:

- `bes-index`: `cli:docs/ja/specdojo/rulebooks/bes-index-rulebook.md` の 43 行の「BES 作成ルールの行削除の選択肢は本一覧では採りません」。`bes` の rulebook に行を削除する選択肢は無い。この句を消す。
- `bes-index`: `bes` の rulebook の 29 行は一覧を「業務イベント一覧（BEL）」と略し、`bes-index` の rulebook は「BES Index」と書く。どちらかにそろえる。
- `bps`: `cli:docs/ja/specdojo/rulebooks/bps-rulebook.md` の 150・151 行と、`dmd-index` の rulebook の 89 行は、禁止事項の理由が `-` である。Rulebook 記述標準の「禁止事項の章の形」は 1 行に理由を書くと定めている。
- `dmd`: rulebook の 45 行は H1 を `# データ移行設計: <対象名>` と定め、template の 18 行は `# _DELIVERABLE_NAME_` である。成果物カタログの名前をこの形にしないと H1 が合わない。template の H1 を `# データ移行設計: _TARGET_NAME_` のようにするか、rulebook にカタログの名前の付け方を足す。

### 5.4. 型の要点

- `bes-index`（業務イベント一覧）: `cdfd-overview` のプロセス領域を起動する出来事を、1 行 1 件の過去形で一覧にする入口の文書。列は 8 つの固定で、イベント ID は `bes-<event>`、廃止しても行を残し ID を再利用しない。1 行で発生の境界を決められない出来事だけを個別の `bes` へ詳細化する。
- `bps`（業務プロセス仕様）: `cdfd` の 1 つのプロセス領域のうち、共通の起点と業務成果を持つ流れを 1 文書にする。章は概要・トリガー・前提条件・入力・処理・出力・例外・検証の 8 つが固定で、文書内の ID は `T-01`・`S-01`・`E-01`。くり返す業務だけを扱い、移行は `mip-index` と `dmd` に任せる。
- `cdfd-uc`（概念データフロー図・ユースケース別）: `cdfd-overview` が選んだケース ID（`C-<nn>`）1 件の流れを、役割の表とシーケンス図（D2 か Mermaid）で示す。順序と受け渡しの正本は図で、例外時の戻りは絞らずすべて描く。共用する領域の内部は 1 か所だけで描き、ほかでは 1 ノードにする。
- `gl`（用語集）: 概念の意味と境界を YAML で定める意味の正本。ファイルは `gl-<対象領域>.yaml`、用語 ID は `tm-<領域>-<概念>` で、確定・参照済みの ID は改名しない。`category` と `relatedTerms` は同じ用語集の ID に限り、翻訳を除いて同じ概念を複数の用語集に定義しない。
- `dmd-index`（データ移行設計の入口）: 移行の共通方針・`run_id` 規約・検証の共通方針・対象一覧を持ち、対象別の `dmd-<term>` へ導く。章は 6 つが順序固定で必須。小さな移行では作らずに `dmd-<term>` だけで済ませられる。
- `dmd`（対象別データ移行設計）: データ領域ごとに、対象・マッピング・変換・除外・手順・再実行性・検証を、再実行しても同じ結果になる形で定める。章は 10 個が文言ごと固定で、検証は差分 0 か許容差 ε で合否を決める。手入力の移行でも章と列を省かず、読み替えの表に従う。
- `dss`（デザインシステム）: GUI に共通するトークン・部品・レイアウト・状態表示・アクセシビリティの設計の規則を定める。章は 8 つが必須で、規則は `dss-<カテゴリ>-<連番>` の ID で追う。画面ごとの項目と操作は `uis`、測れる目標は操作性要件に任せ、正本が外にあれば転載せず参照する。

### 5.5. 確かめられなかったこと

- `gl` の sample への構造検査と参照検査のコマンドは、executor の権限で実行できなかった。代わりに、sample の `category` と `relatedTerms` の ID がすべて同じファイルにあること、ルートと用語のキーが schema の定義に収まることを目で確かめた。構造検査は親の検証（`cli:validate-schema`）が流す。

## 6. 関連ドキュメント

- 対象の rulebook: [[specdojo:bes-index-rulebook]]・[[specdojo:bps-rulebook]]・[[specdojo:cdfd-uc-rulebook]]・[[specdojo:gl-rulebook]]・[[specdojo:dmd-index-rulebook]]・[[specdojo:dmd-rulebook]]・[[specdojo:dss-rulebook]]
- 型の決まりの正本: [[specdojo:rulebook-authoring-standard]]・[[specdojo:sample-authoring-standard]]・[[specdojo:template-authoring-standard]]・[[specdojo:kata-guide]]・[[specdojo:id-and-file-naming-standard]]
- F2 が挙げる完了済みの項目: [[prj-0001:pjr-wytx-kata-slim-sample-template]]
