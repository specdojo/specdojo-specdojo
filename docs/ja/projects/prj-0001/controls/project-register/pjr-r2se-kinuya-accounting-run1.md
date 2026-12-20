---
specdojo:
  id: prj-0001:pjr-r2se-kinuya-accounting-run1
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: hard
  owner: BA
  registered_at: "2026-12-20T06:06:11Z"
  due_on: "2026-12-26"
  block_reason: "parent validation failed: cli:lint-mermaid"
  derived_from:
    - PJR-FFTX
  depends_on:
    - PJR-PN15
---

# PJR-R2SE きぬやの会計システムの通しの文書を型だけで作る（1 周目）

## 1. 概要

通しの sample（PJR-FFTX）の本番の 1 周目。きぬやの会計システムを作るシナリオで、型だけを手がかりに prj から BAC までを作り、途中の変更を入れ、samples/ に kinuya-accounting- を付けて置き、型の不足を記録する

## 2. 入力

- PJR-PN15 の決定（2026-12-20、indie）に従う。題材は駄菓子屋きぬやの会計システム、範囲は日次の仕訳から月次の締め・年度の決算書まで、途中の変更は税理士への月次データの出力。
- 今晩の夜間に流す。型の直しは後の todo で行い、この todo では型を変えない。

## 3. 完了条件

- 一時的なフォルダ（`tmp/scenario/kinuya-accounting/` など、git 管理の外）で `specdojo init` した作業場所を作り、PJR-PN15 の決定のとおり、駄菓子屋きぬやの会計システムを作るシナリオのメモ（目的・関係者・制約・範囲・販売管理との境目・途中で入れる変更）を書く。範囲は日次の仕訳から月次の締め、年度の決算書まで。税・会計の制度に関わる点は `_ASSUMPTION_` で前提として示し、税率や制度の細かい規定を事実として書かない。
- 型（cli の `docs/ja/specdojo/` の rulebook・recipe・template）だけを手がかりに、prj（概要・範囲・成功と受け入れの基準）→ CDFD → BR → BPS → BES → BAC の順に、各段でシナリオのメモと前の段の文書を入力にして作る。今の sample（きぬやの販売管理など）を手本として読まない。型で足りず迷った点、型が求める入力が無かった点は、補わずに記録する。
- 初回の一式の後に、途中の変更（月次で税理士に渡すデータの出力を足す）を入れ、直すべき文書を型から特定して直す。変更の前と後、直した文書と理由を記録する。
- できた文書を cli の `samples/` の直下へ `kinuya-accounting-<型の名前>-sample.md` として置き、frontmatter の `specdojo.id` を `specdojo:kinuya-accounting-<型の名前>-sample`、`specdojo.type` を各型の成果物の type、`specdojo.status` を draft、`specdojo.rulebook` を各型の rulebook にする。文書どうしの参照は置き換えた ID の wikilink にする。今の sample と rulebook の `sample` の欄は変えない。
- 型をまたぐつながり（ID の一意性と参照先、用語の意味、目的から業務・出来事・受入までの追跡、変更の波及の漏れ）を確かめた結果と、型で迷った点・型の不足の一覧（型ごと）を、個票の対応結果に書く。型そのものは直さない（直しは後の todo で行う）。
- 検査: cli で `npm run lint:md`、`npm run lint:fm`、`npm run validate:schema`、`npm run check:kata-column` を通す（索引の作り直しは `specdojo build --only index`）。統合の後にオーケストレーターが一式を grade する。
- CHANGELOG は変えない。対応結果の「CHANGELOG に書く事項」の小節に区分と行の文案を書く。

- 作業場所の specdojo は、npm の 0.19.0 ではなく手元の cli の develop を使う（`npm install /workspaces/specdojo-workspace/specdojo-cli` か `npm link specdojo`）。今日の型の直し（dmd・sac・mtp の recipe と template、ready にした型など）を含めて試すため（indie と決めた、2026-12-20）。使った specdojo の版と cli の develop の commit を対応結果に書く。

- 使う specdojo の版の変更（indie の判断、2026-12-20）: 0.19.1 を公開したため、作業場所の specdojo は手元の cli の develop ではなく npm の `specdojo@0.19.1` を使う（`npm install --save-dev specdojo@0.19.1`）。今日の型の直しは 0.19.1 に入っている。使った版を対応結果に書く。この行は、上の「手元の cli の develop を使う」の行より優先する。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
