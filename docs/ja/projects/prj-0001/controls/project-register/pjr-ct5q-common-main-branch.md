---
specdojo:
  id: prj-0001:pjr-ct5q-common-main-branch
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  owner: PM
  registered_at: "2026-12-30T02:15:41Z"
  derived_from:
    - PJR-KD66
---

# PJR-CT5Q 共通の土台を置く main を作り、project のブランチを main から分ける形にする

## 1. 概要

specdojo-specdojo に main が無く、prj-0003 などが prj-0001 の文書と登録簿を抱えている。共通の設定だけの main を作り、各 project は自分の文書だけを持つようにする

## 2. 入力

- indie の指摘（2026-12-30）。「mainに共通環境を設定しておいて、mainからブランチを切るほうがいいのでは？prj-0003はprj-0003のregisterだけ管理すればいいのでは？」
- git-branching-standard は、main に共通の土台を置き、2 つ目以降の project も main から分けると定めている
- 2026-12-30 の時点で、prj-0003 の develop は 33,735 ファイルのうち 33,470 が prj-0001 の文書である。prj-0003 自身は 146、共通の設定などは約 110
- main は prj-0001 の履歴とは別に始める。prj-0001 から枝分かれさせて文書を消すと、main を取り込んだときに prj-0001 の文書まで消えるためである
- 保護された設定を含むため、オーケストレーターが行い、main の作成・取り込み・送信は indie の承認を得る

## 3. 完了条件

- 共通・prj-0001 固有・prj-0003 固有に分けたファイルの一覧と、分け方の理由があり、indie が確かめている
- 写しの上で、main の作成、prj-0001 と prj-0003 の develop への取り込み、prj-0003 からの prj-0001 の文書の削除、main からの新しい project の作成を通しで試し、どの project の文書も失われないことを確かめてある
- `main` があり、共通の設定だけが入っている。project の文書と登録簿は入っていない
- prj-0001 と prj-0003 の develop が main を取り込んでいて、共通の設定を main で 1 回直せば、どちらにも merge で入る
- prj-0003 の develop に prj-0001 の文書が無く、`config show`・`doctor`・`register build`・`catalog validate`・`exec run --register` が動く。prj-0001 への参照は `external_projects` で解決できる
- prj-0001 の登録簿の同期・`exec run`・定期実行・文書のサイトの公開と、別の workspace からの起票が、今までどおり動く
- 共通の設定を直す場所と、各 project への取り込み方が、運用メモにある
- prj-0000 と prj-0002 を同じ形にする手順が書いてある。prj-0002 への適用は、時期を indie が決める

## 4. 作業内容

| No  | 作業                                           | 担当 | 状態 | メモ                                                                                 |
| --- | ---------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------ |
| 1   | 共通と固有を分け、写しの上で通しで試す         | PM   | done | 写しの上で全部の段が通った                                                           |
| 2   | 一覧と差分を確かめて承認する                   | PO   | done | 2026-12-30 に indie が承認                                                           |
| 3   | main を作り、prj-0001 と prj-0003 に取り込む   | PM   | done | 手元で済み。GitHub への送信は承認待ち                                                |
| 4   | 動きを確かめ、運用メモと PJR-5Z9C の手順を直す | PM   | done | 送信の後、GitHub の検査・文書のサイトの公開・新しい clone からの起票の検査まで通った |
| 5   | prj-0000 と prj-0002 を同じ形にする            | PM   | open | prj-0002 は時期を見る                                                                |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

### 写しの上での試し（2026-12-30）

`main` は 107 ファイルで、project の文書を含まない。通しで試し、次を確かめた。

| 段                                 | 結果                                                                                                                                                                                            |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| prj-0001 への取り込み              | 衝突は 7 ファイル。消えた文書は 0。変わるのは `README.md`・`CLAUDE.md`・`AGENTS.md`・`.github/copilot-instructions.md` だけ                                                                     |
| prj-0003 への取り込みと文書の削除  | 33,735 → 261 ファイル、3.4 MB。prj-0003 の文書と 2 種の型は変わらない。設定以外は `main` と同じになり、0.23.0 への更新も済む                                                                    |
| `main` を 1 回直して両方へ取り込む | どちらも衝突なし。文書の数も変わらない                                                                                                                                                          |
| `main` から prj-0004 を作る        | `config init` と `doctor` が通る                                                                                                                                                                |
| prj-0003 の動き                    | `register build`・`doctor`・`index build`・Markdown の検査と、prj-0001 の項目を `--from` で指す検査が通る。`catalog validate` は、prj-0003 が今も `catalog_path` を設定していないため対象が無い |
| prj-0001 の動き                    | `register build`・`exec validate --records-only`・`routine list`・`where playbook` が通る                                                                                                       |

写しでは `exec run` を試していない。適用の後に、本物の項目で確かめる。

### 分け方

- 共通（`main`）: agent の定義、`.specdojo/`、開発環境、検査の設定、共通の skill。`CLAUDE.md`・`README.md` などは project の名前を外した形に直した。
- prj-0001 だけ: リリースの skill、文書のサイトの公開の workflow と設定、`docs:dev`。
- project ごとに違うまま残る: `.specdojo/specdojo.config.json`。prj-0001 は `package.json` の `docs:dev` と、`.github/workflows/specdojo-checks.yml` の project ごとの段も持つ。

### 決まり

- project の `develop` を `main` へ取り込まない。文書がほかの project へ広がるためである。
- `main` への最初の commit は利用者が行う（git-branching-standard）。後の直しは `main` から切ったブランチで行う。
- prj-0000 と prj-0002 も、prj-0003 と同じ手順（取り込みと、prj-0001 の文書の削除）で直せる。どちらも約 27,000〜28,600 ファイルの prj-0001 の文書を持つ。

### 適用の結果（2026-12-30、手元だけ）

- `main` は indie が作った（`828818eb8`）。見張りの診断を止める変更を足し、`0fd59e554` になった。
- prj-0001 の `develop` に取り込んだ（`b3a4ce240`）。消えた文書は 0。`register build`・`doctor`・`routine validate` が通る。`exec validate` の指摘は、前からある未追跡のファイル 1 つ（PJR-33R7 の run）によるもので、この変更とは関係がない。
- prj-0003 の `develop` に取り込み（`0227c9174`）、prj-0001 の文書を外した（`873040ea7`）。33,735 → 261 ファイル。prj-0003 の文書は変わらない。
- prj-0003 で `exec run --register --worktree` を実際の作業（prj-0003:PJR-BMF1）で流し、統合と確認まで通った。
- 使い方を運用メモの「共通の設定を置く main」に書いた。
- 残り: GitHub への送信、送信の後の文書のサイトと別の workspace からの起票の確かめ、prj-0000 と prj-0002 への適用。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
