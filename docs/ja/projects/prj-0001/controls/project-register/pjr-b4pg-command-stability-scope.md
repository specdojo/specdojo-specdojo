---
specdojo:
  id: prj-0001:pjr-b4pg-command-stability-scope
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: DEV
  registered_at: "2026-12-20T01:52:39Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-20T05:40:46Z"
  conclusion: stable の約束の範囲を書き、PJR-7FPT の決定どおり config・exec status/validate/plan・where・doctor を stable に上げた。
  derived_from:
    - PJR-YD67
  depends_on:
    - PJR-GQHB
---

# PJR-B4PG 安定度の区分に、stable のコマンドが約束する範囲を書く

## 1. 概要

コマンドリファレンスの安定度の区分に、stable が約束するもの（経路・オプション・位置引数・--json の出力・ファイルの出力）と約束しないもの（人が読む表示）を書き、形を確かめる手段をオプションのスナップショットのテストに合わせる。

## 2. 入力

- indie との会話（2026-12-20）: コマンドの区分は stable 7・experimental 27。stable の条件（形を機械で確かめる手段と移行の道）のうち、CLI は今 --help の印と区分の表のテストだけで、stable のコマンドもオプションや出力を固定するテストが無い。オプションのスナップショットのテストと、約束の範囲（人向けの表示は約束しない）を書くことを土台にし、上げる候補は question で決める。
- コマンドリファレンスの分割（PJR-GQHB）の後に流す。安定度の区分の章を触る PJR-XRD5 とは並べて流さない。

## 3. 完了条件

- コマンドリファレンスの「安定度の区分」に、stable のコマンドが約束する範囲を書く（PJR-7FPT の決定）。約束するのは、コマンドの経路・オプション・位置引数・終了コード。人が読む表示の文面と並び、`--json` の出力は約束しない（experimental の扱い）と明記する。ファイルへの出力（記録・索引など）は「約束ごとの一覧」のそれぞれの行の区分に従うと書く。
- 「約束ごとの一覧」の「CLI のコマンドとオプション」の行の「形を確かめる手段」を、オプションのスナップショットのテスト（PJR-YD67）に合わせて直す。
- 区分の表（cli の `src/shared/command-stability.ts` とコマンドリファレンスの「コマンドの区分」）で、次を stable に上げる: `config`（`init`・`show`・`set-user`・`scaffold`）、`exec status`、`exec validate`、`exec plan`、`where`、`doctor`。ほかの値は変えない。`--help` の `[stable]` の印が表と一致すること。
- 検査: cli で `npm run lint:md`、`npm run lint:fm` を通し、`npm test` は親の検証で通す（区分の表とコードの一致のテスト、オプションのスナップショットのテストを含む。スナップショットは区分の変更だけなら作り直さない）。
- CHANGELOG は変えない。個票の対応結果の「CHANGELOG に書く事項」の小節に、区分と行の文案を書く。

- 2 回目（2026-12-20 のオーケストレーターの確かめ）: 1 回目の完了条件の「スナップショットは区分の変更だけなら作り直さない」は書き誤りだった。スナップショットは各コマンドの `stability` を持つため、区分を変えたら作り直して今の区分に合わせる。`tests/src/shared/command-shape.test.ts` に足した `withRecordedStability`（記録した古い区分を保つ処理）とそのテストを外し、`npx vitest run --config vitest.unit.config.ts tests/src/shared/command-shape.test.ts -u` でスナップショットを作り直す。スナップショットの差分が、上げた 8 つの経路（`config` と 4 つのサブコマンド、`exec status`・`exec validate`・`exec plan`、`where`、`doctor`。サブコマンドは親の区分を引き継ぐものを含む）の `stability` の行だけであることを確かめ、対応結果に差分の行数を書く。区分の表・コマンドリファレンスの直しはそのままでよい。

## 4. 作業内容

| No  | 作業                                                  | 担当 | 状態 | メモ                                                                                                                                   |
| --- | ----------------------------------------------------- | ---- | ---- | -------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | stable の保証範囲と形を確かめる手段を記載する         | DEV  | done | PJR-7FPT の決定に従い、コマンドリファレンスの「安定度の区分」を更新                                                                    |
| 2   | 指定したコマンドを stable に上げ、区分の表を合わせる  | DEV  | done | `config`・`exec status`・`exec validate`・`exec plan`・`where`・`doctor`。ほかの区分は維持                                             |
| 3   | 区分・help のテストとスナップショットの比較を合わせる | DEV  | done | 2 回目の指示に従い、古い区分を保つ処理とそのテストを削除。スナップショットを再生成し、指定対象の 10 経路の区分だけが変わったことを確認 |
| 4   | 整形と文書の検査を実施する                            | DEV  | done | cli の `npm run lint:md`・`npm run lint:fm` とカタログ検証が成功。単体・統合・型・TS lint などの指定検査は親 runner が実行             |

## 5. 対応結果

- 完了条件を正本として、[[prj-0001:pjr-7fpt-command-stability-promotion|stable に上げるコマンドの決定]]を反映した。概要の入力より後の決定であるため、`--json` の出力は保証対象外とした。
- `cli:docs/ja/specdojo/references/command-reference.md`: stable が保証する範囲を経路・オプション・位置引数・終了コードと明記。人向けの表示の文面・並びと `--json` の出力は experimental、ファイルへの出力は「約束ごとの一覧」の各行に従うと記載した。CLI の行の検証手段にオプション・位置引数・別名のスナップショットのテストを記載した。
- `cli:src/shared/command-stability.ts`: 指定の 6 項目を stable に上げ、文書の表も合わせた。`config init`・`show`・`set-user`・`scaffold` は親の区分を引き継ぐ。
- `cli:tests/src/shared/command-stability.test.ts`: `exec status` の旧期待値を更新し、指定したサブコマンドの区分継承と、区分表の全経路の説明・自身の help の印を確認するよう変更した。既存のコードと文書の表の一致検査は維持した。
- `cli:tests/src/shared/command-shape.test.ts`: 2 回目の指示に従い、`withRecordedStability` とそのテストを削除し、現在の形を区分も含めて直接比較するようにした。冒頭の更新手順も、区分を変えたときに作り直す記述に訂正した。stable の互換判定と、互換を壊す場合に `-u` でも更新を止める検査は維持した。
- `cli:tests/src/shared/command-shape.snapshot.json`: 指定の `npx vitest run --config vitest.unit.config.ts tests/src/shared/command-shape.test.ts -u` で再生成した。完了条件の「8 つ」は列挙された経路数と一致せず、実際は `config` と 4 サブコマンド、`exec status`・`exec validate`・`exec plan`、`where`、`doctor` の 10 経路だった。JSON の比較で、この 10 経路の `stability` が experimental から stable に変わったことと、他の形の変更がないことを確認した。差分は追加 10 行・削除 16 行（計 26 行）。`config` の区分が短くなり Prettier が 7 行のオブジェクトを 1 行に整形した分を含み、意味上の変更は区分 10 件だけである。
- 検証（2 回目）: 再生成のコマンドは 6 テスト成功、スナップショット 1 件更新。cli の `npm run lint:md`・`npm run lint:fm` は成功。`npx specdojo catalog validate --project prj-0001` は成功（設定上の製品リポジトリのパスに文書が見つからない旨の警告あり）。Prettier で変更ファイルを整形した。再生成以外の親 runner の指定検査は executor で重複実行せず、結果は親の evidence に委ねる。
- 残課題: なし。CHANGELOG と登録簿の状態は変更していない。

### 5.1. CHANGELOG に書く事項

- 区分: Changed
- 文案: `config`（`init`・`show`・`set-user`・`scaffold`）、`exec status`・`exec validate`・`exec plan`、`where`、`doctor` を stable に変更。stable のコマンドの保証範囲を経路・オプション・位置引数・終了コードと明記し、人向けの表示と `--json` 出力は experimental、ファイル出力は各形式の区分に従うことを明確にした。

オーケストレーターの確かめ（2026-12-20）: 2 回目で古い区分を保つ処理は外れた。スナップショットの差分は、上げた 10 の経路（config とその 4 サブコマンド、exec status・validate・plan、where、doctor）の stability の行と、config の項目の整形だけだった。cli の develop に --no-ff で取り込み、develop で command-shape・command-stability のテスト 13 件が通り、--help の印（例: exec status に [stable]）が表と一致した。コマンドリファレンスに約束の範囲（経路・オプション・位置引数・終了コード。表示の文面・並びと --json は約束しない）が書かれた。

## 6. 関連ドキュメント

- [[specdojo:command-reference|CLIコマンドリファレンス]]: 保証範囲とコマンドの区分の変更先。
- [[prj-0001:pjr-7fpt-command-stability-promotion|stable に上げるコマンドを決める]]: 保証範囲と昇格対象の決定。
- [[prj-0001:pjr-yd67-cli-option-snapshot-test|CLI のオプションのスナップショットのテスト]]: 形を確かめる手段。
