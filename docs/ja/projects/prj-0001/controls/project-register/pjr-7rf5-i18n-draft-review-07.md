---
specdojo:
  id: prj-0001:pjr-7rf5-i18n-draft-review-07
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
  registered_at: "2026-12-22T22:42:01Z"
  completed_at: "2026-12-23T06:51:14Z"
  conclusion: 第 07 組の英語版を Fable が原文と突き合わせて直し、feature/v0.20.0-i18n に入った。
  derived_from:
    - PJR-CYHR
---

# PJR-7RF5 draft の英語版を別の agent がレビューする（第 7 組／18）

## 1. 概要

opus が訳した第 7 組の 17 件を、fable が原文との照合と英語だけの通読で確かめて直す

## 2. 入力

- レビューの手順は PJR-480W の対応結果の「全件に使うレビュー手順案」による
- 2026-12-23 に indie が、レビューの担い手を fable にするよう依頼した

## 3. 完了条件

第 7 組の英訳（同じ番号の「英訳する」の項目）が cli の feature/v0.20.0-i18n に入った後に行う。原文は cli の日本語版の同じ相対パス。

- 次の 17 件の全文を、原文と 1 文ずつ（表はセルごと、図・コードは訳した行ごとに）照合し、主体・動作・強さ・条件・例外・数値・範囲の食い違いと、抜け・足しすぎを直してある。
  - `cli:docs/en/specdojo/templates/cdfd-uc-template.md`
  - `cli:docs/en/specdojo/rulebooks/cdr-rulebook.md`
  - `cli:docs/en/specdojo/samples/cdr-sample.md`
  - `cli:docs/en/specdojo/templates/cdr-template.md`
  - `cli:docs/en/specdojo/rulebooks/cdsd-rulebook.md`
  - `cli:docs/en/specdojo/samples/cdsd-sample.md`
  - `cli:docs/en/specdojo/rulebooks/clis-rulebook.md`
  - `cli:docs/en/specdojo/samples/clis-sample.md`
  - `cli:docs/en/specdojo/recipes/cnd-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/cnd-rulebook.md`
  - `cli:docs/en/specdojo/samples/cnd-sample.md`
  - `cli:docs/en/specdojo/templates/cnd-template.md`
  - `cli:docs/en/specdojo/rulebooks/cnd-mermaid-rulebook.md`
  - `cli:docs/en/specdojo/rulebooks/cop-rulebook.md`
  - `cli:docs/en/specdojo/samples/cop-sample.md`
  - `cli:docs/en/specdojo/rulebooks/cop-index-rulebook.md`
  - `cli:docs/en/specdojo/samples/cop-index-sample.md`
- 原文を見ずに全文を英語だけで読み、意味が取れない・取り違える箇所を直し、直した差分を原文と照合し直してある。
- 日本語が残っていない。名前を挙げている章が、英語版のある参照先の見出しと同じである。訳語が用語集と翻訳標準に合っている。
- 意味・強さ・範囲の誤りは、原文・直す前・直した訳を対応結果の表に書く。読みやすさだけの直しは、文書ごとの件数だけでよい。
- 2 件以上の文書にある同じ種類の誤りは、翻訳標準か用語集に足す決まりの案として書く。原文の側の誤りや食い違いは、直さずに一覧に書く。
- 日本語の原文 `cli:docs/ja/` は変えない。翻訳標準 `cli:docs/ja/specdojo/standards/translation-standard.md` は変えない。用語集 `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` は変えない。用語集の完成例 `cli:docs/ja/specdojo/samples/gl-sample.yaml` は変えない。構造の検査 `cli:tests/docs/specdojo/translations.test.ts` は変えない。`CHANGELOG.md` は変えない。保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない（消せなかったものは、パスを申し送りに書けば残さなかったものとみなす）。
- 整形・lint と、構造の検査が通る。流せない検査は親の検証と orchestrator に任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。用語の警告の一覧は orchestrator が流して見る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                                                 | 担当 | 状態 | メモ                                                                                                 |
| --- | ---------------------------------------------------- | ---- | ---- | ---------------------------------------------------------------------------------------------------- |
| 1   | 17 件を原文と 1 文ずつ照合して直す                   | DEV  | done | 本文・表のセル・図とコードの訳した行を照合した                                                       |
| 2   | 英語だけで通読して直し、直した差分を原文と照合し直す | DEV  | done | 直した 40 件すべてを原文に戻って確かめた                                                             |
| 3   | 残る日本語・章の名前・訳語を確かめる                 | DEV  | done | 残る日本語は 2 か所（値とリンクのアンカー）。章の名前の食い違い 1 件を直した                         |
| 4   | 対比の表・決まりの案・原文の側の一覧を書く           | DEV  | done | 対応結果に記載した                                                                                   |
| 5   | 整形・lint・構造の検査                               | DEV  | open | 整形は実施した。Markdown lint と構造の検査は executor からは流さず、親の検証と orchestrator に任せる |

## 5. 対応結果

### 5.1. 実施範囲と結果

opus が訳した第 7 組の 17 件を fable がレビューした。原文と 1 文ずつ（表はセルごと、図・コードは訳した行ごと）照合し、続けて英語だけで通読し、直した箇所を原文に戻って確かめた。見出し・リンクの ID とパス・コードブロックの行数・表の行数と列数・`translated_from` は変えていない。日本語の原文・翻訳標準・用語集・完成例の用語集・構造の検査・`CHANGELOG.md`・設定は変えていない。一時ファイルは作っていない。

| 対象（`cli:docs/en/specdojo/`）     | 日本語の行数 | 英語の行数 | 意味・強さ・範囲・主体・足しすぎ・章の名前の直し | 読みやすさだけの直し |
| ----------------------------------- | ------------ | ---------- | ------------------------------------------------ | -------------------- |
| `templates/cdfd-uc-template.md`     | 245          | 249        | 2                                                | 2                    |
| `rulebooks/cdr-rulebook.md`         | 145          | 147        | 0                                                | 2                    |
| `samples/cdr-sample.md`             | 107          | 111        | 1                                                | 3                    |
| `templates/cdr-template.md`         | 60           | 64         | 1                                                | 0                    |
| `rulebooks/cdsd-rulebook.md`        | 124          | 126        | 3                                                | 3                    |
| `samples/cdsd-sample.md`            | 102          | 106        | 2                                                | 0                    |
| `rulebooks/clis-rulebook.md`        | 175          | 177        | 0                                                | 4                    |
| `samples/clis-sample.md`            | 134          | 138        | 0                                                | 2                    |
| `recipes/cnd-recipe.md`             | 135          | 137        | 0                                                | 2                    |
| `rulebooks/cnd-rulebook.md`         | 129          | 131        | 0                                                | 1                    |
| `samples/cnd-sample.md`             | 151          | 155        | 1                                                | 3                    |
| `templates/cnd-template.md`         | 133          | 137        | 0                                                | 0                    |
| `rulebooks/cnd-mermaid-rulebook.md` | 83           | 85         | 0                                                | 0                    |
| `rulebooks/cop-rulebook.md`         | 91           | 93         | 0                                                | 0                    |
| `samples/cop-sample.md`             | 139          | 143        | 2                                                | 1                    |
| `rulebooks/cop-index-rulebook.md`   | 111          | 113        | 0                                                | 1                    |
| `samples/cop-index-sample.md`       | 148          | 152        | 2                                                | 2                    |

数値・条件・例外・コマンド・ID・設定キーの食い違いと、文・表の行・例の抜けは 17 件とも見つからなかった。`cnd-template.md`・`cnd-mermaid-rulebook.md`・`cop-rulebook.md` の 3 件は直す箇所が無かった。

### 5.2. 意味・強さ・範囲の対比

| 文書               | 原文（場所・抜粋）                                                                         | 直す前の訳                                                               | 直した訳                                                                               | 種類                                                                                                       |
| ------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------ | -------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `cdfd-uc-template` | 例外時の戻りの前のコメント: 「引き渡し」「例外時の戻り先」の章や条件表は設けない           | Do not create sections or condition tables such as “Handover” or …       | Do not create “Handover” or “Where exceptions return to” sections, or condition tables | 範囲: 2 つの名前が条件表にもかかり、例示（such as）にもなっていた                                          |
| `cdfd-uc-template` | 適用範囲・プロセス領域のコメント: rulebook の「描き方の選択」                              | “Choosing how to draw”                                                   | “Choosing the drawing style”                                                           | 章の名前: 英語版の `cdfd-uc-rulebook` の見出しと違っていた（2 か所）                                       |
| `cdr-sample`       | 基本方針: 無関係なファイルの整形や名前の変更を混ぜない                                     | Do not mix in the formatting of unrelated files or name changes          | Do not mix in the formatting or renaming of unrelated files                            | 範囲: 「無関係なファイルの」が名前の変更にかからず、名前の変更すべてを禁じる読みになっていた               |
| `cdr-template`     | 命名: 略語・真偽値の名前                                                                   | Names of abbreviations and booleans                                      | Abbreviations and names of booleans                                                    | 範囲: rulebook は「略語の扱い、真偽値の名前」で、「名前」は真偽値だけにかかる                              |
| `cdsd-rulebook`    | 一覧の標準列「主な用途」: 概要の目的に対応すること                                         | It corresponds to the purpose in the overview                            | It must correspond to the purpose in the overview                                      | 強さ: 必須の条件を平叙文にしていた                                                                         |
| `cdsd-rulebook`    | 正本区分と更新責務: 正本は何を確定する情報かを示します                                     | show what the information finalizes                                      | show what the information determines                                                   | 訳語: 事実・決定の「確定」は翻訳標準で `decide`・`determine`。文書の確定（finalize）と読めた               |
| `cdsd-rulebook`    | 関連仕様への追跡: schema…が正本の場合は、BDD 等の参照先を辿れるようにし                    | make the references in the BDD and similar documents traceable           | make the referenced documents, such as the BDD, traceable                              | 意味: 「BDD の中にある参照」と読めた。辿る先は BDD などの参照先の文書（同じ章の「参照する BDD 等の定義」） |
| `cdsd-sample`      | 生成元と利用制約の表「日次販売集計」: 対象日と基準時点の販売集合を記録する                 | Record the target day and the set of sales at the reference time         | Record the set of sales for the target day and reference time                          | 範囲: 記録するのは「対象日と基準時点」で決まる販売の集合。対象日を別に記録する読みになっていた             |
| `cdsd-sample`      | 同じ表「月次報告」: 承認後に各領域へ依頼する                                               | after approval, request each area to reflect them                        | after approval, make the request to each area                                          | 足しすぎ: 原文に無い「反映するよう」を補っていた                                                           |
| `cnd-sample`       | 概要: 販売記録をノートと店主の記憶に頼ると                                                 | the memory of the shop representative                                    | the memory of the shop owner                                                           | 主体: 原文は「店主」で、役割の名前の「店主代表」ではない                                                   |
| `cop-sample`       | 担当者/連絡系統: 店の連絡用グループチャット（表と箇条の 2 か所）                           | group chat for contact within the shop                                   | contact group chat of the shop                                                         | 意味: 「店内の連絡用」と読め、同じ箇条の「店外にいる役割へ伝えるとき」と矛盾した                           |
| `cop-sample`       | ロールバック手順 4 の完了条件: 次の切替日に同じ不具合を調べられる記録                      | can be investigated before the next switchover day                       | can be investigated on the next switchover day                                         | 条件: 調べる時点を「次の切替日の前」に変えていた                                                           |
| `cop-index-sample` | 概要: 切替日に…取り込み、正午の開店から並行記録で本番利用を始める                          | On the switchover day, import the products, … and start production use … | On the switchover day, the products, … are imported …, and production use starts …     | 主体: 計画の内容の説明を、読み手への指示（命令形）にしていた。続く 1 文は平叙文                            |
| `cop-index-sample` | タイムライン・手順・連絡系統・ロールバック・連絡経路: 店の連絡用グループチャット（9 か所） | group chat for contact within the shop                                   | contact group chat of the shop                                                         | 意味: `cop-sample` と同じ                                                                                  |

### 5.3. 日本語の残り・章の名前・訳語

- 日本語が残るのは次の 2 か所で、どちらも値として残すものである。
  - `cdr-sample.md` の `顧客台帳.つけ上限`（バッククォートの中の項目名、英語の説明つき）。
  - `clis-rulebook.md` の良い例のリンク `specdojo:command-reference-exec#_1-実行する` のアンカー。リンク先の英語版がまだ無く、構造の検査は `#` 以降を比べない。英訳を足す時に英語の見出しのアンカーへ直す。
- 文書の中で名前を挙げている章は、同じ文書の見出しと、英語版のある参照先（`cdfd-uc-rulebook`・`cdfd-d2-rulebook`・`cdfd-overview-template`・`cnd-rulebook`・`cop-index-rulebook`）の見出しに一致した。`cdfd-uc-template.md` の 1 件（2 か所）だけ食い違っていて直した。
- 英語版がまだ無く、章の名前を照合できなかった参照先は `command-reference-exec` の `Run`（原文は「実行する」）だけである。
- 訳語は用語集の `englishName` と翻訳標準に合っている。完成例の業務の語（`shop representative`・`shopkeeper on duty`・`credit sale`・`outstanding credit balance`・`credit limit`・`sales transaction record`・`sales line item`・`amount due` など）は `gl-sample.yaml` と一致した。`cop-index-sample.md` の「つけの残高」1 か所が credit balances だったので outstanding credit balances にそろえた（読みやすさの件数に含めた）。

### 5.4. 直さなかった判断

- `cdsd-sample.md` の wikilink の表示名「販売管理の辞書」は、英語版では参照先のタイトルと同じ Business Data Dictionary (Candy Shop Sales Management) のままにした。ほかの英語版が同じ参照先に使う表示名とそろっている。
- `cnd-rulebook.md` の wikilink の表示名「CND Mermaid 記法ルール」も、英語版の `cnd-mermaid-rulebook.md` のタイトルと同じ表示名のままにした。
- `cnd-mermaid-rulebook.md` の表の表現例（`店主代表["👤 店主代表"]` など）は、バッククォートの中だが図のコードの例なので、コードブロックの図のラベルと同じく訳したままにした。完成例 `cnd-sample.md` の図と同じノード ID・ラベルである。
- `cop-index-rulebook.md` の `（本書のみ）` は、原文ではバッククォートの中の値だが、英語の “(this document only)” のままにした。英語版の完成例 `cop-index-sample.md` の記載と一致する。
- `cnd-rulebook.md` の見出し “Verification and pre-approval check” は、`cnd-template.md` と `cnd-mermaid-rulebook.md` が同じ文字列で参照しているので変えていない。原文の読みが 2 通りあることは原文の側の一覧に書いた。
- recipe の見出し “Information to collect”・“Viewpoints” は、原文の「作成前に集める情報」「レビュー観点」より短いが、英語版の recipe 38 件が同じ見出しでそろっているので変えていない。
- `cdr-rulebook.md` の「実装の段」「設計の段」は implementation stage・design stage のままにした。用語集の「段」（phase）は計画上の段階で、ここは成果物の層を指す。
- 本文要件の表の「〜を示す」は Shows … のままにした（`cdsd-rulebook.md`・`clis-rulebook.md`・`cop-rulebook.md`・`cop-index-rulebook.md`・`cnd-rulebook.md`）。章が満たす内容の説明で、5 件とも同じ形でそろっている。

### 5.5. 翻訳標準・用語集に足す決まりの案

翻訳標準も用語集も変えていない。2 件以上の文書にあった同じ種類の誤りから、次を案とする。

1. 「A の B や C」「A・B の C」のように修飾語と並びが重なる句は、修飾語がどの語までかかるかを原文の前後で決めてから訳す。`cdr-sample`（無関係なファイルの整形や名前の変更）、`cdr-template`（略語・真偽値の名前）、`cdsd-sample`（対象日と基準時点の販売集合）、`cdfd-uc-template`（「引き渡し」「例外時の戻り先」の章や条件表）の 4 件にあった。翻訳標準の「強さと言い回し」に、かかり先を確かめる 1 行を足すとよい。
2. 「店の〜用」「〜の連絡用」のような所有・用途の修飾は、場所の限定（within）にしない。`cop-sample` と `cop-index-sample` の「店の連絡用グループチャット」が「店内の連絡用」になり、店外の人への連絡に使う記述と矛盾した。完成例の用語集 `gl-sample.yaml` に「店の連絡用グループチャット」を足すと、2 件の訳がそろう。
3. 型をまたいで章の名前を挙げる箇所は、訳した組が違うと見出しと食い違う。`cdfd-uc-template` が `cdfd-uc-rulebook` の章を別の訳で挙げていた。翻訳標準の「章のタイトルを指すときは、訳した見出しと同じ文字列にする」は足りているので、決まりは足さず、構造の検査で「引用符の中の文字列が、同じ型の rulebook・template・sample のどの見出しにも無い」ことを warning にする案を挙げる。
4. 主語の無い「〜する」の文の訳し分け（仕組みや計画の説明は平叙文、規則は命令形）は、PJR-BV7B・PJR-GE3N の案と同じで、今回は `cop-index-sample` の 1 件だけだった。新しい決まりは足さない。
5. 「接続不能」を an impossible connection と訳した箇所が `clis-rulebook` と `cnd-sample` にあった（読みやすさの直しで connection failure にした）。「〜不能」「〜不可」は impossible の直訳にせず、failure・cannot の形にする、と「よく使う言い回し」に足すとよい。
6. 表の「〜したとき」の実行条件を過去形（was changed）にした箇所が `cdr-rulebook` と `cdr-sample` にあった。翻訳標準の「現在形で書く」で足りるので、決まりは足さない。

### 5.6. 原文の側の誤り・食い違い（直していない）

- `cdsd-rulebook`「一覧の標準列」の「日本語の単数形を基本とし」「複数なら「、」で区切る」と、`cnd-mermaid-rulebook`「C4要素と Mermaid 記号の対応」の「短い日本語で書く」は、日本語の成果物を前提にした規則で、英語版の成果物に当てはめられない（PJR-GE3N の一覧の 1 件目と同じ種類）。
- `cnd-rulebook` の見出し「検証・承認前の確認」は、「検証と承認の前の確認」と「検証、および承認前の確認」の 2 通りに読める。
- `cop-rulebook` の frontmatter には `recipe`・`template` の宣言が無い。`cop-index-rulebook` は `not-needed` を宣言している。
- `cop-rulebook` と `cop-index-rulebook` で、同じ章の見出しの区切りが違う（「担当者/連絡系統」と「担当者、連絡系統」、「周知（ユーザ通知/停止告知）」と「周知（ユーザ通知、停止告知）」、「障害時判断・エスカレーション」と「障害時判断、エスカレーション」）。完成例もそれぞれに合わせている。
- `cnd-sample`「概要」、`cdsd-rulebook`・`cop-index-rulebook` の良い例は「店主」を使う。完成例の用語集 `gl-sample.yaml` には「店主代表」しか無い。
- `cop-index-sample`「当日タイムライン」の「T+7日 9:00（閉店後）」は、ほかの行（T+9:00 が閉店後）の書き方と合わせると「7 日と 9 時間後」だが、「7 日後の 9:00」とも読める。
- `clis-rulebook`「操作とコマンド参照」の良い例のリンクは、見出しの番号を含むアンカー（`#_1-実行する`）を指す。参照先の章の番号が変わると切れる。

### 5.7. 検証と申し送り

- 整形: 直した 14 件に `npx prettier --write`（表の幅が変わった 8 件）と `npx prettier --check`（14 件とも合格）を流した。
- Markdown lint と構造の検査（`cli:tests/docs/specdojo/translations.test.ts`、`translation-structure`）は executor からは流していない。親の検証の `cli:lint-md-changed` と `cli:test-docs` に任せる。用語の警告の一覧は orchestrator が流して見る。
- 一時ファイルは作っていない。

## 6. 関連ドキュメント

- [[prj-0001:pjr-480w-i18n-cross-agent-review|全件に使うレビュー手順案]]
- [[prj-0001:pjr-ge3n-i18n-draft-review-02|第 2 組のレビュー]]
- [[prj-0001:pjr-3mbd-i18n-draft-translate-07|第 7 組の英訳]]
- [[specdojo:translation-standard|翻訳標準]]
- [[specdojo:cdfd-uc-template|概念データフロー図（ユースケース別）のテンプレート]]
- [[specdojo:cdr-rulebook|コーディング規約（agent 向け instructions）作成ルール]]
- [[specdojo:cdsd-rulebook|概念データストア定義 作成ルール]]
- [[specdojo:clis-rulebook|CLI仕様（CLIS）作成ルール]]
- [[specdojo:cnd-rulebook|C4コンテナ図（CND）作成ルール]]
- [[specdojo:cnd-mermaid-rulebook|Mermaid を用いたC4コンテナ図 作成ルール]]
- [[specdojo:cop-rulebook|カットオーバー計画 作成ルール]]
- [[specdojo:cop-index-rulebook|カットオーバー計画（本番切替手順） 作成ルール]]
