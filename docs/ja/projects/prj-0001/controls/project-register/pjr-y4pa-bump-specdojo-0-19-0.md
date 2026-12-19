---
specdojo:
  id: prj-0001:pjr-y4pa-bump-specdojo-0-19-0
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  owner: specdojo-orchestrator
  registered_at: "2026-12-19T14:11:31Z"
  derived_from:
    - PJR-556R
---

# PJR-Y4PA specdojo-specdojo の依存を 0.19.0 に上げ、prj-0000 の仮の .gitkeep を外す

## 1. 概要

0.19.0 の公開を受けて specdojo-specdojo の devDependencies の specdojo を 0.19.0 に上げ、移行（@specdojo/update）を流し、prj-0001 の develop に置いた prj-0000 の仮の登録簿フォルダ（.gitkeep）を外す。

## 2. 入力

- 0.19.0 は 2026-12-19 に公開した（PJR-556R）。0.18.x からは npx @specdojo/update で上げる。
- prj-0000 の仮の .gitkeep は、0.18.0 の build が登録簿の無い project で止まるのを避けるために置いた（PJR-21C5 の回避）。0.19.0 の build は飛ばす。

## 3. 完了条件

- `feature/prj-0001/bump-specdojo-0-19-0` で `npx @specdojo/update` を流し、`package.json` が `specdojo@^0.19.0`・`@specdojo/docs-site@^0.12.0` に、`package-lock.json` が更新され、入っている specdojo が 0.19.0 である。
- `npx specdojo update --files-only` の結果を個票に書いている。配ったまま手を加えていない写しは更新し、手を加えた写し（オーケストレーターの本文・skill など）は上書きせず差分の要点を書き、取り込むかを indie が決める。`.specdojo/distributed-files.json` を commit している。
- prj-0000 の仮の `docs/ja/projects/prj-0000/controls/project-register/.gitkeep` を外しても、引数なしの `npx specdojo build` が通り、prj-0000 は理由を示して飛ばされる。
- `npx specdojo doctor` に新しい `[!!]` が無く、pre-commit の検査と `npm run docs:build` が通る。
- indie の承認のあとで develop へ `--no-ff` で取り込んでいる。push は範囲を示して別に承認を得る。
- 担い手: `package.json`・lockfile・配った写しは保護された設定のため、executor の run に渡さず specdojo-orchestrator が feature ブランチで行う。

## 4. 作業内容

| No  | 作業                                           | 担当                  | 状態 | メモ                                                                                                                  |
| --- | ---------------------------------------------- | --------------------- | ---- | --------------------------------------------------------------------------------------------------------------------- |
| 1   | `@specdojo/update` で 0.19.0 に上げる          | specdojo-orchestrator | done | feature の 0e6073c4e。specdojo 0.19.0・docs-site 0.12.0                                                               |
| 2   | 配った写しを確かめる                           | specdojo-orchestrator | done | 768972a31 で古いだけの写し 16 件を 0.19.0 にそろえた。手を加えた settings・opencode・copilot の雛形など 10 件は残した |
| 3   | prj-0000 の仮の `.gitkeep` を外して build する | specdojo-orchestrator | done | 0e6073c4e で外し、引数なしの build が prj-0000 を飛ばして通った                                                       |
| 4   | doctor・pre-commit・docs:build を確かめる      | specdojo-orchestrator | open | -                                                                                                                     |
| 5   | develop へ取り込む                             | indie                 | open | -                                                                                                                     |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
