---
specdojo:
  id: prj-0001:pjr-b4pg-command-stability-scope
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  owner: DEV
  registered_at: "2026-12-20T01:52:39Z"
  due_on: "2026-12-24"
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

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
