---
specdojo:
  id: prj-0002:pjr-p0zf-adopt-common-main
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: open
  priority: high
  owner: PM
  registered_at: "2026-12-30T03:32:04Z"
  derived_from:
    - prj-0001:PJR-CT5Q
---

# PJR-P0ZF 共通の main を取り込んで specdojo を 0.23.0 に上げ、prj-0001 の文書を外す

## 1. 概要

共通の設定を main に分けた。prj-0002 も main を取り込み、0.20.0 から 0.23.0 へ上げ、自分の文書と登録簿だけを持つ形にする

## 2. 入力

- indie の依頼（2026-12-30）。「prj-0002側も再起動して、specdojoなどの最新化し、きれいな状態で進めたいと考えております。」
- prj-0001 と prj-0003 は 2026-12-30 に済んでいる。prj-0003 は 33,735 から 261 ファイルになり、文書は失われなかった
- prj-0002 の develop は、prj-0001 の文書を約 27,000 ファイル持っている
- 保護された設定の更新を含むため、オーケストレーターが行い、差分を indie に示して承認を得る。GitHub への送信も別に承認を得る

## 3. 完了条件

- prj-0002 の develop が `main` を取り込んでいて、`npx specdojo --version` が 0.23.0 である
- `docs/ja/projects/prj-0001` と、prj-0001 だけの設定（リリースの skill、文書のサイトの公開の workflow、`tools/projects-site.env`）が無い
- `docs/ja/projects/prj-0002` の文書が、取り込みの前と比べて変わっていない
- prj-0002 だけの設定で残すものが、理由と一緒に分かる。`.specdojo/specdojo.config.json` は prj-0002 の側を残し、prj-0001 を `external_projects` で参照できる
- 0.21.0 から 0.23.0 までの移行のお知らせを確かめ、要る対応が済んでいるか起票されている
- `doctor`・`register build`・`exec validate`・`orchestrator brief` が動き、`exec run --register` を小さな項目で 1 回流して通る
- `projects.specdojo.org` に prj-0002 の文書が今までどおり出る

## 4. 作業内容

| No  | 作業                                  | 担当 | 状態 | メモ                            |
| --- | ------------------------------------- | ---- | ---- | ------------------------------- |
| 1   | 写しの上で取り込みを試し、差分を示す  | PM   | open | -                               |
| 2   | 差分を承認する                        | PO   | open | 保護された設定を含む            |
| 3   | 取り込み、文書を外し、`npm ci` を流す | PM   | open | -                               |
| 4   | 移行のお知らせと動きを確かめる        | PM   | open | GitHub への送信は別に承認を得る |

手順は次のとおり。

1. `git merge --allow-unrelated-histories --no-ff --no-commit main` で取り込む。履歴が別に始まっているため、最初の 1 回だけこの指定が要る。
2. 衝突の印が残った設定は `specdojo` が読めず、`npx specdojo git` も止まる。先に `git show HEAD:.specdojo/specdojo.config.json > .specdojo/specdojo.config.json` で中身を戻す。
3. ほかの衝突は、`main` の側を取る。`.github/workflows/specdojo-checks.yml` など project ごとの段があるものは、中身を見て決める。
4. commit した後、prj-0001 の文書と、prj-0001 だけの設定を `git rm` で外して commit する。
5. 書き込みの git は `npx specdojo git --project prj-0002 -- <引数>` で流す。

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
