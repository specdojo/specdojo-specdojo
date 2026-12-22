---
specdojo:
  id: prj-0001:pjr-y4pa-bump-specdojo-0-19-0
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  owner: specdojo-orchestrator
  registered_at: "2026-12-19T14:11:31Z"
  completed_at: "2026-12-22T14:06:14Z"
  conclusion: specdojo の依存を 0.19.0（その後 0.19.1）に上げ、prj-0000 の仮の .gitkeep を外した。文書サイトのビルドも通っている
  derived_from:
    - PJR-556R
  depends_on:
    - PJR-6CEY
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
| 4   | doctor・pre-commit・docs:build を確かめる      | specdojo-orchestrator | done | 文書サイトのビルドは publish-project-docs の Actions（0.19.1、2 回成功）で確かめた                                    |
| 5   | develop へ取り込む                             | indie                 | done | indie の承認で 105603698 に取り込んだ                                                                                 |

## 5. 対応結果

- 実施内容: `@specdojo/update` で specdojo を 0.19.0 に上げ、配った写しを確かめ、prj-0000 の仮の `.gitkeep` を外して develop に取り込んだ（105603698）。その後、51cfccd29 で 0.19.1 に上げている。
- 確認結果（2026-12-22）: 文書サイトのビルドは、GitHub Actions の `publish-project-docs.yml` で確かめた。0.19.1 に上げた後の develop（3f4434403）で、2026-12-21 と 2026-12-22 の 2 回とも成功した（<https://github.com/specdojo/specdojo-specdojo/actions/runs/50813215128>、<https://github.com/specdojo/specdojo-specdojo/actions/runs/50939935886>）。`docs/ja/projects/prj-0000` に git で管理しているファイルは無く、`npx specdojo doctor` に `[!!]` は出ない。
- 完了条件との違い: 完了条件の `npm run docs:build` は、このリポジトリに無い script である。同じ組み立てを行う上の workflow のビルドで代えた。
- 残課題: なし。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
