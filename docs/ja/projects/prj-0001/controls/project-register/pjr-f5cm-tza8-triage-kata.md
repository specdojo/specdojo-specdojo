---
specdojo:
  id: prj-0001:pjr-f5cm-tza8-triage-kata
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
  registered_at: "2026-12-24T21:17:47Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-24T21:54:07Z"
  conclusion: 型 16 文書の重い指摘 33 件を原文と照らし、直し 22 件と判断が要る問い 2 件にまとめた
  derived_from:
    - PJR-TZA8
  commit_type: docs
  commit_scope: register
---

# PJR-F5CM 要修正の指摘の照合: rulebook・recipe・カタログのひな形

## 1. 概要

採点で要修正になった型の重い指摘を原文と照らし、直しの一覧を作る。型は直さない

## 2. 入力

- PJR-TZA8 の要修正の指摘の照合は、2026-12-24 に indie が承認した。手直しは、直す内容の一覧を indie に見せてから行う
- 採点の記録と照らす文書は、この作業の範囲では読むだけにする

## 3. 完了条件

- 「対象」の 16 文書について、採点の記録（`docs/ja/projects/prj-0001/execution/grade/results/` の下の YAML）の `findings` のうち `severity` が `blocker` と `major` のものを、1 件ずつ文書の本文・参照先の文書・実装と照らしてある。`_TODO_` や `_ASSUMPTION_` が残ることだけを言う指摘は除く。
- 指摘ごとに、文書名、指摘の番号、判定、根拠（見たファイルと見出し、または実装のシンボル）、直す案を 1 文で、対応結果の表に書いてある。判定は「当たり」「一部だけ当たり」「外れ」「判断が要る」の 4 つとする。
- 指摘の文面や採点の点数を根拠にしない。原文を開いて確かめ、確かめられなかったものは「未確認」とし、理由を書く。
- 同じ原因の指摘（同じ文書の中の重なり、文書どうしの食い違いの両側、完成例と型で共通のもの）は 1 つの直しにまとめ、どの文書をそろえればよいかを書く。
- 「判断が要る」には、事実を新しく決めないと直せないもの、確定済み（`ready`）の文書の意味を変えるもの、担当・決裁者・方針を決めるものを入れ、選べる案を 2〜3 個とお勧めを書く。
- 直す優先の順（読み手が誤って動くもの、型の適用で必要な文書が漏れるもの、文書の間の食い違い、読みやすさ）で、直しの一覧をまとめてある。
- この個票のほかのファイルは変えない。文書・型・実装・設定の手直しはしない。手直しは indie が一覧を見てから別に行う。
- 変えた範囲の整形と Markdown の lint が通る。全件のテストは親の検証で確かめ、executor は流さない。

## 4. 作業内容

| No  | 作業                                 | 担当 | 状態 | メモ                                              |
| --- | ------------------------------------ | ---- | ---- | ------------------------------------------------- |
| 1   | 対象の指摘を集める                   | DEV  | done | 16 文書の 33 件。除いた指摘はない                 |
| 2   | 1 件ずつ本文・参照先・実装と照らす   | DEV  | done | 当たり 26、一部だけ当たり 3、外れ 0、判断が要る 4 |
| 3   | 直しの一覧と判断が要るものをまとめる | DEV  | done | 直し 22 件（R-01〜R-22）、判断 2 件（Q-01・Q-02） |

### 対象

| 文書                                                                            | 指摘の件数 | 採点の記録                                                    |
| ------------------------------------------------------------------------------- | ---------- | ------------------------------------------------------------- |
| `cli:docs/ja/specdojo/templates/dct-architecture-template.yaml`                 | 3          | `cli/specdojo.dct-architecture-template.yaml`                 |
| `cli:docs/ja/specdojo/templates/dct-business-acceptance-criteria-template.yaml` | 1          | `cli/specdojo.dct-business-acceptance-criteria-template.yaml` |
| `cli:docs/ja/specdojo/templates/dct-data-model-cdsd-template.yaml`              | 1          | `cli/specdojo.dct-data-model-cdsd-template.yaml`              |
| `cli:docs/ja/specdojo/templates/dct-data-model-cdt-template.yaml`               | 1          | `cli/specdojo.dct-data-model-cdt-template.yaml`               |
| `cli:docs/ja/specdojo/templates/dct-data-model-sld-template.yaml`               | 4          | `cli/specdojo.dct-data-model-sld-template.yaml`               |
| `cli:docs/ja/specdojo/templates/dct-external-interface-specs-template.yaml`     | 3          | `cli/specdojo.dct-external-interface-specs-template.yaml`     |
| `cli:docs/ja/specdojo/templates/dct-migration-planning-template.yaml`           | 4          | `cli/specdojo.dct-migration-planning-template.yaml`           |
| `cli:docs/ja/specdojo/templates/dct-non-functional-requirements-template.yaml`  | 1          | `cli/specdojo.dct-non-functional-requirements-template.yaml`  |
| `cli:docs/ja/specdojo/templates/dct-operations-template.yaml`                   | 1          | `cli/specdojo.dct-operations-template.yaml`                   |
| `cli:docs/ja/specdojo/rulebooks/dct-rulebook.md`                                | 1          | `cli/specdojo.dct-rulebook.yaml`                              |
| `cli:docs/ja/specdojo/templates/dct-system-acceptance-criteria-template.yaml`   | 2          | `cli/specdojo.dct-system-acceptance-criteria-template.yaml`   |
| `cli:docs/ja/specdojo/templates/dct-test-specs-template.yaml`                   | 1          | `cli/specdojo.dct-test-specs-template.yaml`                   |
| `cli:docs/ja/specdojo/rulebooks/pjr-rulebook.md`                                | 1          | `cli/specdojo.pjr-rulebook.yaml`                              |
| `cli:docs/ja/specdojo/recipes/prj-fact-ledger-recipe.md`                        | 3          | `cli/specdojo.prj-fact-ledger-recipe.yaml`                    |
| `cli:docs/ja/specdojo/rulebooks/prj-fact-ledger-rulebook.md`                    | 3          | `cli/specdojo.prj-fact-ledger-rulebook.yaml`                  |
| `cli:docs/ja/specdojo/recipes/prj-stakeholder-register-recipe.md`               | 3          | `cli/specdojo.prj-stakeholder-register-recipe.yaml`           |

## 5. 対応結果

### 5.1. まとめ

16 文書の重い指摘 33 件を、文書の本文・参照先・実装と照らした。文書・型・実装・設定は直していない。

| 判定           | 件数 |
| -------------- | ---- |
| 当たり         | 26   |
| 一部だけ当たり | 3    |
| 外れ           | 0    |
| 判断が要る     | 4    |

- 「未確認」の指摘と、`_TODO_`・`_ASSUMPTION_` だけを理由に除いた指摘はない。
- 先に直すとよいのは、事実の台帳の扱いの分け方（R-01〜R-03）である。範囲や業務の流れが変わる場合でも、答えを待たずに進めてよいと読める。
- 判断が要る 4 件は、非推奨の `atc-index` の扱い（Q-01）と、ステークホルダー登録簿への利用者の載せ方（Q-02）の 2 つの問いにまとまる。
- `ready` の文書を直すものは、事実に合わせるだけの場合も、直しの前に人の了承を得る。

### 5.2. 直しの一覧（優先の順）

「そろえる文書」は日本語版の名前で書く。`cli:docs/en/specdojo/` の英語版にも同じ記述があるため、同時に直す。

#### 5.2.1. 読み手が誤って動くもの

| No   | 直すこと                                                                                                                                                                                | そろえる文書                                                                            | 対象の指摘                                                              |
| ---- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| R-01 | 文書の組み合わせ・範囲・業務の流れが変わる場合は、`question`（仮置き）に当てず必ず待つと、分け方の先頭で決める。recipe の分け方も、扱いの 4 つの名前と条件をこれに合わせる              | `prj-fact-ledger-rulebook`、`prj-fact-ledger-recipe`                                    | `prj-fact-ledger-rulebook` F003・F004、`prj-fact-ledger-recipe` F010    |
| R-02 | レビュー観点「仮置きの妥当さ」で、rulebook の「上げずに進めてよい条件」の 3 つすべてを確かめる                                                                                          | `prj-fact-ledger-recipe`                                                                | F003                                                                    |
| R-03 | 仕上げチェックを「答えを待つ行が左右する章と値を、まだ書いていない」に替える                                                                                                            | `prj-fact-ledger-recipe`                                                                | F004                                                                    |
| R-04 | `base_path`・`path`・`evidence_refs.path` に `<repo>:` の形も書けると、項目の表とパスの解決の規則に足す                                                                                 | `dct-rulebook`                                                                          | F006                                                                    |
| R-05 | `targets` は通常 1 件、`cross-deliverable-check` は 2 件以上とし、`*-authoring` は新しい型の ID を 1 件書いて手本は `sources` に置くと書く。PJR-GVMG の R-01 と同じ原因なので一緒に直す | `pjr-rulebook`（`ready`）                                                               | F005                                                                    |
| R-06 | `opd-index` と `opr-index` の `rulebook` を、`specdojo:opd-index-rulebook` と `specdojo:opr-index-rulebook` に替える                                                                    | `dct-operations-template`                                                               | F006                                                                    |
| R-07 | `ifx-api-_TERM_` の `note` を「連携の目的を表す名前」に替える                                                                                                                           | `dct-external-interface-specs-template`                                                 | F009                                                                    |
| R-08 | 概念データストアは「業務で保持・参照する情報の集合」、保管場所は「現物と電子データの両方の置き場」と `overview` に書く。成果物リファレンスの概要も同じ文に直す                          | `dct-data-model-cdsd-template`、`dct-data-model-sld-template`、`deliverables-reference` | `dct-data-model-cdsd-template` F005、`dct-data-model-sld-template` F008 |

#### 5.2.2. 型の適用で必要な文書や内容が漏れるもの

このほか Q-02 も、この区分に入る。

| No   | 直すこと                                                                                                                                                                                                               | そろえる文書                            | 対象の指摘 |
| ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- | ---------- |
| R-09 | `ifx-cmd-_TERM_`（`specdojo:ifx-cmd-rulebook`、`ifx-index` に依存）の項目を足す                                                                                                                                        | `dct-external-interface-specs-template` | F008・F010 |
| R-10 | `tsd-index`（`specdojo:tsd-index-rulebook`）の項目を足し、`tsd-_TERM_` の名前・概要・`note`・完了条件を技術領域ごとの詳細定義に直す。規模ごとの一覧を固定した `cli:tests/src/catalog/catalog-sizes.test.ts` も合わせる | `dct-architecture-template`             | F005・F008 |
| R-11 | `dmd-_TERM_`（`specdojo:dmd-rulebook`、`dmd-index` に依存）の項目を足す                                                                                                                                                | `dct-migration-planning-template`       | F005       |
| R-12 | `mtp-index` に `rulebook: specdojo:mtp-rulebook` を足す                                                                                                                                                                | `dct-migration-planning-template`       | F007       |
| R-13 | 完了条件に、値の選定条件、隣の値との境界、正本の値との対応を確かめることを足す                                                                                                                                         | `dct-data-model-cdt-template`           | F007       |
| R-14 | 完了条件を、置くもの・共有の有無・寿命・消してよいかの 4 点に替える。[[prj-0001:dct-data-model-cdsd]] の `sld-specdojo` の文を使える                                                                                   | `dct-data-model-sld-template`           | F004       |
| R-15 | 事実の行を直したり取り下げたりしたら、台帳を `based_on` に持つ文書を探して値を直すと、記述ガイドに 1 行足す                                                                                                            | `prj-fact-ledger-rulebook`              | F002       |

#### 5.2.3. 文書の間の食い違い

R-16〜R-18 の `_TERM_` などを含む依存は、`catalog scaffold` が実体のカタログへ書き出すときに外す（`cli:src/catalog/scaffold.ts` の `filterDeliverable`・`materializeInstance`）。雛形に書いた依存は、人や agent が実体の依存を書くときの手本として効く。

| No   | 直すこと                                                                                                               | そろえる文書                                | 対象の指摘 |
| ---- | ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- | ---------- |
| R-16 | `cnd-_CONTAINER_` は `cxd-_CONTEXT_` に、`cpd-_COMPONENT_` は `cnd-_CONTAINER_` に依存すると書く                       | `dct-architecture-template`                 | F007       |
| R-17 | `sld-_TERM_` は `cdsd-_TERM_` に依存すると書く                                                                         | `dct-data-model-sld-template`               | F003・F009 |
| R-18 | `sac-_TERM_` は `bac-_TERM_` と `nfr-index` に依存すると書き、根拠にする `nfr-<category>` へ替えることを `note` に書く | `dct-system-acceptance-criteria-template`   | F003・F006 |
| R-19 | `mtp-index` の依存に `dmd-index` を足す                                                                                | `dct-migration-planning-template`           | F001       |
| R-20 | `dmd-index` の完了条件から「マッピング」を外し、共通の変換方針と対象一覧を確かめる文にする                             | `dct-migration-planning-template`           | F008       |
| R-21 | `nfr-index` の完了条件から「優先度」を外し、カテゴリごとの目的と代表指標を確かめる文にする                             | `dct-non-functional-requirements-template`  | F005       |
| R-22 | ARC の完了条件を「受入条件が技術的な制約と矛盾せず、設計の入力として参照できること」に替える                           | `dct-business-acceptance-criteria-template` | F008       |

#### 5.2.4. 読みやすさ

この区分に入る重い指摘はない。

### 5.3. 判断が要るもの

| No   | 決めること                                                 | 選べる案                                                                                                                                                            | お勧めと理由                                                                                                                                                                                                           | 決まったら直す文書                                                                          |
| ---- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Q-01 | 非推奨の `atc-index` を、カタログの雛形の `full` に残すか  | (a) 雛形から外す。(b) 残し、理由と使う条件（既存の受入テストの文書を続ける場合など）を `note` に書く。(c) 雛形に残し、`catalog scaffold` では書き出さないようにする | (a)。`full` で scaffold すると、新しい文書の根拠にしないと決めた型で文書が 1 件作られる。受入は `cbt-contracts` のシナリオの契約で扱える。ただし `full` に残すことは PJR-62W3 で決めたため、変えるには改めて判断が要る | `dct-test-specs-template` と `cli:tests/src/catalog/catalog-sizes.test.ts`。(c) は実装も    |
| Q-02 | 概要に書かれた利用者を、ステークホルダー登録簿の行にするか | (a) 行として登録し、概要にある説明の文だけを参照に替える。(b) 行にせず概要への参照とし、rulebook・sample を直す                                                     | (a)。rulebook は利用者を対象に含め、sample も行に載せている。(b) では利用者の期待と合意を追えない                                                                                                                      | `prj-stakeholder-register-recipe`（`ready`）。(b) は rulebook・sample（どちらも `ready`）も |

### 5.4. 判定の表

「根拠」の行番号は、照らした時点の日本語版のファイルの行である。

| 文書                                        | 指摘             | 判定           | 根拠                                                                                                                                                                                                                                                                                                              | 直し |
| ------------------------------------------- | ---------------- | -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---- |
| `dct-architecture-template`                 | F005・F008       | 当たり         | 112〜118 行は `tsd-_TERM_` を「技術スタック一覧」とし、詳細用の `tsd-rulebook` を当てる。`tsd-rulebook`「位置づけ」は一覧を `tsd-index` の担当とし、`tsd-index` の項目は雛形にない                                                                                                                                | R-10 |
| `dct-architecture-template`                 | F007             | 当たり         | 42・67 行の `depends_on` が空。`cnd-rulebook`・`cpd-rulebook` の「推奨 Frontmatter 項目」は上位の図を `based_on` に挙げ、`cpd-rulebook` は実案件での未接続を認めない                                                                                                                                              | R-16 |
| `dct-business-acceptance-criteria-template` | F008             | 当たり         | 30 行は設計が受入条件を満たすことを求める。`bac-rulebook`「位置づけ」は BAC を設計への入力とし、`dct-rulebook`「`done_criteria`」は成果物が達成した状態を書くとする                                                                                                                                               | R-22 |
| `dct-data-model-cdsd-template`              | F005             | 当たり         | 27 行は「情報の保管場所」。`cdsd-rulebook`「位置づけと用語定義」は情報の集合とし、物理的な保管場所と一対一とは限らないとする。`deliverables-reference` 247 行も同じ誤り                                                                                                                                           | R-08 |
| `dct-data-model-cdt-template`               | F007             | 当たり         | 34〜39 行の完了条件は分類名・説明と実装の基礎だけ。`cdt-rulebook`「値の業務的意味と使い分けの要件」は選定条件と境界を必須とし、「禁止事項」は名称の言い換えだけの説明を禁じる                                                                                                                                     | R-13 |
| `dct-data-model-sld-template`               | F003・F009       | 当たり         | 26 行の `depends_on` が空。`sld-rulebook`「推奨 Frontmatter 項目」は `based_on` を必須とし、`depends_on` の推移閉包内に限る。F003 は上流を業務データ辞書とするが、rulebook が例に挙げるのは CDSD                                                                                                                  | R-17 |
| `dct-data-model-sld-template`               | F004             | 当たり         | 32〜37 行の完了条件に、共有の有無と削除の可否がない。`sld-rulebook`「保管場所一覧の標準列」は両方を列に置き、「禁止事項」は欠落を禁じる                                                                                                                                                                           | R-14 |
| `dct-data-model-sld-template`               | F008             | 当たり         | 27 行は「物の物理的な保管場所」。`sld-rulebook`「全体方針」はディレクトリや端末ローカルの領域も対象とする。`deliverables-reference` 248 行も同じ誤り                                                                                                                                                              | R-08 |
| `dct-external-interface-specs-template`     | F008・F010       | 当たり         | 項目は `ifx-index`・`ifx-api`・`ifx-file`・`ifx-msg` の 4 つ。`ifx-index-rulebook`「本文要件」は `kind` にコマンドを含み、`ifx-cmd-rulebook` もある                                                                                                                                                               | R-09 |
| `dct-external-interface-specs-template`     | F009             | 当たり         | 47 行は外部システム名の略称。`ifx-api-rulebook` 21・35 行は 1 連携 1 ファイルとし、名前は連携の目的を表すとする                                                                                                                                                                                                   | R-07 |
| `dct-migration-planning-template`           | F001             | 当たり         | 77〜78 行の依存は `mip-index` だけ。`mtp-rulebook`「位置づけ」は `dmd-index` からマッピング・変換・検証の内容を受ける                                                                                                                                                                                             | R-19 |
| `dct-migration-planning-template`           | F005             | 当たり         | 項目は index の 5 件だけ。`dmd-index-rulebook`「全体方針」は対象別の詳細を `dmd-<term>` に委ね、`dmd-rulebook` もある                                                                                                                                                                                             | R-11 |
| `dct-migration-planning-template`           | F007             | 一部だけ当たり | 74〜81 行に `rulebook` がないのは当たり。指摘は `undecided` か `not-needed` を勧めるが、`mtp-rulebook` が `mtp-index` を対象に含むので、その ID を書くのが正しい                                                                                                                                                  | R-12 |
| `dct-migration-planning-template`           | F008             | 当たり         | 58 行はマッピングを求める。`dmd-index-rulebook`「禁止事項」は個別の変換仕様の重複を禁じ、`dmd-rulebook`「位置づけ」はマッピングを `dmd-<term>` に置く                                                                                                                                                             | R-20 |
| `dct-non-functional-requirements-template`  | F005             | 当たり         | 23 行はカテゴリの優先度を求める。`nfr-index-rulebook`「本文要件」「カテゴリ一覧」にあるのは目的と代表指標で、`nfr-index-sample` にも優先度はない                                                                                                                                                                  | R-21 |
| `dct-operations-template`                   | F006             | 当たり         | 22 行は `opd-rulebook`、70 行は `opr-rulebook`。`opd-rulebook`「全体方針」は対象を `opd-<term>` だけとし、`opd-index-rulebook`・`opr-index-rulebook` が別にある                                                                                                                                                   | R-06 |
| `dct-rulebook`                              | F006             | 当たり         | 70・112・164・173・174 行は `<repo>:` に触れず、174 行は schema が先頭 `/` を必須とすると書く。`dct.schema.yaml` の `base_path`・`path`・`EvidenceRef` と `src/shared/catalog-paths.ts` の `isRepoQualifiedPath`・`resolveBasePath` は `<repo>:` を受け付ける                                                     | R-04 |
| `dct-system-acceptance-criteria-template`   | F003・F006       | 当たり         | 17 行の `depends_on` が空。`sac-rulebook`「推奨 Frontmatter 項目」は NFR・BAC などの `based_on` を必須とし、`depends_on` の範囲内とする                                                                                                                                                                           | R-18 |
| `dct-test-specs-template`                   | F009             | 判断が要る     | 124〜131 行は `full` に `atc-index` を置く。7〜8 行のコメントは例外と書くが、残す理由と使う条件はない。`atc-index-rulebook` は `deprecated` で、新しい文書の根拠にしないとする                                                                                                                                    | Q-01 |
| `pjr-rulebook`                              | F005             | 一部だけ当たり | 170 行の「1 件だけ必須」は、`cross-deliverable-check` に 2 件以上を求める `register-item-frontmatter.schema.yaml` と `src/register/approach.ts` の `validateRegisterApproachTargets` に反する。`*-authoring` の 2 件目以降は、`command-reference-register` が非推奨の旧入力とするため、複数可と書くのは適切でない | R-05 |
| `prj-fact-ledger-recipe`                    | F003             | 当たり         | 171 行が確かめるのは、`prj-fact-ledger-rulebook`「足りない事実の扱い」の 3 条件のうち 1 つ目だけ                                                                                                                                                                                                                  | R-02 |
| `prj-fact-ledger-recipe`                    | F004             | 当たり         | 178 行は左右する文書を書き始めていないこととする。rulebook 114 行は左右される文書・章・値だけを書かず、ほかの部分は進めてよいとする                                                                                                                                                                               | R-03 |
| `prj-fact-ledger-recipe`                    | F010             | 当たり         | 127 行の分け方は、根拠の有無、お金・法令・個人情報などの条件、範囲や流れが変わる場合の扱いを示さない                                                                                                                                                                                                              | R-01 |
| `prj-fact-ledger-rulebook`                  | F002             | 一部だけ当たり | 「記述ガイド」に、事実の行を直したときの手順がない。ただし、台帳を入力にした文書は 63 行の `based_on` で探せ、改訂の追従は [[specdojo:document-metadata-standard\|ドキュメントメタ情報標準]] にも一般の規則がある                                                                                                 | R-15 |
| `prj-fact-ledger-rulebook`                  | F003・F004       | 当たり         | 107 行は上から順に最初に当たった扱いにするとする。113 行の `question`（仮置き）に範囲や流れが変わる場合の除外がなく、114 行の「必ずこれにする」より先に当たる                                                                                                                                                     | R-01 |
| `prj-stakeholder-register-recipe`           | F002・F005・F007 | 判断が要る     | 50 行は利用者を写さず参照に替えるとする。`prj-stakeholder-register-rulebook`「全体方針」は利用に関わる人を対象に含め、`prj-stakeholder-register-sample` は家族利用者を行に載せる。recipe 自身の「深掘り手順」も、一覧にない集団を足すとする                                                                       | Q-02 |

### 5.5. 残課題

- indie が R-01〜R-22 のうち直す範囲を選び、Q-01・Q-02 を決める。手直しはその後に別の項目で行う。
- 雛形と同じ文は prj-0001 のカタログにも写っている。R-13・R-19・R-20・R-21・R-22 を直すときは、`dct-data-model-cdt`・`dct-migration-planning`・`dct-non-functional-requirements`・`dct-business-acceptance-criteria` も合わせるかを決める。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-tza8-regrade-changed-deliverables]]
