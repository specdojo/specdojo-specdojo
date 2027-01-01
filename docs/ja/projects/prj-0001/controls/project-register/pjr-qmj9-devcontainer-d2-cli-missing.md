---
specdojo:
  id: prj-0001:pjr-qmj9-devcontainer-d2-cli-missing
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: high
  owner: DEV
  registered_at: "2027-01-01T01:57:46Z"
  completed_at: "2027-01-01T04:56:28Z"
  conclusion: Dev Container の雛形で D2 CLI を入れ、無い環境でも文書サイトの dev が起動するようにした（0.23.5 に入る）
---

# PJR-QMJ9 Dev Container の雛形に D2 CLI が入らず、作ったままの環境で文書サイトが起動しない

## 1. 課題内容

`init --devcontainer` と `devcontainer scaffold` の雛形は文書サイトのポートを公開するが、D2 CLI を入れない。同梱の型に D2 の図があるため、利用リポジトリに D2 の図が無くても、`specdojo-docs-site` の `dev` と `build` が `D2 CLI not found` で止まる。

## 2. 入力

- 利用側（coderdojo-lessons-specdojo、specdojo 0.23.4・docs-site 0.13.3、Linux arm64 の Dev Container）で、D2 CLI が無い状態で `docs-site` の `build` と `dev` を流すと、どちらも `D2 CLI not found: install d2 v0.9.0 and add it to PATH.` で止まった（2027-01-01）。利用リポジトリの文書に `d2` のコードブロックは無い。D2 CLI 0.9.0 を PATH に置くと、どちらも通った。
- 0.23.4 の `devcontainer scaffold --provider claude` を `minimal`・`recommended`・`full` で生成し、どの `.devcontainer/` にも D2 の導入が無いことを確かめた。
- D2 CLI が要ることは、文書編集ガイドと docs-site の README には書いてある。一方、リモート開発ガイドの文書サイトの説明は、Vite を差し替えた後に `specdojo-docs-site dev` を起動すれば閲覧できるとし、D2 CLI に触れていない。`doctor` も、D2 CLI が無いことを示さなかった。
- 本家のリポジトリの `.devcontainer/install-d2.sh` は、版と SHA-256 を固定して D2 CLI を入れている。利用側も、同じ形の処理を `post-create.sh` に足して対応した。
- 直し方の候補は、雛形の `post-create.sh` で D2 CLI を入れる、`doctor` で不足を示す、リモート開発ガイドに書く、D2 CLI が無いときは図だけを省いて警告にする、の 4 つ。どれを採るかは本家で決める。
- 仕分け（2027-01-01、specdojo-orchestrator）: 優先度の案は high（今は medium）。理由: 作ったままの環境で文書サイトが起動せず、新しい利用者が最初につまずくため、次のパッチ 0.23.5 で直す

## 3. 影響範囲

| 観点         | 影響                                                                                    |
| ------------ | --------------------------------------------------------------------------------------- |
| スコープ     | Dev Container の雛形、`specdojo-docs-site` の `dev`、`doctor`、案内の文書               |
| スケジュール | 次のパッチ 0.23.5 に入れる                                                              |
| コスト       | 雛形から作るコンテナの最初の作成で、D2 CLI を取得する時間が増える                       |
| 品質         | 新しく使い始めた利用者の最初の起動が止まらなくなる。公開用の `build` は今の厳しさを保つ |
| 関係者       | 文書サイトを使う利用者                                                                  |

## 4. 対応方針

| 項目     | 内容                                                                                                          |
| -------- | ------------------------------------------------------------------------------------------------------------- |
| 原因     | 同梱の型に D2 の図があるため変換に D2 CLI が要るが、配布する雛形は D2 CLI を入れず、`doctor` も不足を示さない |
| 対応策   | 雛形で D2 CLI を入れる。`dev` だけは D2 CLI が無くても図を省いて警告する。`doctor` と案内の文書で知らせる     |
| 依存事項 | なし                                                                                                          |
| 完了条件 | 次の一覧のすべてを満たす                                                                                      |

完了条件:

- `init --devcontainer` と `devcontainer scaffold` が作る `.devcontainer/` に、D2 CLI を入れる処理がある。版（docs-site の `D2_VERSION` と同じ）と SHA-256 を固定し、Linux の amd64 と arm64 に対応する。取得や導入に失敗しても、警告と手で入れる方法を示し、コンテナの作成は続ける。既に正しい版があれば入れ直さない。
- 雛形の D2 の版が docs-site の `D2_VERSION` とずれると、テストが落ちる。
- D2 CLI が無い環境でも、`specdojo-docs-site dev` は起動する。図の場所に「D2 CLI が無いため表示できない」ことが分かる代わりの表示を出し、端末に入れ方を含む警告を 1 回出す。代わりの表示はキャッシュに残さず、D2 CLI を入れて起動し直すと図が出る。
- `specdojo-docs-site build` は、D2 の図があるのに D2 CLI が無いと、今と同じく終了コード 0 以外で止まる。版の不一致と、図の構文の誤りの扱いは、`dev` でも `build` でも変えない。
- `doctor` が、docs-site を入れているリポジトリで D2 CLI が無い、または版が違うときに、注意と入れ方を示す。docs-site を入れていないリポジトリでは何も言わない。`doctor` の終了コードは変えない。
- リモート開発ガイドの文書サイトの説明と docs-site の README に、D2 CLI が要ること、無いときの `dev` と `build` の違い、既にある `.devcontainer/` への足し方が書いてある。英語版のある文書は英語版もそろっている。
- 変えた動きのテストがあり、関係するテストが通る。全件のテストは親の検証で確かめる。
- `CHANGELOG.md` は変えず、利用者への影響を「CHANGELOG に書く事項」として対応結果に書く。

## 5. 対応結果

解決内容（specdojo-cli）:

- 雛形: `templates/devcontainer/install-d2.sh` を足し、`post-create.sh` から呼ぶ。版（0.9.0）と SHA-256 を固定し、Linux の amd64 と arm64 に対応する。`~/.local/bin` に入れ、正しい版があれば入れ直さない。失敗すると警告と手で入れる方法を示し、コンテナの作成は続く。`update --files-only` の比較対象にも入る。
- `specdojo-docs-site dev`: D2 CLI が無いときだけ、図の場所に代わりの表示を出し、端末に入れ方を 1 回警告する。代わりの表示はファイルに書かず、ブラウザにも残させない。正しい版で生成済みの図があれば、それを表示する。
- `specdojo-docs-site build` と `d2`、版の不一致、図の構文の誤りは、今までどおり止まる。
- `doctor`: リポジトリの `node_modules` に docs-site があり、その docs-site が求める版の D2 CLI が無いときに、`D2 CLI` の警告と入れ方を示す。終了コードは変えない。
- 文書: リモート開発ガイド・文書編集ガイド・コマンドリファレンス（導入と設定）の日本語版と英語版、docs-site の README（英語版は無い）を直した。

確認結果:

- docs-site の型検査、`check:src-imports`、整形は通った。
- 足したテスト: 雛形の版・SHA-256 と docs-site の `D2_VERSION` の一致、導入の成功・入れ直しなし・失敗 3 種、`dev` と `build` の違い、`doctor` の警告。executor は流しておらず、関係するテストも全件も親の検証で確かめる。
- 実物の取得と導入、D2 CLI の無い環境での `dev` の画面は、executor の権限では動かせず、確かめていない。

再発防止: docs-site の `D2_VERSION` だけを上げて雛形を直し忘れると、`docs-lint-subcommands.test.ts` のテストが落ちる。

CHANGELOG に書く事項:

- specdojo: `init --devcontainer` と `devcontainer scaffold` が作る Dev Container に、文書サイトが使う D2 CLI（v0.9.0）が入るようになった。既にある `.devcontainer/` には、`npx specdojo update --files-only` で `install-d2.sh` と `post-create.sh` の差分を取り込み、コンテナの中で `bash .devcontainer/install-d2.sh` を流す。
- specdojo: `doctor` が、docs-site を入れたリポジトリで D2 CLI が無いか版が違うときに、警告と入れ方を示す。
- docs-site: D2 CLI が無くても `dev` が起動し、図の場所に案内を表示する。`build` は今までどおり失敗する。

申し送り:

- 実機の確かめ（人が行う）: 雛形から作った Dev Container で D2 CLI が入ること、D2 CLI を外して `dev` が起動し、入れて起動し直すと図が出ること。
- docs-site も変わるため、0.23.5 と一緒に docs-site の版も上げて公開する。
- 本家の specdojo-specdojo には、中身の違う同じ名前の `.devcontainer/install-d2.sh`（`Dockerfile` が使う）がある。次の版を入れると、`doctor` と `update --files-only` がこのファイルの違いを示す見込み。上書きせず、残す判断を記録する。

オーケストレーターの確かめ（2027-01-01、`hotfix/0.23.5` の `b45d7510`、Linux arm64）:

- `install-d2.sh` を空のホームで流すと、D2 CLI v0.9.0 の実物が入った。もう一度流すと入れ直さなかった。取得を失敗させると、手で入れる方法を示した（`post-create.sh` は失敗しても続ける）。
- D2 CLI が無い状態で `specdojo-docs-site dev` が起動し、警告が 1 回出て、図の場所に代わりの表示を返した。代わりの表示はキャッシュに残らず、D2 CLI を入れて起動し直すと同じ場所に図が出た。
- D2 CLI が無い状態の `build` は、終了コード 1 で止まった。
- 雛形からコンテナを実際に作る確かめと、amd64 での導入は行っていない。

CHANGELOG に書く事項: `init --devcontainer` と `devcontainer scaffold` が D2 CLI を入れる。D2 CLI が無くても `dev` は代わりの表示で起動する。`doctor` が D2 CLI の不足と版の違いを示す。既にある `.devcontainer/` へは `npx specdojo update --files-only` で差分を取り込む。docs-site の版も上げる。

## 6. 関連ドキュメント

- [[specdojo:remote-host-development-guide]]: 文書サイトの説明
