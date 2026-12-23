---
specdojo:
  id: prj-0001:pjr-h32t-i18n-draft-review-18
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
  registered_at: "2026-12-22T22:42:57Z"
  completed_at: "2026-12-23T06:57:53Z"
  conclusion: 第 18 組の英語版を Fable が原文と突き合わせて直し、feature/v0.20.0-i18n に入った。
  derived_from:
    - PJR-CYHR
---

# PJR-H32T draft の英語版を別の agent がレビューする（第 18 組／18）

## 1. 概要

opus が訳した第 18 組の 4 件を、fable が原文との照合と英語だけの通読で確かめて直す

## 2. 入力

- レビューの手順は PJR-480W の対応結果の「全件に使うレビュー手順案」による
- 2026-12-23 に indie が、レビューの担い手を fable にするよう依頼した

## 3. 完了条件

第 18 組の英訳（同じ番号の「英訳する」の項目）が cli の feature/v0.20.0-i18n に入った後に行う。原文は cli の日本語版の同じ相対パス。

- 次の 4 件の全文を、原文と 1 文ずつ（表はセルごと、図・コードは訳した行ごとに）照合し、主体・動作・強さ・条件・例外・数値・範囲の食い違いと、抜け・足しすぎを直してある。
  - `cli:docs/en/specdojo/samples/kinuya-accounting-mip-index-sample.md`
  - `cli:docs/en/specdojo/samples/kinuya-accounting-prj-overview-sample.md`
  - `cli:docs/en/specdojo/samples/kinuya-accounting-prj-scope-sample.md`
  - `cli:docs/en/specdojo/samples/kinuya-accounting-prj-success-criteria-and-acceptance-criteria-sample.md`
- 原文を見ずに全文を英語だけで読み、意味が取れない・取り違える箇所を直し、直した差分を原文と照合し直してある。
- 日本語が残っていない。名前を挙げている章が、英語版のある参照先の見出しと同じである。訳語が用語集と翻訳標準に合っている。
- 意味・強さ・範囲の誤りは、原文・直す前・直した訳を対応結果の表に書く。読みやすさだけの直しは、文書ごとの件数だけでよい。
- 2 件以上の文書にある同じ種類の誤りは、翻訳標準か用語集に足す決まりの案として書く。原文の側の誤りや食い違いは、直さずに一覧に書く。
- 日本語の原文 `cli:docs/ja/` は変えない。翻訳標準 `cli:docs/ja/specdojo/standards/translation-standard.md` は変えない。用語集 `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` は変えない。用語集の完成例 `cli:docs/ja/specdojo/samples/gl-sample.yaml` は変えない。構造の検査 `cli:tests/docs/specdojo/translations.test.ts` は変えない。`CHANGELOG.md` は変えない。保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない（消せなかったものは、パスを申し送りに書けば残さなかったものとみなす）。
- 整形・lint と、構造の検査が通る。流せない検査は親の検証と orchestrator に任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。用語の警告の一覧は orchestrator が流して見る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                                                 | 担当 | 状態 | メモ                                                     |
| --- | ---------------------------------------------------- | ---- | ---- | -------------------------------------------------------- |
| 1   | 4 件を原文と 1 文ずつ（表はセルごとに）照合して直す  | DEV  | done | 意味・強さ・範囲の直し 5 件                              |
| 2   | 英語だけで通読して直し、直した差分を原文と照合し直す | DEV  | done | 読みやすさの直し 10 件                                   |
| 3   | 日本語の残り・章の名前・訳語を確かめる               | DEV  | done | 日本語の残りなし。英語版の無い参照先 4 件を一覧にした    |
| 4   | 決まりの案と原文の側の論点を書く                     | DEV  | done | 決まりの案 2 件、原文の論点 3 件                         |
| 5   | 整形・lint を流す                                    | DEV  | done | 構造の検査と用語の警告は親の検証と orchestrator に任せた |

## 5. 対応結果

### 5.1. 実施範囲と結果

opus が訳した第 18 組の 4 件を、fable が cli のタスク用 worktree で確かめた。全文を原文と 1 文ずつ（表はセルごとに）照合し、その後に原文を見ずに英語だけで通読して、直した差分を原文と照合し直した。4 件にコードブロックと図は無い。日付・金額・件数・ID（AC・MC・SC・BV・GO・BAC・CH・P-05）・目印・wikilink の ID は原文と一致していた。日本語は残っていない。

| 対象（cli の `docs/en/specdojo/samples/` のファイル）                      | 意味・強さ・範囲の直し | 読みやすさの直し |
| -------------------------------------------------------------------------- | ---------------------- | ---------------- |
| `kinuya-accounting-mip-index-sample.md`                                    | 2 件                   | 4 件             |
| `kinuya-accounting-prj-overview-sample.md`                                 | 3 件                   | 1 件             |
| `kinuya-accounting-prj-scope-sample.md`                                    | 0 件                   | 4 件             |
| `kinuya-accounting-prj-success-criteria-and-acceptance-criteria-sample.md` | 0 件                   | 1 件             |

### 5.2. 意味・強さ・範囲の直し

| 文書・場所                     | 原文                                     | 直す前の訳                                                                   | 直した訳                                                                    | 種類                                                                                       |
| ------------------------------ | ---------------------------------------- | ---------------------------------------------------------------------------- | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| 移行計画「移行方式と期間」     | 帳簿を一度に切り替える一斉方式とし       | a one-time switchover in which the books are switched all at once            | an all-at-once switchover in which the books are switched in a single step  | 意味: 「一度に」が「一度きり」（one-time）に読めた                                         |
| 移行計画「カットオーバー概要」 | 商品と元入金の入力・釣り合いの照合       | Entry of product inventory and owner's capital, and comparison of the totals | Entry of product inventory and owner's capital, and check that they balance | 意味: 「釣り合い」が落ち、MC-03 の証跡「合計の照合」と同じ語になっていた                   |
| プロジェクト概要「必要性」     | 後継の税理士に記帳と申告を頼み続けるには | to a tax accountant after the succession                                     | to the successor tax accountant                                             | 範囲: 頼む相手が特定の「後継の税理士」から不特定の税理士へ広がっていた                     |
| プロジェクト概要「必要性」     | 月ごとに…確かめたいと求めている          | The successor tax accountant wants to check every month                      | The successor tax accountant asks to check every month                      | 強さ: 求め（依頼）が希望に弱まっていた                                                     |
| プロジェクト概要「期待効果」   | 確定した成功判定は…で管理する            | The finalized success criteria are managed in                                | The finalized success assessment is managed in                              | 意味: 「判定」が「基準」になっていた。既存の英語版 `prj-overview-sample.md` の訳に合わせた |

読みやすさの直しは、主語の無い文の補い（スコープ「対象期間」の 2027 年 7 月以降、「対象システム」の境界）、係り先の明示（移行計画の「1 月分の締めの結果から使う」「つけ残高の差に」）、不自然な受動態（移行計画「直す根拠を聞けない」）、「知らせる」の訳（announce を notice へ、3 件の文書）である。

### 5.3. 直さなかった判断

- 「会計」は用語集の完成例で `checkout`（店頭の手続き）だが、4 件では帳簿の会計を指すため `accounting` のままにした。用語集の注記も帳簿の会計を含めないとしている。用語の警告が出ても直さない。
- 「明細」は、つけの明細を `line item`、「2026 年中の取引の明細」を `details of the transactions` と訳し分けてある。後者は商品ごとの行でなく取引の内訳を指すため、そのままにした。
- 「問屋」は `wholesaler` のままにした。用語集の「仕入先」（`supplier`）の別名に「問屋」は無い。
- プロジェクト概要「必要性」の `_ASSUMPTION_` の文は、訳が 2 文に分けて「The issues to address are …」を足している。原文の「〜に、〜を用意すると」の係りを英語で保つための分割で、内容は足していないため、そのままにした。

### 5.4. 章の名前と、英語版の無い参照先

4 件の間で名前を挙げている章（「前提・制約」「移行対象一覧（スコープ/非対象）」「基本的な考え方」「境界の判断基準」「スコープ外」「例外条件と未解決事項」）は、英語版の見出しと同じ文字列である。H1 と `##` 以下の見出しは、同じ型の既存の英語版（`mip-index-sample.md`・`prj-overview-sample.md`・`prj-scope-sample.md`・`prj-success-criteria-and-acceptance-criteria-sample.md`）と同じ訳である。

次の参照先は英語版がまだ無い。英訳が入ったら、章の名前と表示名を照合し直す。

- `specdojo:kinuya-accounting-dmd-opening-balance-sample`: 「性能/所要時間見積」「移行手順（手動/バッチ/ツール）」「検証方法（件数照合/サンプル照合/重要値）」。同じ型の `dmd-sample.md` の英語版の見出しとは一致している。
- `specdojo:kinuya-accounting-bac-sample`: 「共通前提」（`the common premises`）と BAC-06。
- `specdojo:kinuya-accounting-cdfd-overview-sample`: 表示名「橋渡しの業務」。
- `specdojo:kinuya-accounting-cdfd-bridge-sample`: 表示名「橋渡しの CDFD」と P-05。

### 5.5. 翻訳標準・用語集に足す決まりの案

- 用語集の完成例に、会計の橋渡しの語を足す。4 件すべてで繰り返し使うが `gl-sample.yaml` に無く、翻訳標準の「訳語」（用語集に無い語を繰り返し使う場合は、先に用語集へ足す）に当たる。今の訳は 4 件の間でそろっている: 勘定科目 `account`、開始残高 `opening balance`、仕訳 `journal entry`、日次の締め `daily closing`、帳簿・帳面 `books`、元入金 `owner's capital`、商品（科目）`product inventory`、決算 `annual accounts`、税区分 `tax category`、確認資料 `check report`、照合 `reconciliation`（移行の値の見比べは `comparison`）、後継の税理士 `successor tax accountant`、問屋 `wholesaler`、橋渡し `bridge`、現金過不足 `cash overages and shortages`。
- 翻訳標準の「強さと言い回し」に、「知らせる」（置いた資料を相手へ伝える）は `notify` または `give notice` とし、公表に読める `announce` を使わない、を足す。プロジェクト概要・スコープ・成功基準の 3 件にあった。

### 5.6. 原文の側の論点（直していない）

- プロジェクト概要「背景」: 「売上は現金だけで、つけ（後払い）は販売管理で管理している」は、現金だけと言った直後につけが出て、食い違って読める。「前提条件」の「キャッシュレス決済は扱わない」の意味なら、そう書くとよい。
- プロジェクトスコープ「スコープ変更方針」: 「店主または後継の税理士が、店主へ変更を申し出る」は、店主が店主へ申し出る形になっている。
- 移行計画「体制・役割」: 後継の税理士の行の「GO にしない」は、GO を判断する店主の動作か、後継の税理士の動作かが決まらない。訳は主体を足さず `the decision is not GO` のままにした。

### 5.7. 検証と申し送り

- cli の `npx prettier --write` と `npx markdownlint` を対象 4 件に、project の `npx prettier --write`・`npx markdownlint` を本個票に流し、どちらも通った。`npx specdojo catalog validate --project prj-0001` は error 0 件で、範囲の外の warning（rulebook に宣言の無い sample など）だけが出た。project の `package.json` に `validate:history-links` の script は無いため、流していない。
- 構造の検査（`cli:tests/docs/specdojo/translations.test.ts`）は親の検証の `cli:test-docs` に任せた。用語の警告の一覧は orchestrator が流して見る。「会計」の警告は「直さなかった判断」のとおり直さない。
- 日本語の原文・翻訳標準・用語集・用語集の完成例・構造の検査・`CHANGELOG.md`・保護された設定は変えていない。一時ファイルは作っていない。

## 6. 関連ドキュメント

- [[prj-0001:pjr-480w-i18n-cross-agent-review|レビューの手順の元になった項目]]
- [[specdojo:translation-standard|翻訳標準]]
- [[specdojo:kinuya-accounting-mip-index-sample|移行計画: 概要（きぬや会計の帳簿）]]
- [[specdojo:kinuya-accounting-prj-overview-sample|プロジェクト概要: きぬや会計の橋渡し]]
- [[specdojo:kinuya-accounting-prj-scope-sample|プロジェクトスコープ: きぬや会計の橋渡し]]
- [[specdojo:kinuya-accounting-prj-success-criteria-and-acceptance-criteria-sample|成功基準と受入条件: きぬや会計の橋渡し]]
