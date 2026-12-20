---
specdojo:
  id: prj-0001:pjr-yd67-cli-option-snapshot-test
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  owner: DEV
  registered_at: "2026-12-20T01:52:04Z"
  due_on: "2026-12-24"
---

# PJR-YD67 CLI のオプションのスナップショットのテストを足し、stable のコマンドの互換を壊す変更で落とす

## 1. 概要

commander の木からコマンドごとのオプションと位置引数を一覧にしたスナップショットを置き、stable のコマンドでの削除・改名・引数の変更をテストで止める。stable の条件の「形を機械で確かめる手段」の土台にする。

## 2. 入力

- indie との会話（2026-12-20）: コマンドの区分は stable 7・experimental 27。stable の条件（形を機械で確かめる手段と移行の道）のうち、CLI は今 --help の印と区分の表のテストだけで、stable のコマンドもオプションや出力を固定するテストが無い。オプションのスナップショットのテストと、約束の範囲（人向けの表示は約束しない）を書くことを土台にし、上げる候補は question で決める。

## 3. 完了条件

- specdojo-cli に、commander のコマンドの木を辿って、コマンドの経路ごとにオプション（フラグの名前、引数の有無と名前、既定値、必須か）と位置引数を一覧にするテストを足す。一覧はスナップショットのファイルとしてリポジトリに置く。
- 区分が stable のコマンド（`src/shared/command-stability.ts` の `commandStability` と `optionStability` で決まるもの）で、オプション・位置引数の削除・改名・引数の変更があるとテストが落ちる。足すのは落ちない。experimental のコマンドの変更は、スナップショットを更新すれば通る。
- スナップショットの更新の手順（コマンド 1 つで作り直せること）と、stable の変更で落ちたときの対処（移行のお知らせを付けるか、区分を見直すか）を、テストのファイルの冒頭か開発の文書に短く書く。どこに書いたかを個票の対応結果に書く。
- 検査: cli で `npm run typecheck`、`npm run lint:ts` と足したテストを通し、`npm test` は親の検証で通す。
- CHANGELOG は変えない。個票の対応結果の「CHANGELOG に書く事項」の小節に、区分と行の文案を書く（利用者に影響が無ければ『なし』）。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
