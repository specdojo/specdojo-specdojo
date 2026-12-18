---
specdojo:
  id: prj-0001:pjr-cw4r-catalog-validate-viewpoint
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  owner: DEV
  registered_at: "2026-12-18T03:18:28Z"
---

# PJR-CW4R カタログ検査で、成果物の採点で使えない観点を止める

## 1. 概要

catalog validate が done_criteria の viewpoint を検査せず、型だけの観点（vp-qe-kata-conformance）を指定したガイドの採点が毎回止まった。存在しない観点と成果物に使えない観点をエラーにする。0.19.0 に入れる。

## 2. 入力

- 2026-12-18 に dct-framework-docs.yaml の完了条件が `grade_targets:` [kata] の観点を指していて、exec-watch-guide の grade が unknown or non-applicable viewpoint で止まった（a1969a56d で修正済み）。
- 利用者（indie）の指示: 0.19.0 のリリース前に直し、その後ガイドなど50件を採点し直す。

## 3. 完了条件

- `specdojo catalog validate` が、`dct-*.yaml` の各成果物の `done_criteria[].viewpoint` を、その project の観点定義（`viewpoints_path`、未設定なら共通の観点定義。継承を解決した結果）と突き合わせる。
- 観点定義に存在しない `viewpoint` はエラーにし、ファイル・`local_id`・観点 ID を表示する。
- `grade_targets` が `deliverable` を含まない観点（例: `vp-qe-kata-conformance` のように `grade_targets: [kata]` の観点）はエラーにし、成果物の採点で使えないことを表示する。`grade_targets` を省いた観点は通す。
- 観点定義が見つからない project（`viewpoints_path` を指定しているがファイルが無い場合）では、観点の検査を飛ばして警告を 1 件出す。既存の検査は変えない。
- 単体テストを足す: 存在しない観点でエラー、型だけの観点でエラー、成果物に使える観点と `grade_targets` を省いた観点で通る、観点定義が無いときは警告。
- このリポジトリ（specdojo-specdojo）の prj-0001 と、テスト用の雛形のカタログで `catalog validate` が通る（親の検証で確かめる）。
- `docs/ja/specdojo/references/command-reference.md` の `catalog validate` の説明に、観点の検査を書き足す。CHANGELOG の Unreleased に 1 行足す。
- typecheck・単体テスト・lint は親の検証で通す。

## 4. 作業内容

| No  | 作業                                                         | 担当                  | 状態 | メモ                                                                                                       |
| --- | ------------------------------------------------------------ | --------------------- | ---- | ---------------------------------------------------------------------------------------------------------- |
| 1   | `validateDctDoc` に観点の存在と `grade_targets` の検査を足す | executor              | done | `cli:src/catalog/viewpoints-check.ts` を新設し、`validateDctDoc` の第 6 引数と `catalog validate` から呼ぶ |
| 2   | 単体テストを足す                                             | executor              | done | `cli:tests/src/catalog/viewpoints-check.test.ts` と雛形のカタログの検査（下記の申し送りを参照）            |
| 3   | コマンドリファレンスと CHANGELOG を更新する                  | executor              | done | `catalog / deliverable` の章と CHANGELOG の Unreleased（変更）に 1 行                                      |
| 4   | cli develop へ取り込み、ガイドなど50件を採点し直す           | specdojo-orchestrator | open | executor の担当外。統合と grade の起動は orchestrator が行う                                               |

## 5. 対応結果

- 実施内容:
  - `catalog validate` は、`done_criteria[].viewpoint` を project の観点定義と突き合わせる。観点定義は `viewpoints_path` の継承を解決した結果で、未設定なら共通の観点定義を使う。観点定義に無い観点は、ファイル・`local_id`・観点 ID を付けてエラーにする。成果物として採点する項目で、`grade_targets` が `deliverable` を含まない観点も、成果物の採点で使えない旨を表示してエラーにする。`grade_targets` を省いた観点は通す。
  - `viewpoints_path` を指定していてファイルが無い project では、観点の検査を飛ばし、警告を 1 件出す。観点定義を渡さない呼び出し（`plan-generate` など）は、これまでどおり観点を検査しない。
  - `viewpoint` が空の項目は検査しない。空の項目は雛形・テストの組み立てで使われているため。
- _ASSUMPTION_: `grade_targets` の検査は「成果物として採点する項目」に限った。型の置き場（`docs/ja/specdojo/` の `rulebooks`・`recipes`・`samples`・`templates`、`<repo>:` 修飾を含む）と `trash` の項目は、観点の存在だけを確かめる。
  - 根拠: grade は型の置き場の文書を target `kata` で採点し、そのときは `done_criteria` を読まない（`grade run`・`grade apply` は target が `deliverable` のときだけ読む）。`trash` は採点の対象から外れる。実際に prj-0001 の [[prj-0001:dct-kata]] の sample は target `kata` で採点されており、`vp-qe-kata-conformance` を正しく使っている。
  - 完了条件どおりにすべての項目で `deliverable` を必須にすると、[[prj-0001:dct-kata]] で約 40 件のエラーになり、完了条件の「prj-0001 で `catalog validate` が通る」と両立しない。
  - 次のアクション: この扱いでよいかを確認する。sample などを target `deliverable` でも採点する運用にするなら、型の置き場の項目にも `deliverable` を求める検査へ変える。
- 確認:
  - 一時的なテストで、prj-0001 の観点定義（28 件）とカタログに新しい検査をかけた。観点のエラーは 0 件だった。
  - 共通の観点定義と雛形のカタログ（`cli:docs/ja/specdojo/templates/dct-*-template.yaml`）でも、観点のエラーは 0 件だった。
  - `tests/src/catalog/` の単体テストは 300 件すべて通った。`catalog validate` の実際の実行と typecheck・lint は親の検証で確かめる。
- 申し送り:
  - 雛形のカタログの回帰テストは `cli:tests/src/catalog/zz-cw4r-scratch.test.ts` に置いた。agent の権限ではファイルを消せず名前も変えられなかったため、統合の前に `template-catalog-viewpoints.test.ts` などへ名前を変えるとよい。
  - 0.19.0 では、仮定の扱いの確認と作業内容の 4 行目（統合と採点し直し）が残る。

## 6. 関連ドキュメント

- [[specdojo:command-reference|コマンドリファレンス]]: `catalog validate` の説明に観点の検査を書き足した。
- [[specdojo:pm-review-viewpoints|共通レビュー観点一覧]]: 突き合わせ先の共通の観点定義。
- [[prj-0001:pm-review-viewpoints]]: prj-0001 の観点定義（`viewpoints_path`）。
- [[prj-0001:dct-kata]]: 型の置き場の項目が `grade_targets: [kata]` の観点を使う例。`grade_targets` の検査の範囲を決めた根拠。
