---
specdojo:
  id: prj-0001:pjr-ts6k-sysd-sample
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: low
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-28T01:40:42Z"
  due_on: null
  completed_at: "2026-12-28T17:22:36Z"
  conclusion: 個別のシステム設計の見本を、共通設計と子設計の 2 本で日英に足した。0.23.0 に入る。採点と確定は残る。
  derived_from:
    - PJR-V3F0
  commit_type: feat
  commit_scope: kata
---

# PJR-TS6K 個別のシステム設計（sysd）の見本を作る

## 1. 概要

章の構成が任意で書き始めにくい sysd に、完成例の sample を足す。

## 2. 入力

- 由来: PJR-V3F0（Fable のレビュー）と、indie の決定（2026-12-28、R3）。`sysd` の型は sample が無いまま確定し、sample は後で作る
- specdojo-cli の製品文書に、実際の個別のシステム設計が 8 件ある
- 入れる版: 0.23.0。間に合わなければ次の版でよい

## 3. 完了条件

- 個別のシステム設計の sample が、sample の記述標準と共通の題材（駄菓子屋の販売管理）に沿ってあり、rulebook の 8 つの観点を追える。
- 製品文書の実例を読み、書き方で参考にした点を対応結果に書いてある。製品の中身は写さない。
- rulebook が sample を宣言し、sample は不要とする本文があれば直してある。
- 英語版があり、翻訳元のハッシュが合っている。
- 文書の `status`・`CHANGELOG.md`・保護された設定は変えない。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ                                                                          |
| --- | -------------------------------------- | ---- | ---- | ----------------------------------------------------------------------------- |
| 1   | 由来の項目の対応結果を読み、再現を試す | DEV  | done | PJR-V3F0 の対応結果と、rulebook に `sample` の宣言が無いことを確かめた        |
| 2   | 直してテストを足す                     | DEV  | done | sample 2 本を日本語と英語で足した。文書だけの変更のため、テストは足していない |
| 3   | 対応結果にまとめる                     | DEV  | done | -                                                                             |

## 5. 対応結果

個別のシステム設計の sample を、hub と子設計の 2 本で作った。全件のテストと lint は親の検証で確かめる。

### 5.1. 実施内容

rulebook の本文要件は hub と子設計で求める観点が違う。1 本では、子設計一覧と、設定・失敗時の詳しい書き方を同時に示せないため、2 本に分けた。

| 対象（`cli:docs/ja/specdojo/` と `cli:docs/en/specdojo/`） | 内容                                                                                           |
| ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `samples/sysd-head-office-product-lookup-sample.md`        | 新規。子設計の例。本部の商品マスタを照会して明細に加える設計。単独設計を書くときの手本にもなる |
| `samples/sysd-head-office-sample.md`                       | 新規。hub の例。本部との通信に共通する方針・境界と、子設計の選び方                             |
| `rulebooks/sysd-rulebook.md`                               | `sample` に 2 本を宣言した。書く機会の多い子設計を先頭（既定例）に置いた                       |
| `references/deliverables-reference.md`                     | `sysd-<term>` の行の型の列に、2 本へのリンクを足した                                           |

rulebook の本文が不要としているのは recipe と template だけで、sample を不要とする文は無かったため、本文は変えていない。英語版は、上の 4 文書とも翻訳元のハッシュを今の原文に合わせた。

### 5.2. rulebook の観点との対応

次の表は、rulebook の 8 つの観点と、それを追える sample の章の対応を示す。

| 観点                         | hub                                        | 子設計                                    |
| ---------------------------- | ------------------------------------------ | ----------------------------------------- |
| 目的・適用範囲               | 目的・適用範囲                             | 目的・適用範囲                            |
| 設計方針・採用理由           | 設計方針・採用理由                         | 設計方針・採用理由                        |
| 責務分担・境界               | 責務分担・境界                             | 責務分担・境界                            |
| 全体構成・主要フロー         | 全体構成                                   | 全体構成・主要フロー                      |
| 設定・インターフェース       | 設定・失敗時・セキュリティの参照先（導線） | 設定・インターフェース                    |
| 失敗時・再実行・セキュリティ | 設定・失敗時・セキュリティの参照先（導線） | 失敗時・再実行・セキュリティ              |
| 子設計一覧                   | 子設計一覧                                 | 対象外（rulebook は子設計に求めていない） |
| 検証観点・関連文書           | 検証観点・関連文書                         | 検証観点・関連文書                        |

### 5.3. 製品文書の実例で参考にした点

個別のシステム設計 8 件のうち、[[sysd-agent-settings]]・[[sysd-codex-agent-settings]]・[[sysd-antigravity-agent-settings]]・[[sysd-orchestrator-agent-settings]]・[[sysd-job-execution]] の 5 件は全文を読んだ。残りの 3 件（`sysd-claude-agent-settings`・`sysd-opencode-agent-settings`・`sysd-github-copilot-agent-settings`）は、章の構成と `part_of` だけを見た。製品の中身は写していない。

- hub は共通の目的・境界と子設計一覧に絞り、規範は横断ルールの Rule ID で指す（`sysd-agent-settings`）。
- 責務の表に「責務外」の列を置き、境界を読み取れるようにする（`sysd-agent-settings`・`sysd-orchestrator-agent-settings`）。
- 子設計は冒頭で親設計に委ねる範囲を示し、固有の判断だけを書く（`sysd-codex-agent-settings`・`sysd-antigravity-agent-settings`）。
- 選んだ方式だけでなく、ほかの方式を選ぶ条件も書く（`sysd-codex-agent-settings`）。
- 検証の章で、制約・検証先・期待結果を 1 行にそろえる（`sysd-job-execution`・`sysd-agent-settings`）。
- 反対に、設定ファイルの全文と長い手順は sample に入れていない。rulebook が正本と手順書への導線にとどめるよう求めているためである。

### 5.4. CHANGELOG に書く事項

- 区分「追加」: 「個別のシステム設計の型（`sysd`）に、完成例を 2 本足しました。駄菓子屋の販売管理を題材に、共通設計（hub）の `sysd-head-office-sample` と、子設計の `sysd-head-office-product-lookup-sample` で、章の分け方と書く深さを確かめられます。rulebook の決まりは変わらないため、すでに書いた文書は直さなくてかまいません（PJR-TS6K）。」

### 5.5. 申し送り

- sample 2 本の `status` は `draft` である。`ready` の `sysd-rulebook` が `draft` の sample を引くため、`index kata-column --check` が警告を 2 件出す（終了コードは変わらない）。人が確定すると消える。
- `sysd-index-sample` の関連ドキュメントの行には、2 本へのリンクを足していない。確定済みの sample で、完了条件にも無いためである。足すかは次に直すときに決める。

## 6. 関連ドキュメント

- [[prj-0001:pjr-v3f0-kata-confirm-review-project-trace]]（由来）
- [[specdojo:sysd-rulebook]]
- [[specdojo:sample-authoring-standard]]
- [[specdojo:translation-standard]]
