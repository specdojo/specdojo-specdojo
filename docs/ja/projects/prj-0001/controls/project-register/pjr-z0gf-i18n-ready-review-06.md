---
specdojo:
  id: prj-0001:pjr-z0gf-i18n-ready-review-06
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
  registered_at: "2026-12-22T16:29:11Z"
  completed_at: "2026-12-22T20:26:35Z"
  conclusion: 第 06 組の英語版を Codex が原文と突き合わせて直し、feature/v0.20.0-i18n に入った。
  derived_from:
    - PJR-CYHR
---

# PJR-Z0GF ready の英語版を別の種類の agent がレビューする（第 6 組／12）

## 1. 概要

claude が訳した第 6 組の 17 件を、codex が原文との照合と英語だけの通読で確かめて直す

## 2. 入力

- レビューの手順は PJR-480W の対応結果の「全件に使うレビュー手順案」による
- 2026-12-23 に indie が、訳した agent と別の種類の agent によるレビューを提案した

## 3. 完了条件

第 6 組の英訳（同じ番号の「英訳する」の項目）が cli の `feature/v0.20.0-i18n` に入った後に行う。原文は `cli:docs/ja/` の同じパス。

- 次の 17 件の全文を、原文と 1 文ずつ（表はセルごと、図・コードは訳した行ごとに）照合し、主体・動作・強さ・条件・例外・数値・範囲の食い違いと、抜け・足しすぎを直してある。
  - `cli:docs/en/specdojo/recipes/bac-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/bac-rulebook.md`
  - `cli:docs/en/specdojo/samples/bac-sample.md`
  - `cli:docs/en/specdojo/templates/bac-template.md`
  - `cli:docs/en/specdojo/rulebooks/bdd-rulebook.md`
  - `cli:docs/en/specdojo/rulebooks/bds-rulebook.md`
  - `cli:docs/en/specdojo/samples/bds-sample.md`
  - `cli:docs/en/specdojo/recipes/bes-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/bes-rulebook.md`
  - `cli:docs/en/specdojo/samples/bes-sample.md`
  - `cli:docs/en/specdojo/templates/bes-template.md`
  - `cli:docs/en/specdojo/recipes/br-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/br-rulebook.md`
  - `cli:docs/en/specdojo/samples/br-sample.md`
  - `cli:docs/en/specdojo/templates/br-template.md`
  - `cli:docs/en/specdojo/samples/ccd-sample.md`
  - `cli:docs/en/specdojo/rulebooks/ccd-mermaid-rulebook.md`
- 原文を見ずに全文を英語だけで読み、意味が取れない・取り違える箇所を直し、直した差分を原文と照合し直してある。
- 日本語が残っていない。名前を挙げている章が、英語版のある参照先の見出しと同じである。訳語が用語集と翻訳標準に合っている。
- 意味・強さ・範囲の誤りは、原文・直す前・直した訳を対応結果の表に書く。読みやすさだけの直しは、文書ごとの件数だけでよい。
- 2 件以上の文書にある同じ種類の誤りは、翻訳標準か用語集に足す決まりの案として書く。原文の側の誤りや食い違いは、直さずに一覧に書く。
- 日本語の原文・用語集・翻訳標準・`CHANGELOG.md`・保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない。
- 整形・lint と、構造の検査（`cli:tests/docs/specdojo/translations.test.ts`、CLI が動かなければ親の検証に任せる）が通る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                                                    | 担当 | 状態 | メモ                                                                             |
| --- | ------------------------------------------------------- | ---- | ---- | -------------------------------------------------------------------------------- |
| 1   | 17 件を原文と文・セル・翻訳した図コード行ごとに照合する | DEV  | done | 主体・動作・強さ・条件・例外・数値・範囲と欠落・追加を確認                       |
| 2   | 英語だけで全文を通読し、修正を原文と再照合する          | DEV  | done | 10 文書で意味・用語・読みやすさを修正                                            |
| 3   | 章参照・用語・構造を確認して記録する                    | DEV  | done | 未翻訳参照先、原文の論点、共通ルール案を下記へ記録。構造テストは親 runner が実行 |

## 5. 対応結果

### 5.1. 実施範囲

claude が翻訳した第 6 組を codex がレビューした。CLI の開始 HEAD は `3cd2b7fa4dfe7534c43ed05b8f19e9a29d62dfff` で、ローカル `feature/v0.20.0-i18n` の先端と一致した。翻訳の commit `0d1383dc405dacb9deb2da5943ef1381211d5c3e`（PJR-3ND7）を含む runner の worktree で作業した。

次の全 17 件について、frontmatter・本文・表・コメント・図とコードの翻訳行を原文と照合し、英語だけでも全文を通読した。変更後の文を原文へ戻って照合し、主体、動作、必須・禁止・推奨・任意、条件・例外、数値、対象範囲、抜けと追加を確認した。ID、コマンド、プレースホルダ、図の関連と多重度は維持した。日本語の原文、用語集、翻訳標準、CHANGELOG、設定、result、登録簿一覧、個票のステータスは変更していない。

次表のパスはすべて `cli:docs/en/specdojo/` からの相対パス。「読みやすさ」は整形を除く変更した本文行数で、同じ行の複数修正は 1 件と数える。意味・用語の変更を含む行は次節で扱い、この件数から除いた。

| 文書                                | 照合範囲                                  | 読みやすさの修正件数 |
| ----------------------------------- | ----------------------------------------- | -------------------- |
| `recipes/bac-recipe.md`             | 冒頭〜第 8 章                             | 2                    |
| `rulebooks/bac-rulebook.md`         | 冒頭〜第 7 章                             | 2                    |
| `samples/bac-sample.md`             | 冒頭〜第 3 章、BAC-01〜03 の全ケース      | 5                    |
| `templates/bac-template.md`         | 冒頭〜第 3 章、記入指示を含む             | 0                    |
| `rulebooks/bdd-rulebook.md`         | 冒頭〜第 7 章、全キーと検証手順           | 3                    |
| `rulebooks/bds-rulebook.md`         | 冒頭〜第 8 章、図を含む                   | 0                    |
| `samples/bds-sample.md`             | 冒頭〜第 9 章、週境界・再出力・例外を含む | 0                    |
| `recipes/bes-recipe.md`             | 冒頭〜第 8 章                             | 9                    |
| `rulebooks/bes-rulebook.md`         | 冒頭〜第 7 章                             | 10                   |
| `samples/bes-sample.md`             | 冒頭〜第 5.1 節、取引と発生回数を含む     | 3                    |
| `templates/bes-template.md`         | 冒頭〜第 5 章、記入指示を含む             | 2                    |
| `recipes/br-recipe.md`              | 冒頭〜第 8 章                             | 0                    |
| `rulebooks/br-rulebook.md`          | 冒頭〜第 7 章                             | 0                    |
| `samples/br-sample.md`              | 冒頭〜第 6 章、判定例 1〜9 と例外順を含む | 0                    |
| `templates/br-template.md`          | 冒頭〜第 6 章、記入指示を含む             | 0                    |
| `samples/ccd-sample.md`             | 冒頭〜第 5 章、図の全クラス・関連・PK     | 0                    |
| `rulebooks/ccd-mermaid-rulebook.md` | 冒頭〜第 7 章、継承・親子・参照の規則     | 0                    |

### 5.2. 意味・範囲・用語の修正

引用は変更部分の抜粋であり、対訳用語集ではない。強さを変える必要のある誤訳は見つからなかった。

| 文書・箇所               | 原文                                                        | 直す前の訳                                                                                  | 直した訳                                                                                      | 種類・理由                                                        |
| ------------------------ | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| BAC sample §1            | 単一店舗・端末1台                                           | a single shop with one tablet                                                               | a single shop with one device                                                                 | 範囲: 原文にない機種への限定を除去                                |
| BAC sample §2            | 端末と記録は支障なく使える状態                              | The tablet and the records can be used without trouble                                      | The device and the records can be used without trouble                                        | 範囲: 同上                                                        |
| BDS sample §3 契機       | 端末が最初に起動したとき                                    | when the tablet is first started                                                            | when the device is first started                                                              | 範囲: 同上。§4 のタブレットの明示は保持                           |
| BDS sample §3 取りこぼし | 端末を起動しなかった週                                      | weeks in which the tablet was not started                                                   | weeks in which the device was not started                                                     | 範囲: 同上                                                        |
| BDD rulebook §1          | 完成条件                                                    | Completion condition                                                                        | Done criteria                                                                                 | 用語: 業務プロセスの完了ではなく成果物の完成条件として訳し分け    |
| BES recipe §4.3          | 同じ排他区間の別の処理                                      | other processing in the same exclusive section                                              | other processing in the same critical section                                                 | 意味: 排他制御の区間だと分かる技術用語へ修正                      |
| BR rulebook §6.2         | 入力 / 概念データ・項目 / 利用目的 / 適用条件・欠損時の扱い | Input / Conceptual data / field / Purpose of use / Applicability and missing-value handling | Input / Conceptual data and field / Purpose of use / Applicability and missing-value handling | 意味: 概念データと項目を一列とし、4 列の推奨を 5 列と誤読させない |

読みやすさの修正は、BAC の判定方法の直訳、BDD の退避を表す evacuate（用語集の別名 move aside へ変更）、BES の成立を表す come to hold や make the fact hold などを、行為と対象が分かる表現に替えたもの。成立した事実、発生時点、要求者と成立主体の区別は原文と再照合した。

### 5.3. 章参照・用語の確認

対象内の `Content requirements`、`Conditions for occurrence`、`Factual data`、`When a reference does not exist yet`、BES の `What happened`・`When it happened`・`Who / what` を実際の見出しと照合した。BDS sample と CCD sample の同一文書内の章名も一致している。

本文から参照する英語版の未作成文書は次のとおり。訳の追加時に、表示名と引用した章名を再照合する。

- BAC rulebook、BDS rulebook: [[specdojo:deliverables-reference|成果物リファレンス]]。
- BAC・BDD・BDS・BES・BR・CCD の rulebook: [[specdojo:document-metadata-standard|ドキュメントメタ情報標準]]。BAC の引用する「型付き参照」も再照合する。
- BAC・BR の rulebook: [[specdojo:id-and-file-naming-standard|ドキュメントIDおよびファイル命名標準]]。
- BAC sample: [[specdojo:prj-success-criteria-and-acceptance-criteria-sample|成功基準と受入条件]]、[[specdojo:sample-authoring-standard|Sample 記述標準]]。後者の「運用ルール」も再照合する。
- BDS sample: [[specdojo:cdsd-sample|概念データストア定義]]。
- BES sample: [[specdojo:bes-index-sample|業務イベント一覧]]、[[specdojo:bdd-sample|業務データ辞書（駄菓子屋の販売管理）]]。
- CCD sample: [[specdojo:clis-sample|販売管理 CLI 仕様]]、[[specdojo:bdd-sample|業務データ辞書（駄菓子屋の販売管理）]]。

翻訳標準、`gl-kata.yaml`、`gl-sample.yaml` と領域別用語集を参照し、判定方法は assessment method、売上記録は sales transaction record とすることを確認した。販売記録の sales record とは区別して維持した。構造検査の warning 3 件は、BES recipe と BES rulebook の「モデル」がデータモデルを指し agent model ではないこと、BDS rulebook の「完了」が例示内の業務・作業の完了であって登録簿の列挙値ではないことから、現行訳を維持した。途中で出た BDD rulebook の「退避」警告は、削除せず注釈を別の場所へ移す意味に合う用語集の別名 move aside を採用して解消した。日本語の残留は全 17 件で 0 件。

### 5.4. 共通ルールの追加案

翻訳標準への提案（本タスクでは変更しない）:

- BAC sample と BDS sample で繰り返した、原文の「端末」を周辺の前提から tablet と限定する訳を避ける。機種を明示した行だけ具体名を使い、一般的な端末は device とする。「原文にない具体化をしない」方針の例として追加する。
- BES の recipe・rulebook・sample・template に共通する「成立」は、イベントなら occur、事実を成立させる主体なら establish the fact など、主語と対象に合わせて訳す。come to hold の逐語訳で成立条件と発生を曖昧にしない。共通の訳語を一律に増やすのではなく文体の例にする。

### 5.5. 原文の論点と次の対応

| 原文・箇所                   | 論点                                                                                                                                | 当面の扱い・次の対応                                                                                       |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| BAC recipe §7                | 観点名は「例外と継承」だが確認内容は停止判断と次担当の行為を扱う。「継承」が引き継ぎを意味するのか不明確                            | 訳の inheritance は原文どおり保持。原文の管理者が観点名を確認してから英訳へ反映する                        |
| BDS sample §7・§8            | §7 の「その週に販売記録がない商品の販売数は不明」と、§8 の全件 0・全休時に欠品商品を販売数 0 とする規則の優先関係が明記されていない | 英訳で条件を追加せず両方を保持。原文の管理者が例外の優先関係を確定してから反映する                         |
| CCD rulebook §6.2 と英訳の例 | クラス名と役割名を日本語にする規則を原文が指定している一方、英訳標準は図・例の日本語を訳す                                          | 日本語指定はそのまま訳し、翻訳された例も維持。標準の管理者が、英語で型を利用する際の言語指定を別途判断する |

### 5.6. 検証と申し送り

対象 17 件の構造検査は error 0 件、warning 3 件。warning の採否は §5.3 のとおり。変更した 10 英語文書と個票を Prettier で整形し、対象 17 件と個票の Markdown lint に合格した。カタログ検証も終了コード 0。対象外の成果物参照不足と未宣言 sample の warning がある。実行コマンドは executor evidence に記録する。構造テスト `cli:tests/docs/specdojo/translations.test.ts` は親 runner の `cli:test-docs` に委ね、executor では重複実行しない。全件テストと `docs:build` は実行・報告しない。

未翻訳参照先の再照合、共通ルール案の採否、原文の論点は §5.3〜§5.5 を後続の判断材料とする。CHANGELOG 文案は統括項目へ集約するため作成しない。

## 6. 関連ドキュメント

- [[prj-0001:pjr-480w-i18n-cross-agent-review|全件に使うレビュー手順案]]
- [[specdojo:translation-standard|翻訳標準]]
- [[specdojo:bac-rulebook|業務受入条件 作成ルール]]
- [[specdojo:bdd-rulebook|業務データ辞書 作成ルール]]
- [[specdojo:bds-rulebook|帳票仕様 作成ルール]]
- [[specdojo:bes-rulebook|業務イベント仕様 作成ルール]]
- [[specdojo:br-rulebook|ビジネスルール 作成ルール]]
- [[specdojo:ccd-mermaid-rulebook|Mermaid を用いた概念クラス図 作成ルール]]
