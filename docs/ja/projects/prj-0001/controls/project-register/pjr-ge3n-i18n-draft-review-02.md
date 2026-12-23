---
specdojo:
  id: prj-0001:pjr-ge3n-i18n-draft-review-02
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
  registered_at: "2026-12-22T22:41:35Z"
  completed_at: "2026-12-23T06:48:10Z"
  conclusion: 第 02 組の英語版を Fable が原文と突き合わせて直し、feature/v0.20.0-i18n に入った。
  derived_from:
    - PJR-CYHR
---

# PJR-GE3N draft の英語版を別の agent がレビューする（第 2 組／18）

## 1. 概要

opus が訳した第 2 組の 10 件を、fable が原文との照合と英語だけの通読で確かめて直す

## 2. 入力

- レビューの手順は PJR-480W の対応結果の「全件に使うレビュー手順案」による
- 2026-12-23 に indie が、レビューの担い手を fable にするよう依頼した

- 作業用の一時ファイルは作らない。作って消せなかったときは、パスを申し送りに書けば「一時ファイルを残さない」を満たしたものとし、完了として報告してよい（orchestrator が消す）

## 3. 完了条件

第 2 組の英訳（同じ番号の「英訳する」の項目）が cli の feature/v0.20.0-i18n に入った後に行う。原文は cli の日本語版の同じ相対パス。

- 次の 10 件の全文を、原文と 1 文ずつ（表はセルごと、図・コードは訳した行ごとに）照合し、主体・動作・強さ・条件・例外・数値・範囲の食い違いと、抜け・足しすぎを直してある。
  - `cli:docs/en/specdojo/standards/people-and-organization-definition-standard.md`
  - `cli:docs/en/specdojo/standards/philosophy-authoring-standard.md`
  - `cli:docs/en/specdojo/standards/reference-authoring-standard.md`
  - `cli:docs/en/specdojo/standards/sample-authoring-standard.md`
  - `cli:docs/en/specdojo/standards/schema-versioning-standard.md`
  - `cli:docs/en/specdojo/standards/standard-authoring-standard.md`
  - `cli:docs/en/specdojo/standards/template-authoring-standard.md`
  - `cli:docs/en/specdojo/standards/translation-standard.md`
  - `cli:docs/en/specdojo/references/approach-reference.md`
  - `cli:docs/en/specdojo/guides/coordinator-orchestrator-guide.md`
- 原文を見ずに全文を英語だけで読み、意味が取れない・取り違える箇所を直し、直した差分を原文と照合し直してある。
- 日本語が残っていない。名前を挙げている章が、英語版のある参照先の見出しと同じである。訳語が用語集と翻訳標準に合っている。
- 意味・強さ・範囲の誤りは、原文・直す前・直した訳を対応結果の表に書く。読みやすさだけの直しは、文書ごとの件数だけでよい。
- 2 件以上の文書にある同じ種類の誤りは、翻訳標準か用語集に足す決まりの案として書く。原文の側の誤りや食い違いは、直さずに一覧に書く。
- 日本語の原文 `cli:docs/ja/` は変えない。翻訳標準 `cli:docs/ja/specdojo/standards/translation-standard.md` は変えない。用語集 `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` は変えない。用語集の完成例 `cli:docs/ja/specdojo/samples/gl-sample.yaml` は変えない。構造の検査 `cli:tests/docs/specdojo/translations.test.ts` は変えない。`CHANGELOG.md` は変えない。保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない（消せなかったものは、パスを申し送りに書けば残さなかったものとみなす）。
- 整形・lint と、構造の検査が通る。流せない検査は親の検証と orchestrator に任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。用語の警告の一覧は orchestrator が流して見る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                                                 | 担当 | 状態 | メモ                                                                                        |
| --- | ---------------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------------- |
| 1   | 10 件を原文と 1 文ずつ照合して直す                   | DEV  | done | 本文・表のセル・図とコードの訳した行を照合した                                              |
| 2   | 英語だけで通読して直し、直した差分を原文と照合し直す | DEV  | done | 直した 39 件すべてを原文に戻って確かめた                                                    |
| 3   | 残る日本語・章の名前・訳語を確かめる                 | DEV  | done | 残る日本語は値として残すものだけ。章の名前は英語版のある参照先の見出しと一致した            |
| 4   | 対比の表・決まりの案・原文の側の一覧を書く           | DEV  | done | 対応結果に記載した                                                                          |
| 5   | 整形・lint・構造の検査                               | DEV  | open | 整形は実施した。lint と構造の検査は executor からは流さず、親の検証と orchestrator に任せる |

## 5. 対応結果

### 5.1. 実施範囲と結果

opus が訳した第 2 組の 10 件を fable がレビューした。原文と 1 文ずつ（表はセルごと、図・コードは訳した行ごと）照合し、続けて英語だけで通読し、直した箇所を原文に戻って確かめた。見出し・リンクの ID とパス・コードブロック・表の行数と列数・`translated_from` は変えていない。日本語の原文・翻訳標準の原文・用語集・完成例の用語集・構造の検査・`CHANGELOG.md`・設定は変えていない。一時ファイルは作っていない。

| 対象（`cli:docs/en/specdojo/`）                            | 日本語の行数 | 英語の行数 | 意味・強さ・範囲・主体・足しすぎの直し | 読みやすさだけの直し |
| ---------------------------------------------------------- | ------------ | ---------- | -------------------------------------- | -------------------- |
| `standards/people-and-organization-definition-standard.md` | 366          | 368        | 1                                      | 1                    |
| `standards/philosophy-authoring-standard.md`               | 103          | 105        | 0                                      | 5                    |
| `standards/reference-authoring-standard.md`                | 111          | 113        | 1                                      | 4                    |
| `standards/sample-authoring-standard.md`                   | 157          | 159        | 4                                      | 4                    |
| `standards/schema-versioning-standard.md`                  | 93           | 95         | 1                                      | 1                    |
| `standards/standard-authoring-standard.md`                 | 97           | 99         | 0                                      | 1                    |
| `standards/template-authoring-standard.md`                 | 99           | 101        | 0                                      | 4                    |
| `standards/translation-standard.md`                        | 145          | 147        | 1                                      | 2                    |
| `references/approach-reference.md`                         | 146          | 148        | 1                                      | 3                    |
| `guides/coordinator-orchestrator-guide.md`                 | 427          | 429        | 3                                      | 2                    |

条件・例外・コマンド・ID・設定キーの食い違いと、文・表の行・例の抜けは 10 件とも見つからなかった。数値の食い違いは `sample-authoring-standard.md` の 2 件と `schema-versioning-standard.md` の 1 件で、数値そのものではなく、数値がかかる期間と範囲の読みである。

### 5.2. 意味・強さ・範囲の対比

| 文書                                          | 原文（場所・抜粋）                                                                                  | 直す前の訳                                                                                                            | 直した訳                                                                                                            | 種類                                                                                   |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `people-and-organization-definition-standard` | ファイル別の責務の `pm-organization.md`: 本標準にある Role…の共通定義は再掲しない                   | Do not restate the common definitions of … in this standard                                                           | Do not restate the common definitions of … that are given in this standard                                          | 範囲: 「本標準に再掲しない」と読めた。再掲しない場所は `pm-organization.md`            |
| `reference-authoring-standard`                | 本文構成: guide と同じ読み手向けの説明文書として統一し                                              | Keep references consistent with guides as explanatory documents for the same readers                                  | Treat a reference, like a guide, as an explanatory document for readers and keep its style uniform                  | 意味: 「guide と同じ読み手」ではなく「guide と同じく、読み手向けの説明文書」           |
| `sample-authoring-standard`                   | 期待効果の表: 人気商品の欠品回数を月間50%削減                                                       | Reduce the number of stockouts of popular products by 50% per month                                                   | Reduce the monthly number of stockouts of popular products by 50%                                                   | 数値: 毎月 50% ずつ減らす読みになっていた。月間の回数を 50% 減らす                     |
| `sample-authoring-standard`                   | 期待効果の表: 在庫の無駄を年間20%削減                                                               | Reduce wasted inventory by 20% per year                                                                               | Reduce the annual amount of wasted inventory by 20%                                                                 | 数値: 同上。年間の量を 20% 減らす                                                      |
| `sample-authoring-standard`                   | 前提条件: 当面は単一店舗で運用し…／端末は1台のタブレットを前提とする／…近い操作を優先する           | operate a single shop, and treat …／Assume that …／Do not greatly change …, and give priority to …                    | the system is operated in a single shop, and … is out of scope／… is assumed to be one tablet／… are given priority | 主体: 完成例の前提を、読み手への指示（命令形）にしていた。同じ箇条の後の 2 文は平叙文  |
| `sample-authoring-standard`                   | 表の前の 1 文と列名の例: 記録や商品の状態は隣の仕様が定義し                                         | define the statuses of records and products                                                                           | define the records and the statuses of products                                                                     | 意味: 定義するのは「記録」と「商品の状態」。次の文の「記録・状態」とそろえた           |
| `schema-versioning-standard`                  | `v1` を残す期間と読み方: `v2` を出す版の minor リリースから、少なくとも 2 つ後の minor リリースまで | Bundle `v1` for at least two minor releases after the minor release that issues `v2`                                  | Bundle `v1` from the minor release that issues `v2` until at least the second minor release after it                | 範囲: 始まり（`v2` を出すリリース）と終わり（2 つ後）が読めなかった                    |
| `translation-standard`                        | 訳さないもの: 訳した文書へのリンクも、パスは変えない                                                | The path is not changed for a link to a translated document either                                                    | Do not change the path in a link to a translated document either                                                    | 強さ: 禁止の規則を平叙文にしていた                                                     |
| `approach-reference`                          | 初期整備の表の `bootstrap`: 不要な3種は rulebook frontmatter へ `not-needed` と宣言する             | Declares the unnecessary ones among the three kinds other than the rulebook as `not-needed`                           | Declares the unnecessary ones of the three kinds as `not-needed`                                                    | 足しすぎ: 原文に無い「rulebook 以外の」を補っていた。原文の側の曖昧さは一覧に書いた    |
| `coordinator-orchestrator-guide`              | 決まっていること PJR-9C2B: 種類を足す decision を起票します                                         | file a decision on adding a type                                                                                      | a decision on adding a type is filed                                                                                | 主体: 決定の内容の説明を、読み手への指示にしていた                                     |
| `coordinator-orchestrator-guide`              | 付与のときの検査: 参照の `<project>` は相手から見た統括の名前…で書きます                            | Write `<project>` in the reference as the name of the coordinator …                                                   | `<project>` in the reference is written as the name of the coordinator …                                            | 主体: `grant` の動作を、読み手への指示にしていた                                       |
| `coordinator-orchestrator-guide`              | コマンドの形: 確認は同期の処理のため、何秒かかっても文字と画面の中継を止めないようにします          | so running it separately keeps the relay of characters and the screen from stopping even when … takes several seconds | so it is kept from stopping the relay of characters and the screen no matter how many seconds it takes              | 足しすぎ: 原文に無い「別に走らせることで」を補っていた。「何秒かかっても」も弱めていた |

### 5.3. 日本語の残り・章の名前・訳語

- 日本語が残るのは値として残すものだけである。`translation-standard.md` の原文の言い回しの例（28 行、どれもバッククォートの中で英語の説明つき）、`standard-authoring-standard.md` の必須・推奨の書き方の例（`〜する` など 3 語、英語の説明つき）、`sample-authoring-standard.md` の `最終チェック`（英訳の無い `.github/instructions/sample.instructions.md` の章の名前、英語の説明つき）。
- 文書の中で名前を挙げている章は、同じ文書の見出しと、英語版のある参照先（`guide-authoring-standard`・`id-and-file-naming-standard`・`document-metadata-standard`・`rulebook-authoring-standard`・`standard-authoring-standard`・`sample-authoring-standard`・`specdojo-overview-guide`・`ryu-guide`・`register-operation-guide`・`pjr-decision-template`・`pjr-todo-template`）の見出しに一致した。
- 英語版がまだ無く、章の名前を照合できなかった参照先は次のとおり。英訳を足す時に照合し直す。
  - `record-event-versioning-guide` の `Changes that raise the version and changes that do not`
  - `command-reference-setup` の `Migration notices (notice)`、`command-reference-deliverables` の `index stale-translations`
  - `command-reference-orchestrator` の “coordinator”・“orchestrator”・“coordinator collect”・“coordinator plan”・“coordinator grant”
  - `command-reference-register` の “register”・“register update”・“register changes”
  - `specdojo-config-reference` の “Keys of `coordinator` and `coordinated_by`”
- 訳語は用語集の `englishName` と翻訳標準に合っている。完成例の業務の語（`shop representative`・`sale on credit`・`outstanding credit balance`・`stockout`・`shopkeeping` など）は `gl-sample.yaml` と一致した。

### 5.4. 直さなかった判断

- `coordinator-orchestrator-guide.md` の冒頭の “the coordinator” below は原文に無いが、「統括」の略し方を英語で通すために要るので残した。
- `standard-authoring-standard.md` の「必須は「〜する」…」の例は、in Japanese と日本語の形に英語の説明を添えた訳のままにした。英語の言い回しに置き換えると規則の中身が変わる。
- 導入ブロックのラベル「対象読者」は Audience のままにした。用語集の「対象読者」は intended readers だが、英語版の `guide-authoring-standard.md` のラベルと既存の英語版 guide がこの語でそろっている。
- `translation-standard.md` の「検査できないため」の by the tool は、英語で後半の「原文と突き合わせて確かめる」と矛盾して読めないよう残した。
- 英語版の無い schema と exec のテンプレートへのリンクが `../../../ja/specdojo/...` を指している（`philosophy-authoring-standard.md`・`reference-authoring-standard.md`・`approach-reference.md`）のは、リンク切れを避ける訳として残した。決まりの案の 3 件目に挙げる。
- `template-authoring-standard.md` の見出し “When to use other placeholder notations” は、ほかの文書からの参照を壊さないよう変えていない。

### 5.5. 翻訳標準・用語集に足す決まりの案

翻訳標準も用語集も変えていない。2 件以上の文書にあった同じ種類の誤りから、次を案とする。

1. 期間や範囲を伴う数値は、数値がかかる対象と範囲の両端を訳に残す。「月間50%削減」は「月間の回数を 50% 減らす」で `by 50% per month` にしない。「〜から、少なくとも 2 つ後の〜まで」は `from … until at least the second … after it` のように始まりと終わりを書く。`sample-authoring-standard`（2 か所）と `schema-versioning-standard` にあった。
2. 主語の無い「〜します」「〜とする」の文は、仕組みの動作・決定や前提の説明・読み手への規則のどれかを前後から決めて訳し分ける。仕組みの動作と説明は平叙文、規則は命令形にする。PJR-BV7B の案の 3 件目と同じ誤りで、今回は `coordinator-orchestrator-guide`（2 か所）・`sample-authoring-standard`・`translation-standard` にあった。箇条の中で文の形が混ざるときは、同じ箇条のほかの文とそろえることも足すとよい。
3. 英語版の無いファイル（schema、exec のテンプレート）へのリンクの扱いを「訳さないもの」に明記する。今の決まりは「パスは変えない」だが、`philosophy-authoring-standard`・`reference-authoring-standard`（`../schemas/v1/` を `../../../ja/specdojo/schemas/v1/` へ）と `approach-reference`（`../exec-templates/` を `../../../ja/specdojo/exec-templates/` へ）は、リンク切れを避けるために日本語版のフォルダを指すよう書き替えている。構造の検査は言語のフォルダを比べないので通るが、決まりと実際が食い違う。
4. 用語集に「対応結果」を足す。本文では response result（英語版全体で 7 か所、今回は `schema-versioning-standard`）、個票のテンプレートの英語版の見出しは Results で、同じ章を指す語が 2 通りある。
5. 原文に無い補足（`approach-reference` の other than the rulebook、`coordinator-orchestrator-guide` の running it separately）は、今の「原文に無い具体化もしない」で足りるので、決まりは足さない。レビューで確かめる項目として残す。

### 5.6. 原文の側の誤り・食い違い（直していない）

- `philosophy-authoring-standard`・`standard-authoring-standard`・`reference-authoring-standard` は対象を `docs/ja/specdojo/` の下とし、タイトル直下の英語名の行と「です・ます」体（または「〜する」の書き方）を求める。翻訳標準は英語版で英語名の行を省くので、英語版の文書に当てはめられない規則が残る（PJR-BV7B の `guide-authoring-standard` と同じ）。
- `approach-reference`「初期整備・実装反映・横断整理」の `bootstrap` の「不要な3種」は、どの 3 種か（recipe・sample・template）を書いていない。
- `coordinator-orchestrator-guide`「前提と範囲」の「上の 2 つのリファレンス」は、「次に読む文書」に挙がるリファレンスが 3 件（オーケストレーター・register・設定）あり、どの 2 つかが決まらない。
- `template-authoring-standard`「適用範囲」は、ファイル名・ID 規則の参照先を `docs-structure-guide.md` とする。ほかの記述標準（philosophy・standard・sample）は `id-and-file-naming-standard` の `型の文書のlocal-id` を指す。
- `people-and-organization-definition-standard`「Agent 委任方針」は「委任」を使い、用語集の「委譲」（delegation）と語が違う。英語版はどちらも delegation にした。
- `sample-authoring-standard`「適用範囲」と `template-authoring-standard` は `document-metadata-standard.md` への参照に Markdown のパスのリンクを使い、同じ文書のほかの参照（wikilink）と書き方が違う。

### 5.7. 検証と申し送り

- 整形: 10 件に cli で `npx prettier --write` を流した（表の幅の変更が `sample-authoring-standard.md`・`translation-standard.md`・`approach-reference.md` の 3 件、残り 7 件は変更なし）。
- Markdown lint と構造の検査（`cli:tests/docs/specdojo/translations.test.ts`、`translation-structure`）は executor からは流していない。親の検証の `cli:lint-md-changed` と `cli:test-docs` に任せる。用語の警告の一覧は orchestrator が流して見る。
- 一時ファイルは作っていない。

## 6. 関連ドキュメント

- [[prj-0001:pjr-480w-i18n-cross-agent-review|全件に使うレビュー手順案]]
- [[prj-0001:pjr-bv7b-i18n-draft-review-01|第 1 組のレビュー]]
- [[prj-0001:pjr-j31a-i18n-draft-translate-02|第 2 組の英訳]]
- [[specdojo:translation-standard|翻訳標準]]
- [[specdojo:people-and-organization-definition-standard|人と組織の定義標準]]
- [[specdojo:philosophy-authoring-standard|Philosophy 記述標準]]
- [[specdojo:reference-authoring-standard|リファレンス記述標準]]
- [[specdojo:sample-authoring-standard|Sample 記述標準]]
- [[specdojo:schema-versioning-standard|Schema 版管理標準]]
- [[specdojo:standard-authoring-standard|Standard 記述標準]]
- [[specdojo:template-authoring-standard|Template 記述標準]]
- [[specdojo:approach-reference|approach リファレンス]]
- [[specdojo:coordinator-orchestrator-guide|統括オーケストレーター設計ガイド]]
