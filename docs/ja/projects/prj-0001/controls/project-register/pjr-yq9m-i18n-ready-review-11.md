---
specdojo:
  id: prj-0001:pjr-yq9m-i18n-ready-review-11
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-22T16:29:33Z"
  completed_at: "2026-12-22T22:35:05Z"
  conclusion: 第 11 組の英語版を Fable が原文と突き合わせて直し、feature/v0.20.0-i18n に入った。
  derived_from:
    - PJR-CYHR
---

# PJR-YQ9M ready の英語版を別の種類の agent がレビューする（第 11 組／12）

## 1. 概要

claude の opus が訳した第 11 組の 16 件を、fable が原文との照合と英語だけの通読で確かめて直す

## 2. 入力

- レビューの手順は PJR-480W の対応結果の「全件に使うレビュー手順案」による
- 2026-12-23 に indie が、訳した agent と別の種類の agent によるレビューを提案した

- 2026-12-23 に indie の依頼で、レビューの担い手を codex から fable に替えた

## 3. 完了条件

第 11 組の英訳（同じ番号の「英訳する」の項目）が cli の `feature/v0.20.0-i18n` に入った後に行う。原文は `cli:docs/ja/` の同じパス。

- 次の 16 件の全文を、原文と 1 文ずつ（表はセルごと、図・コードは訳した行ごとに）照合し、主体・動作・強さ・条件・例外・数値・範囲の食い違いと、抜け・足しすぎを直してある。
  - `cli:docs/en/specdojo/rulebooks/sf-rulebook.md`
  - `cli:docs/en/specdojo/samples/sf-sample.md`
  - `cli:docs/en/specdojo/rulebooks/sf-index-rulebook.md`
  - `cli:docs/en/specdojo/samples/sf-index-sample.md`
  - `cli:docs/en/specdojo/samples/sld-sample.md`
  - `cli:docs/en/specdojo/recipes/sysd-critical-flows-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/sysd-critical-flows-rulebook.md`
  - `cli:docs/en/specdojo/samples/sysd-critical-flows-sample.md`
  - `cli:docs/en/specdojo/templates/sysd-critical-flows-template.md`
  - `cli:docs/en/specdojo/recipes/sysd-cross-cutting-policy-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/sysd-cross-cutting-policy-rulebook.md`
  - `cli:docs/en/specdojo/samples/sysd-cross-cutting-policy-sample.md`
  - `cli:docs/en/specdojo/templates/sysd-cross-cutting-policy-template.md`
  - `cli:docs/en/specdojo/recipes/sysd-index-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/sysd-index-rulebook.md`
  - `cli:docs/en/specdojo/samples/sysd-index-sample.md`
- 原文を見ずに全文を英語だけで読み、意味が取れない・取り違える箇所を直し、直した差分を原文と照合し直してある。
- 日本語が残っていない。名前を挙げている章が、英語版のある参照先の見出しと同じである。訳語が用語集と翻訳標準に合っている。
- 意味・強さ・範囲の誤りは、原文・直す前・直した訳を対応結果の表に書く。読みやすさだけの直しは、文書ごとの件数だけでよい。
- 2 件以上の文書にある同じ種類の誤りは、翻訳標準か用語集に足す決まりの案として書く。原文の側の誤りや食い違いは、直さずに一覧に書く。
- 日本語の原文・用語集・翻訳標準・`CHANGELOG.md`・保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない。
- 整形・lint と、構造の検査（`cli:tests/docs/specdojo/translations.test.ts`、CLI が動かなければ親の検証に任せる）が通る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                             | 担当        | 状態 | メモ                                                                          |
| --- | -------------------------------- | ----------- | ---- | ----------------------------------------------------------------------------- |
| 1   | 16 件の原文照合                  | DEV (fable) | done | 文単位、表はセルごと、図は訳したラベルの行ごとに照合                          |
| 2   | 英語のみの通読と修正後の再照合   | DEV (fable) | done | 15 件を修正し、直した箇所を原文と照合し直した                                 |
| 3   | 用語・章名・訳し残しの確認と記録 | DEV (fable) | done | 未翻訳の参照先、原文側の論点、決まりの案を対応結果に記録                      |
| 4   | 整形・lint・構造検査             | DEV (fable) | done | Prettier と対象限定の markdownlint を実行。構造検査は親 runner の検証に任せた |

## 5. 対応結果

### 5.1. レビュー範囲

claude の opus が訳した第 11 組を、fable（Claude Fable 5.2）がレビューした。runner のタスク用 worktree の cli で作業した。

完了条件の 16 件を全文照合し、英語だけの通読、修正差分の原文との再照合を行った。数値、ID、コマンド、パス、見出し・表・コードブロックの数と構造、翻訳元の hash と date は変えていない。次表は CLI の `docs/en/specdojo/` からの相対パス。読みやすさ件数は文・セル単位の修正数で、その他の修正を含まない。

| 対象                                              | 全文照合・英語通読 | 読みやすさのみの修正件数 | その他の修正     |
| ------------------------------------------------- | ------------------ | ------------------------ | ---------------- |
| `rulebooks/sf-rulebook.md`                        | 済                 | 2                        | 意味・抜け       |
| `samples/sf-sample.md`                            | 済                 | 3                        | 抜け・用語       |
| `rulebooks/sf-index-rulebook.md`                  | 済                 | 2                        | 意味             |
| `samples/sf-index-sample.md`                      | 済                 | 0                        | 意味・足しすぎ   |
| `samples/sld-sample.md`                           | 済                 | 1                        | 変更なし         |
| `recipes/sysd-critical-flows-recipe.md`           | 済                 | 2                        | 意味・主体・用語 |
| `rulebooks/sysd-critical-flows-rulebook.md`       | 済                 | 0                        | 意味             |
| `samples/sysd-critical-flows-sample.md`           | 済                 | 0                        | 動作             |
| `templates/sysd-critical-flows-template.md`       | 済                 | 0                        | 変更なし         |
| `recipes/sysd-cross-cutting-policy-recipe.md`     | 済                 | 4                        | 変更なし         |
| `rulebooks/sysd-cross-cutting-policy-rulebook.md` | 済                 | 4                        | 意味             |
| `samples/sysd-cross-cutting-policy-sample.md`     | 済                 | 3                        | 強さ・意味       |
| `templates/sysd-cross-cutting-policy-template.md` | 済                 | 1                        | 意味             |
| `recipes/sysd-index-recipe.md`                    | 済                 | 0                        | 意味             |
| `rulebooks/sysd-index-rulebook.md`                | 済                 | 0                        | 意味             |
| `samples/sysd-index-sample.md`                    | 済                 | 3                        | 意味             |

### 5.2. 意味・強さ・範囲・用語の修正

次表は変更箇所の抜粋であり、用語の別正本ではない。

| 対象                                                                                          | 原文                                                          | 直す前                                                                         | 直した訳                                                                               | 種類     |
| --------------------------------------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------- | -------- |
| rulebooks の 5 件（sf、sf-index、sysd-critical-flows、sysd-cross-cutting-policy、sysd-index） | 共通の項目の型・許可値・必須は…を正本とする                   | the types, allowed values, and required status of the common fields            | the types and allowed values of the common fields …, and for which fields are required | 意味     |
| rulebooks/sf-rulebook.md、samples/sf-sample.md（入出力表の列名）                              | 必須性・確定条件                                              | Requirement level and conditions                                               | Requirement level and finalization conditions                                          | 抜け     |
| samples/sf-sample.md（出力の提供先）                                                          | 店番担当・来店客                                              | shopkeeper on duty and shoppers                                                | shopkeeper on duty and visitors                                                        | 用語     |
| samples/sf-index-sample.md（目的と対象範囲）                                                  | 一覧に載せた全機能を初期リリースに含むとはみなさない          | Not every function in the index is regarded as included in the initial release | Do not assume that all the functions in the index are included in the initial release  | 意味     |
| samples/sf-index-sample.md（一覧の後の注記）                                                  | 画面は機能ごとに行を分ける                                    | Each function has its own row even when functions share a screen               | Screens are listed in a separate row for each function                                 | 足しすぎ |
| recipes/sysd-critical-flows-recipe.md（作成前に集める情報、概要のコツ）                       | 対象者と損失、対象者の説明                                    | Intended audience and losses、a description of the intended audience           | Affected people and losses、a description of the affected people                       | 意味     |
| recipes/sysd-critical-flows-recipe.md（全体の作成手順）                                       | 機械が検出する条件と人間が対応する責任を分ける                | from the responsibilities to which humans respond                              | from the responsibilities of the humans who respond                                    | 主体     |
| recipes/sysd-critical-flows-recipe.md（良い例の補償）                                         | 返品の判断を店主へ渡す                                        | to the shop owner                                                              | to the shop representative                                                             | 用語     |
| samples/sysd-critical-flows-sample.md（SU-02 の完了条件）                                     | PM が risk、検証不足を issue へ                               | The PM moves the risk, and the verification gaps, to issues                    | The PM records it as a risk, and the verification gaps as issues                       | 動作     |
| samples/sysd-cross-cutting-policy-sample.md（scp-IDM-001 の要約、MUST）                       | 同じ取引の受付結果を照合してから再送する                      | Resend after reconciling the acceptance result of the same transaction         | Reconcile the acceptance result of the same transaction before resending               | 強さ     |
| samples/sysd-cross-cutting-policy-sample.md、templates/sysd-cross-cutting-policy-template.md  | 例外の入口（見出し）                                          | How to request an exception                                                    | Entry point for exceptions                                                             | 意味     |
| recipes/sysd-index-recipe.md（自動生成物のコツ）                                              | 出力名からコマンドを推測しやすい。script 定義を開いて照合する | It is easy to guess the command from the output name                           | It is tempting to guess the command from the output name                               | 意味     |
| samples/sysd-index-sample.md（正本の移動・廃止）                                              | DEV が参照元のパスを検索して後継へ更新し                      | searches for the paths of the references                                       | searches for the places that refer to the old path                                     | 意味     |

補足は次のとおり。

- 「必須」は、他の組のレビュー済みの作成ルールと同じ形にそろえた。文書の `status` と読み違える `required status` を避ける。
- 重要フローの「対象者」は、事故の影響を受ける人を指す。用語集の「対象者」（intended audience、情報を伝える相手）とは意味が違うため、同じ組の作成ルール・完成例・雛形の affected people に合わせた。
- scp-IDM-001 の要約は、MUST と組み合わせると「必ず再送する」と読めた。照合を必須とする原文の向きに直した。
- 「例外の入口」は、承認済みの例外の一覧と決定簿への入口の節で、申請の手順ではない。作成ルールの “Entry points to …” と同じ語にした。同じ理由で「正本と運用への入口」も “Entry points to authoritative sources and operations” にそろえた（読みやすさの件数に含む）。
- 「来店客」「店舗設定・店舗条件」は、ほかの完成例に多い visitors と、同じ文書の shop にそろえた。

### 5.3. 残した表記と直さなかった判断

本文・表・図のラベル・コメントに日本語の訳し残しはない（16 件で日本語の文字を含む行は 0）。

| 文書                                              | 箇所                                                    | 判断                                                                                                            |
| ------------------------------------------------- | ------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| 各文書                                            | 「未照合」を have not been compared とする訳            | 用語集の「照合」（compare）のとおりで、直前に上流仕様が未作成と書かれており、何と比べるかは読み取れる           |
| `samples/sld-sample.md`                           | 見出しの「退避」を evacuation とする訳                  | 範囲の外の `rulebooks/sld-rulebook.md` の章名と同じにしてある。本文は backup で、作成ルールの組で合わせて見直す |
| `samples/sld-sample.md` ほか                      | 「月次見直し」を Monthly revision とする訳              | 翻訳標準の「見直す」と、`samples/cdfd-overview-sample.md` の `P-10` の名前に合っている                          |
| `rulebooks/sysd-critical-flows-rulebook.md`       | 「契約・schema・生成物・CLI・保存済み記録の互換性」の訳 | 雛形の列名が「互換性」を別の項目に並べており、保存済み記録だけに掛ける今の訳は原文の組と一致する                |
| `samples/sysd-critical-flows-sample.md`           | 「一つのトランザクションにできない」を atomic operation | 販売の取引（transaction）と紛れない言い換えで、意味は変わらない                                                 |
| `samples/sysd-critical-flows-sample.md`           | scf-002 の「控え」を receipt（copy）とする訳            | 図の保存先が販売控え（store copy）とレシートに分かれており、印字の対象はレシートである                          |
| 設計索引の 3 件                                   | 「留保事項」を Reservations とする訳                    | 用語集の `englishName` のとおり                                                                                 |
| 重要フロー・横断ルール・設計索引の recipe の 3 件 | 「対応のない主張」を claims without a counterpart       | 原文も対応先を特定しておらず、続く手順が何との対応かを示している                                                |

### 5.4. 参照先と原文側の論点

名前を挙げている章は、英語版のある参照先の見出しと照合した。同じ組の中の “Verification and acceptance viewpoints”・“Unresolved matters”・“Unresolved matters and impact of changes”・“Mapping to business processes and screens”・“Exceptions and recovery conditions”・“Non-functional and technical constraints”・“System functions index”・“Function structure”・“Storage location list”・“Matters to confirm and impact of changes”・“Critical flow list”・“Authoritative sources and impact of changes”・“Handover to verification”・“Unresolved matters and follow-up work”・“Related navigation links”・“General policy”・“Information to collect”・“Overall procedure” は一致する。`samples/prj-overview-sample.md` の “Record First”、`rulebooks/sld-rulebook.md` の “Decision criteria for deletion, evacuation, and recovery” も一致する。

次の参照先はこの worktree に英語版がない。ID を保持し、英語版の追加時に章名・表示名を再確認する。

| ID                                                                                                                | 対象側での用途                                                                                                                      |
| ----------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `specdojo:document-metadata-standard`、`specdojo:id-and-file-naming-standard`                                     | 作成ルール 5 件の共通の運用と frontmatter、設計索引の ID                                                                            |
| `specdojo:clis-sample`                                                                                            | 横断ルールの完成例が章名 “Representative displays and the user's next step”・“Flow of operation” を挙げる。ほかの完成例は表示名だけ |
| `specdojo:ifx-cmd-sample`、`specdojo:uis-sample`、`specdojo:bdd-sample`、`specdojo:stsd-sample`                   | 完成例の連携仕様・画面・業務データ辞書・ステータス定義への参照（表示名だけ）                                                        |
| `specdojo:cdsd-sample`、`specdojo:bps-sample`、`specdojo:pm-members-sample`、`specdojo:sample-authoring-standard` | 保管場所一覧・機能一覧・機能仕様の完成例の参照（表示名だけ）                                                                        |

原文側の論点（本タスクでは変更しない）:

| 場所                                                                    | 食い違い                                                                                                                                                                                 | 次のアクション                                                         |
| ----------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `sf-index-sample.md` の `Q-01` と `sf-sample.md` の「目的と概要」       | 一覧は「商品販売機能仕様は上位一覧を `sf-index`（未作成）とし、`SF-POS-01` との対応を未確定としている」と書くが、機能仕様は一覧へリンクし、対応エントリを `SF-POS-01` と書いている       | 日本語側で `Q-01` の後半を今の機能仕様に合わせる                       |
| `sysd-index-sample.md` の「関連ドキュメント導線」                       | `kinuya-sysd-critical-flows`・`kinuya-sysd-cross-cutting-policy` を未作成と書くが、横断ルールの完成例は設計索引と重要フローの完成例を「実在する完成例」としてリンクしている              | 完成例どうしを実在として結ぶか、架空の参照名で通すかを日本語側で決める |
| `sysd-critical-flows-sample.md` の「概要」                              | 設計索引を未同梱の架空参照名 `kinuya-sysd-index` と書くが、設計索引の完成例がある                                                                                                        | 上の行と合わせて判断する                                               |
| `sysd-cross-cutting-policy-sample.md` と `sysd-index-sample.md`         | 監査記録の schema の参照名が `kinuya-audit-event-schema` と `kinuya-audit-record-schema` で食い違う                                                                                      | 日本語側で参照名をそろえる                                             |
| `sysd-cross-cutting-policy-sample.md` と同 template                     | 完成例の「適合確認の順序と時機」「判断待ちと後続への影響」に雛形にない担当・判断者の列がある。雛形のコメントは判断者を登録簿の個票で追うと書く。雛形の「対象外の領域」の表は完成例にない | 雛形と完成例のどちらに合わせるかを日本語側で決める                     |
| `sysd-critical-flows-recipe.md`・`sysd-critical-flows-rulebook.md` ほか | 「対象者」を、事故の影響を受ける人の意味で使う。用語集の「対象者」は情報を伝える相手・規則を使う人である                                                                                 | 用語集に語義を足すか、原文を「影響を受ける人」に直すかを判断する       |

### 5.5. 翻訳標準・用語集への追加案

本タスクでは標準と用語集を変更していない。

- 「共通の項目の型・許可値・必須は…を正本とする」が、この組の作成ルール 5 件すべてで required status になっていた。範囲の外の `rulebooks/sld-rulebook.md`・`rulebooks/sch-rulebook.md`・`rulebooks/tsd-rulebook.md`・`rulebooks/tsd-index-rulebook.md` にも残っている。翻訳標準の言い回しの表に、この定型文の訳（the types and allowed values of the common fields …, and for which fields are required）を足す案。PJR-480W の案と同じ内容で、定型文として固定する。
- 「対象者」が 2 件（重要フローの recipe の表とコツ）で intended audience になり、同じ組の作成ルール・完成例・雛形の affected people と食い違った。用語集の「対象者」の説明に「事故や変更の影響を受ける人を指す文脈では affected people と訳す」を足す案。
- 「入口」の訳が、作成ルールの entry points、recipe・作成ルールの entry to verification、完成例と雛形の How to request・Where to find に割れていた（4 件）。用語集に「入口」（entry point）を足す案。
- 「店舗」の訳が、完成例 3 件で shop と store（store settings、store conditions）に割れていた。`samples/gl-sample.yaml` に「店舗」（shop）を足し、`store` はファイル名 `store-config.yaml` などの識別子だけに残す案。「来店客」も shoppers・visitors・walk-in customer に割れており、同じ用語集に足す案。
- 「〜しやすい」（陥りやすい誤りの指摘）が It is easy to … と訳され、勧めに読める箇所が 1 件あった。1 件だけのため決まりの案にはせず、recipe のコツをレビューするときの確認点として申し送る。

### 5.6. 検証・申し送り

- 16 件に Prettier を実行した。対象限定の markdownlint（cli の `.markdownlint.yaml`）は指摘 0 件。
- `specdojo-docs-lint translation-structure` と構造テスト `cli:tests/docs/specdojo/translations.test.ts` は、executor の実行環境でコマンドが許可されず流せなかった。完了条件のとおり親 runner の `cli:test-docs` に任せる。見出しの数・順序・階層、リンク、コードブロック、表の行数と列数は変えていない。cli の `git diff` も同じ理由で流せず、変更の確認は編集ごとの結果で行った。
- 日本語原文・用語集・翻訳標準・CHANGELOG・保護された設定は変更していない。成果物の `status` と翻訳元の hash・date も保持した。一時ファイルは作っていない。
- 変更したのは cli の英語版 15 件で、`templates/sysd-critical-flows-template.md` は照合の結果、変更なしとした。
- 次のアクションは、「参照先と原文側の論点」の未翻訳の参照先の追加時の再照合と日本語側の 6 件の判断、「翻訳標準・用語集への追加案」の採否である。

## 6. 関連ドキュメント

- [[prj-0001:pjr-480w-i18n-cross-agent-review|全件に使うレビュー手順案]]
- [[prj-0001:pjr-2z2v-i18n-ready-translate-11|第 11 組の英訳]]
- [[prj-0001:pjr-eg5q-i18n-ready-review-10|第 10 組のレビュー（来店客の訳語の先例）]]
- [[specdojo:translation-standard|翻訳標準]]
- [[specdojo:sysd-critical-flows-rulebook|システム設計 重要フロー 作成ルール]]
- [[specdojo:sysd-cross-cutting-policy-rulebook|システム設計 / 横断ルール 作成ルール]]
