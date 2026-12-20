---
specdojo:
  id: prj-0001:pjr-7w4a-kata-set-maturity-check
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: low
  owner: DEV
  registered_at: "2026-12-20T01:14:28Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-20T04:58:12Z"
  conclusion: check:kata-column に、ready の rulebook が ready でない型を引く組の警告を足した（失敗にしない）。
  derived_from:
    - PJR-MDBW
---

# PJR-7W4A ready の rulebook が ready でない型を引くことを検査で知らせる

## 1. 概要

rulebook の recipe・sample・template の欄が指す型の status を照らし、ready の rulebook が draft などの型を引く組を検査で知らせる。既存の check:kata-column などの検査に足すか、別にするかを決めて実装する。

## 2. 入力

- 入力元: indie が ChatGPT に文書サイト（<https://docs.specdojo.org/ja/specdojo>）を見せて得たレビュー（specdojo-kata-review-2026-12-20.md、cli develop 1b8c55b 時点）。オーケストレーターが実物と照らして対応要否を決めた（2026-12-20）。
- 警告か失敗かは executor が案を出し、理由を対応結果に書く。今の該当は 4 組（ifx-file・pm-members・tsd・tsd-index）。

## 3. 完了条件

- rulebook の recipe・sample・template の欄が指す型の status を照らし、ready の rulebook が ready でない型を引く組を知らせる検査を、specdojo-cli に足す。既存の `check:kata-column`（`tools/` 配下）に足すか別の検査にするかを決め、理由を個票の対応結果に書く。
- 知らせ方は、今の該当の組（ifx-file・pm-members・tsd・tsd-index）があっても CI と lefthook が止まらないよう、警告とする（失敗にしない）。失敗に切り替える条件の案を対応結果に書く。
- deprecated の rulebook と、欄が `not-needed`・`undecided` のものは対象外とする。
- 検査を足したことと出力の例を、検査の説明のある文書に短く書く。どこに書いたかを対応結果に書く。
- 足した検査のテストを書き、cli で `npm run typecheck`、`npm run lint:ts` と足したテストを通す。`npm test` は親の検証で通す。
- CHANGELOG は変えない。個票の対応結果の「CHANGELOG に書く事項」の小節に、区分と行の文案を書く（利用者に影響が無ければ『なし』）。

## 4. 作業内容

| No  | 作業                                                                | 担当 | 状態 | メモ                                                      |
| --- | ------------------------------------------------------------------- | ---- | ---- | --------------------------------------------------------- |
| 1   | 検査の置き場所を決める（`check:kata-column` に足す）                | DEV  | done | 理由は対応結果に書いた                                    |
| 2   | `cli:src/docs/kata-maturity.ts` を足し `index kata-column` から呼ぶ | DEV  | done | 警告は標準エラー、終了コードは変えない                    |
| 3   | テスト `cli:tests/src/docs/kata-maturity.test.ts` を足す            | DEV  | done | 足したテストと関連の 2 ファイルが通った（18 件）          |
| 4   | コマンドリファレンスに検査と出力例を書く                            | DEV  | done | `index` の `build --only index` の節                      |
| 5   | `npm run typecheck`・`npm run lint:ts`・`npm test` を cli で通す    | DEV  | done | 親の検証（runner）で流す。executor は足したテストを流した |

## 5. 対応結果

### 5.1. 実施内容

- 置き場所: 既存の `check:kata-column`（実体は `specdojo index kata-column --check`、`tools/` 配下ではなく `cli:src/docs/index-command.ts`）に足した。rulebook の frontmatter の型の欄を同じ索引の項目から読む検査で、`npm run check` に既に入っているため、別の script や CI の段を増やさずに済む。判定の本体は別のモジュール `cli:src/docs/kata-maturity.ts` に分け、型の列の生成（`deliverables-reference-kata.ts`）とは独立させた。成果物リファレンスの表に載らない rulebook も索引から拾う。
- 判定: `status: ready` の rulebook の `recipe`・`sample`・`template` が指す型の文書の status が `ready` でないとき、組ごとに 1 行の警告を標準エラーへ出す。Markdown は frontmatter、YAML はルートか `x-spec-meta` の `status` を読む。`ready` でない rulebook（`deprecated` を含む）、`not-needed`・`undecided` の欄、索引で引けない ID（型の列で `sa:—` などと示される）は対象外。
- 今の出力（終了コード 0）は次の 5 行で、該当の 4 組（tsd は recipe と sample の 2 件）と一致する。

```text
Warning: ready rulebook specdojo:ifx-file-rulebook references sample specdojo:ifx-file-sample (status: draft)
Warning: ready rulebook specdojo:pm-members-rulebook references sample specdojo:pm-members-sample (status: draft)
Warning: ready rulebook specdojo:tsd-index-rulebook references sample specdojo:tsd-index-sample (status: draft)
Warning: ready rulebook specdojo:tsd-rulebook references recipe specdojo:tsd-recipe (status: draft)
Warning: ready rulebook specdojo:tsd-rulebook references sample specdojo:tsd-sample (status: draft)
```

### 5.2. 警告にした理由と失敗に切り替える条件の案

- 警告にした理由: 今 4 組が該当し、失敗にすると `npm run check` が止まる。型の `ready` への昇格は人の判断（grade と承認）で、検査を通すために executor が直せる差分ではない。
- 失敗に切り替える条件の案: 該当が 0 件になった時点で、`index kata-column --check` が警告の組を見つけたら終了コード 1 にする（`--strict` を足して `check:kata-column` に付ける形でもよい）。0 件になる前に切り替えるなら、残る組を許可リストに載せて新しい組だけを失敗にする。

### 5.3. 文書の場所

- [[specdojo:command-reference-deliverables|CLIコマンドリファレンス（成果物と計画）]] の `index` の表の `index kata-column --check` の行と、`build --only index` の節に、検査と出力例を足した。

### 5.4. CHANGELOG に書く事項

- 区分: Added
- 文案: `specdojo index kata-column` が、ready の rulebook の recipe・sample・template が ready でない型を指す組を標準エラーへ警告するようになりました（終了コードは変わりません）。

### 5.5. 変更ファイル

- `cli:src/docs/kata-maturity.ts`（新規）
- `cli:src/docs/index-command.ts`
- `cli:tests/src/docs/kata-maturity.test.ts`（新規）
- `cli:docs/ja/specdojo/references/command-reference-deliverables.md`

### 5.6. 残課題

- 該当の 4 組の型を `ready` にするかは、型の grade と人の承認で決める（本件の範囲外）。
- 失敗への切り替えは、上の案で別の項目として扱う。

オーケストレーターの確かめ（2026-12-20）: ブランチで typecheck が通り、足したテスト 5 件が通った。`specdojo index kata-column --check`（`npm run check:kata-column`）で、ready の rulebook が draft の型を引く組の警告が 5 件（ifx-file・pm-members・tsd-index の sample、tsd の recipe・sample）出て、終了コードは 0 だった（失敗にしない）。cli の develop へ --no-ff で取り込んだ。

## 6. 関連ドキュメント

- [[specdojo:command-reference-deliverables|CLIコマンドリファレンス（成果物と計画）]]
- [[specdojo:deliverables-reference|成果物リファレンス]]
