---
specdojo:
  id: prj-0002:pjr-8jet-lp-git-init-main
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: DEV
  registered_at: "2026-12-26T08:28:49Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-27T14:06:34Z"
  conclusion: LP の始め方を、main で始めて統合ブランチを後から作る 0.22.0 の手順に直した
---

# PJR-8JET LP の始め方を git init -b main と最初の commit に直す

## 1. 概要

LP の始め方は git init -b develop で始めている。main に最初の commit を置き、統合ブランチ project/prj-0001/develop をオーケストレーターとの対話で作る流れに、日英の手順と説明をそろえる。prj-0001 の PJR-F7A7 の決定を待つ

## 2. 入力

- 利用者の承認（2026-12-26）: git init -b main で始め、最初の commit は利用者が行い、統合ブランチはオーケストレーターとの対話で作る
- prj-0001 の PJR-F7A7 は 2026-12-26 に案 B（main で始め、統合ブランチを対話で作る）で決まり、本体の案内は PJR-CCCY で直された（0.22.0 で公開する予定）
- 利用者の承認（2026-12-27）: LP の手順を 0.22.0 に合わせて直し、feature/split-pages に commit する。0.22.0 の公開後に公開版で手順を通し、利用者が WSL で確かめてから、PJR-TNN6 と一緒に公開する
- 確認（2026-12-26、specdojo 0.21.0）: main で init・commit した後、brief が案内する git branch project/prj-0001/develop で作れ、起票まで通った
- LP の今の手順は init の後に commit が無く、commit は後の「repos をつなぐ」手順にある。最初の commit をオーケストレーターの起動の前へ移す必要がある
- Dev Container のタブの full の説明（スライド作成、コンテナを作る前の npm install）は、0.22.0 で full から Slidev が外れ（PJR-DRY5）、lock も直る（PJR-KYX0）ため合わなくなる。一緒に直す

## 3. 完了条件

- prj-0001 の PJR-F7A7 が決まり、手順がその決定に合っている。違う決定になったときは、この項目を直してから始める。
- 日英の LP の導入の手順が `git init -b main` になり、オーケストレーターの起動の前に最初の commit がある。
- 統合ブランチ `project/prj-0001/develop` をオーケストレーターとの対話で作ることが、「会話で始める」と「コマンドで始める」の両方の手順から分かる。
- LP に `git init -b develop` と、記帳が `develop` に入るという説明が残っていない。`landing-page` 側の統合先の説明は変えない。
- 公開中の specdojo で、LP の手順を上から順に使い捨てのリポジトリで試し、起票まで進める。
- specdojo-lp の検査とビルドが通り、日英の画面で表示を確かめる。`CHANGELOG.md` に書く。

## 4. 作業内容

| No  | 作業                                        | 担当 | 状態 | メモ                                                                    |
| --- | ------------------------------------------- | ---- | ---- | ----------------------------------------------------------------------- |
| 1   | PJR-F7A7 の決定と公開中の版の動きを確かめる | DEV  | done | 決定は案 B。0.21.0 と 0.22.0 の準備中のビルドで動きを確かめた           |
| 2   | 日英の手順と説明を直す                      | DEV  | done | b1904d5。公開はまだ                                                     |
| 3   | 手順を通しで試し、検査と表示を確かめる      | DEV  | done | 公開版 0.22.0 で日英とも起票まで通った。検査と画面は 79b767e で確かめた |

## 5. 対応結果

- 実施内容（2026-12-27）: specdojo-lp の `feature/split-pages` で、日英の始め方を `git init -b main`、`init` の後の `main` への commit、統合ブランチ `project/prj-0001/develop` の作成の順に直した（b1904d5）。会話の手順には統合ブランチを作る対話を足し、コマンドの手順は手順 3 を「プロジェクトと統合ブランチを作る」に替えた。`full` の注記から Slidev を外した。`develop` を合わせ、CHANGELOG の未公開の 2 行を `Unreleased` に置いた（79b767e）。
- 検証結果: 使い捨てのリポジトリで、手順 1〜5 のコマンドを、公開中の 0.21.0（英語）と 0.22.0 の準備中のビルド（日本語）で順に流し、起票と一覧の作成まで通った。`main` には土台の commit だけが残った。specdojo-lp の format:check・lint:md・lint:ts・typecheck・build は成功し、日英の画面を幅 1280 と 375 で確かめた。
- 残り: 0.22.0 の公開後に公開版で同じ手順を流す。`exec run` と、コンテナの作成・起動は試していない（PJR-TNN6 の WSL での確かめで行う）。

- 公開版での確かめ（2026-12-27、specdojo 0.22.0）: npm の 0.22.0 を使い捨てのリポジトリに入れ、手順 1〜5 のコマンドを日本語と英語で順に流した。どちらも起票と一覧の作成まで通り、`main` には土台の commit だけが残った。
- 作業ツリーの置き場: Dev Container の volume、`post-create.sh` の `WORKTREE_DIR`、project の `worktree_base` が一致した。`orchestrator brief` の注意と `update --files-only` の差分は出ない（prj-0001 の PJR-8WGR の直しが入っている）。
- 残り: specdojo-lp の `feature/split-pages` の取り込みと公開。コンテナの作成・起動と `exec run` は PJR-TNN6 の WSL での確かめで行う。
- 完了の確認（2026-12-27、specdojo-orchestrator）: specdojo-lp の `develop` に取り込んだ（c061ab6）後、format:check・lint:md・lint:ts・typecheck・build の成功と、日英の幅 1280・375 での表示を確かめた。`git init -b develop` と、記帳が `develop` に入るという説明は残っていない。手順は、公開中の 0.22.0 で利用者が Windows でも通した。公開は、この項目を閉じた後に承認を得て行う。

## 6. 関連ドキュメント

- [[prj-0002:pjr-tnn6-lp-devcontainer-tab]]
