---
specdojo:
  id: prj-0001:pjr-cw4r-catalog-validate-viewpoint
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: review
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

- `catalog validate` が `done_criteria[].viewpoint` を project の観点定義（継承を解決した結果）と突き合わせ、観点定義に無い観点と、`grade_targets` が `deliverable` を含まない観点をエラーにする。型の置き場と `trash` の項目は存在だけを確かめる。`viewpoints_path` のファイルが無いときは警告を 1 件出して飛ばす。
- 実装は executor（`ad3dec2`・`e413a99`）。オーケストレーターが、対象 project の解決に `current_project` を足し、仮の名前の雛形カタログの検査を `template-catalog-viewpoints.test.ts` に改めた（`8c94e2b`）。
- cli develop へ `bc1c664` で取り込んだ。merge の hook で typecheck と単体テスト（488 files passed）が通り、dist を作り直した。
- 確かめたこと: prj-0001 の `catalog validate` でエラー 0 件（警告は以前からの based_on のもの）。prj-0002 は `catalog_path` が未設定で、修正の前後で同じ結果。単体テストは、存在しない観点・型だけの観点・通る観点・観点定義が無い場合を含む。コマンドリファレンスと CHANGELOG の Unreleased に追記済み。
- 残り: ガイドなど50件の採点し直しは PJR-C5HG の下で続ける。

## 6. 関連ドキュメント

- [[specdojo:command-reference|コマンドリファレンス]]: `catalog validate` の説明に観点の検査を書き足した。
- [[specdojo:pm-review-viewpoints|共通レビュー観点一覧]]: 突き合わせ先の共通の観点定義。
- [[prj-0001:pm-review-viewpoints]]: prj-0001 の観点定義（`viewpoints_path`）。
- [[prj-0001:dct-kata]]: 型の置き場の項目が `grade_targets: [kata]` の観点を使う例。`grade_targets` の検査の範囲を決めた根拠。
