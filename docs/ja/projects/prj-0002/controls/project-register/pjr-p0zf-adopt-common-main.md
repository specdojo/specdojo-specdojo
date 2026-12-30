---
specdojo:
  id: prj-0002:pjr-p0zf-adopt-common-main
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: done
  priority: high
  owner: PM
  registered_at: "2026-12-30T03:32:04Z"
  completed_at: "2026-12-30T07:32:48Z"
  conclusion: 共通の main を取り込み、specdojo を 0.23.0 に上げ、prj-0001 の文書を外した。GitHub へ送り、公開の表示も確かめた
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

| No  | 作業                                  | 担当 | 状態 | メモ                                  |
| --- | ------------------------------------- | ---- | ---- | ------------------------------------- |
| 1   | 写しの上で取り込みを試し、差分を示す  | PM   | done | -                                     |
| 2   | 差分を承認する                        | PO   | done | 保護された設定を含む                  |
| 3   | 取り込み、文書を外し、`npm ci` を流す | PM   | done | -                                     |
| 4   | 移行のお知らせと動きを確かめる        | PM   | done | GitHub への送信と公開の表示も確かめた |

手順は次のとおり。

1. `git merge --allow-unrelated-histories --no-ff --no-commit main` で取り込む。履歴が別に始まっているため、最初の 1 回だけこの指定が要る。
2. 衝突の印が残った設定は `specdojo` が読めず、`npx specdojo git` も止まる。先に `git show HEAD:.specdojo/specdojo.config.json > .specdojo/specdojo.config.json` で中身を戻す。
3. ほかの衝突は、`main` の側を取る。`.github/workflows/specdojo-checks.yml` など project ごとの段があるものは、中身を見て決める。
4. commit した後、prj-0001 の文書と、prj-0001 だけの設定を `git rm` で外して commit する。
5. 書き込みの git は `npx specdojo git --project prj-0002 -- <引数>` で流す。

## 5. 対応結果

2026-12-30、`feature/prj-0002/adopt-common-main` で取り込みを試し、差分を利用者に示して承認を得てから、`project/prj-0002/develop` へ取り込んだ（e04e46b91）。利用者の承認を得て GitHub へ送り、projects.specdojo.org の表示を確かめた。

- 版: `specdojo` は 0.23.0、`@specdojo/docs-lint` は `^0.10.1`。
- ファイル数: 28,003 から 654。`docs/ja/projects/prj-0002` は、取り込みの前との差が 0 件だった。
- 外したもの: `docs/ja/projects/prj-0001`、リリースの skill（`prj-0001-release`）、`main` で使わなくなった `.agents/specdojo-orchestrator.agent.md`。公開の workflow と `tools/projects-site.env` は、prj-0002 の develop にはもとから無かった。手元に残った prj-0001 の生成物 248 件も消した。
- 検査: `doctor`・`register build`・`exec validate`・`orchestrator brief`・`lint:md`・`lint:fm`・`format:check` が成功した。
- 実行の試し: PJR-HBBV を `exec run --register --worktree` で流し、1 回で統合まで通った。

衝突した 34 件のうち 32 件は `main` の側を取った。prj-0002 の側を残したもの:

| ファイル                                | 理由                                                     |
| --------------------------------------- | -------------------------------------------------------- |
| `.specdojo/specdojo.config.json`        | prj-0002 の project の設定を持つ。`main` は project が空 |
| `.github/workflows/specdojo-checks.yml` | prj-0002 の実行記録の検査が `main` に無い                |

このほか `.specdojo/distributed-files.json` は、上の workflow の記録だけを 0.23.0 に合わせた。

GitHub への送信: develop を b03c6c394 まで送り、検査 3 件が成功した。登録簿・実行イベント・routine の同期ブランチにも develop を取り込んで送り、どれも prj-0001 の文書は 0 件になった。

公開の表示: サイトを組み立て直し（GitHub Actions の実行 52702958296）、prj-0002 のトップ・運用メモ・この個票・PJR-HBBV の個票が開けることを確かめた。

移行のお知らせ: `notice apply --dry-run` は、起票するものが無いことを示した。0.21.0 から 0.23.0 までの変更履歴の「移行の注意」も読み、追加の作業は見つからなかった。

残課題:

- `lefthook.yml` の配布の注意が 1 件出続ける。prj-0002 にカタログが無く、配布版ではカタログの検査が省かれるため。害はないので `main` と同じ形のままにする。
- prj-0001 への参照は、`external_projects` の宣言と参照先があることまで確かめた。取り込みの後に prj-0001 への起票は試していない。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
