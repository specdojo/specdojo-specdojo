---
specdojo:
  id: prj-0001:pjr-sqc0-coordinator-docs-dev
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2027-01-02T08:55:17Z"
  completed_at: "2027-01-02T10:50:23Z"
  conclusion: 統括の文書サイトの dev で、管理する全 project とプロダクトの文書をまとめて表示し、編集をその場で反映するようにした。公開用の build には載せない
  depends_on:
    - PJR-YJH8
---

# PJR-SQC0 統括の文書サイトの dev で、管理する全 project とプロダクトの文書を表示する

## 1. 概要

統括の project で docs:dev を流すと、coordinator.manages の project の文書と、それぞれの repos のプロダクト文書をまとめて表示し、編集をその場で反映する

## 2. 入力

- indie の依頼（2027-01-02）: 統括で `npm run docs:dev` を流すと、管理するすべての個別の project とプロダクトの文書を表示でき、編集がその場で反映されるようにする。0.24.0 に入れる
- specdojo-orchestrator が決めた前提: 表示するのは `dev` だけで、公開用の `build` には含めない（公開しないリポジトリの文書が公開物に混ざるのを防ぐため）
- `docs:dev` の script は、今は配る雛形に無い。統括の導入（`config scaffold --coordinator`）は、利用者のリポジトリの npm の設定に起動用の script を足す。この項目はこのリポジトリ（specdojo-specdojo）の npm の設定を変えない
- 個別の project は、別のリポジトリにある場合と、同じリポジトリの別の作業ツリー（統合ブランチ）にある場合がある。後者の文書は、統括の作業ツリーからは見えない
- PJR-YJH8 が足した `packages/docs-site/.vitepress/staging-sources.ts` の `sources` に、元と写し先の組を足すと、監視・写し・図の作り直しを使える。左のメニューと `[[id]]` の索引を起動中に最新にする件は、後続の PJR-3124 で行う

## 3. 完了条件

- `coordinator.manages` のある project のリポジトリで `dev` を流すと、統括の文書に加えて、管理するすべての project の文書と、各 project の `repos` のプロダクト文書が表示される。サイドバーかメニューで、どの project・どのプロダクトの文書かが分かり、行き来できる。
- 別のリポジトリの project と、同じリポジトリの別の作業ツリーにある project の両方を読める。同じリポジトリの project は、その統合ブランチの作業ツリーから読む。見つからないときは、その project だけを除いて理由を示し、ほかは表示する。
- 別々のリポジトリに同じ ID の project や同じ名前のプロダクトがあっても、混ざらず両方を表示する。同じプロダクトを複数の project が使うときは 1 つだけ表示する。
- どの文書の編集・追加・削除も、起動し直さずに表示へ反映される（前の項目の仕組みを使う）。
- 文書どうしの wikilink は、書いた文書の project から見て正しい文書へつながる。手元に表示している文書は、外の URL でなく画面の中のページへつながる。
- 公開用の `build` の結果に、管理する project の文書も、その名前・パスも入らない。テストで確かめている。
- 管理する側のリポジトリに何も書き込まない。実行の記録・`trash/`・ロック・認証情報のファイルを写さない。リポジトリの外を指す symlink をたどって写さない。
- 統括の宣言が無い project では、`dev` と `build` の今の動きが変わらない。統括でも、管理する project を表示しない指定ができる。
- 統括の導入で `npm run docs:dev` を用意できる。文書サイトの package が入っていないときと、すでに `docs:dev` があるときの扱いを決め、既存の script を上書きしない。
- 文書の多い構成（数千件）での起動の時間とメモリの目安を測り、対応結果に書いてある。
- 統括のガイド・設定リファレンスなどの説明（日本語・英語）と `CHANGELOG.md` に書いてある。Dev Container では管理するリポジトリが見えている必要があることも書いてある。公開しないリポジトリの名前や内容を書かない。全テストは親の検証で確かめる。

## 4. 作業内容

| No  | 作業                                          | 担当 | 状態 | メモ                                                                          |
| --- | --------------------------------------------- | ---- | ---- | ----------------------------------------------------------------------------- |
| 1   | 管理する project とプロダクトの文書を取り込む | DEV  | done | `coordinator-docs.ts`・`docs-mount.ts`・`git-worktrees.ts` を追加             |
| 2   | メニュー・リンク・公開の除外を作る            | DEV  | done | `coordinator-links.ts` を追加し、`config.mts` へつないだ                      |
| 3   | 導入・テスト・説明を直す                      | DEV  | done | `docs:dev` の追加、単体・結合テスト、日英の説明。全テストは親の検証で確かめる |

## 5. 対応結果

### 5.1. 実施内容

specdojo-cli の文書サイト（`packages/docs-site`）の `dev` が、統括の管理するすべての project の文書と、それぞれの `repos` のプロダクト文書を表示するようにした。

- 表示する条件: 今の作業ツリーの project が `coordinator.manages` を持つときの `dev` だけ。`--without-managed-projects` で外せる。環境変数 `SPECDOJO_DOCS_SCOPE` が `projects` のときも表示せず、理由を端末に 1 行示す。
- 置き場所: project は `/ja/projects/<manages の値>/`、プロダクトは `/ja/product/<name>/`。同じ名前が別のリポジトリにあるときは置き場所と見出しを分け、同じリポジトリは 1 つにまとめる。上のメニューの「プロジェクト」「プロダクト」から行き来する。
- 読む場所: 同じリポジトリの project は統合ブランチの作業ツリー。`integration_branch` の宣言も作業ツリーも無いときだけ、今の作業ツリーを使う。別のリポジトリは統合ブランチの作業ツリー、無ければ宣言した場所。見つからない project は理由を示して除く。
- リンク: wikilink は、書いた文書の project、その `repos`、同じリポジトリの project、宣言した `external_projects` の順に引く。1 つに決まらないときは決め打ちせず警告する。表示している project に文書が無いときは未解決とし、外の URL は、表示していない project を指す ID だけに使う。
- 写すもの: Markdown・YAML・画像だけ。実行の記録・`trash/`・`.` で始まるファイル・認証情報のファイル・シンボリックリンクは写さない。
- 公開用の `build`: 管理する project の文書・名前・パスを載せない。統括と同じリポジトリにある管理する project の文書も載らなくなる。
- 導入: `config scaffold --coordinator` が npm script `docs:dev` を足す。文書サイトの package が無いときは足さずに入れ方を案内し、すでにある `docs:dev` は `--force` でも変えない。
- 説明: 統括のガイド、設定リファレンス、コマンドリファレンス（日本語・英語）、README、`CHANGELOG.md` に書いた。

### 5.2. 確かめたこと

試験用の複数のリポジトリで実際に `dev` と `build` を流し、次を確かめた。

- 別のリポジトリの同じ ID の project と、同じ名前のプロダクトが分かれて表示され、wikilink がそれぞれの側のページへつながる。
- 文書の編集・追加・削除が、起動し直さずに反映される。
- `dev` の後に流した `build` の結果に、管理する project の名前・内容・パスが 1 件も無い。

### 5.3. 起動の時間とメモリの目安

開発用コンテナ（Linux、arm64）で、管理する 2 つの project に文書を半分ずつ置いて測った。文書 1 件は 60 節・wikilink 60 個で、ほかに実行の記録のフォルダを 5000 件置いた。時間は最初のページを取れるまで、メモリは起動から約 20 秒後の常駐メモリ（全プロセスの合計）で、2 回の値を示す。SpecDojo の同梱の文書と図は含まない。

| 文書の件数            | 起動の時間    | メモリ        | 編集が反映されるまで |
| --------------------- | ------------- | ------------- | -------------------- |
| 管理する project なし | 0.4 秒        | 244〜277 MB   | -                    |
| 1000                  | 3.9〜4.0 秒   | 555〜661 MB   | 0.4 秒               |
| 3000                  | 10.6〜10.9 秒 | 811〜824 MB   | 1.1 秒               |
| 6000                  | 21.4〜21.9 秒 | 1194〜1353 MB | 2.2〜2.3 秒          |

### 5.4. 制限と残課題

- サイドバーと `[[id]]` の索引は起動時に作る。ページの追加・削除などをここへ反映するには起動し直しが要る。起動中に最新にする件は PJR-3124 で行う。
- YAML の成果物は、管理する側に `generated/` の表示用のページがあるときだけ表示される。
- 「プロジェクト」「プロダクト」のメニューは日本語の画面だけにある。

### 確かめ（specdojo-orchestrator、2027-01-02）

差分を読み、使い捨ての統括で実物の `dev` と `build` を動かした。管理する project は、実際の大きな project 2 つ、ID が重なる小さな別リポジトリの project、同じリポジトリの別の作業ツリーの project、作業ツリーの無い project の 5 つとした。

- 見つかる 4 つと、それぞれのプロダクト文書が表示された。無い 1 つは、理由が端末に出て除かれた。上のメニューと左のメニューに、別名・ID・リポジトリの名前が出た。
- 同じ ID の project は別々に表示され、リンクはそれぞれ正しい文書へつながった。相手に無い文書を、同じ ID の別の project の文書へ向けなかった。
- 別のリポジトリの project、隣の作業ツリーの project、プロダクトの文書の編集は、開いたままの画面に約 1.2 秒で出た。
- 文書 3,420 件（5,200 を超えるファイルを持つ project を含む）で、初めての起動は 72 秒（図の生成を含む）、2 回目は 9 秒、メモリは約 840 MB だった。
- `build` の結果に、管理する project の文書・本文・パスは無かった。
- 実際のリポジトリには何も書き込まれなかった。

確かめていないこと: `config scaffold --coordinator` が起動の script を足す実物の操作（テストだけ）、Dev Container の中での表示、D2 の図。

残ること: 画面に出ている SpecDojo のガイドやリファレンスへの `[[specdojo:<id>]]` が、つながらない場合がある。この項目の前からの動きで、PJR-3124 で直す。

## 6. 関連ドキュメント

- 説明: [[specdojo:coordinator-orchestrator-guide]]、[[specdojo:specdojo-config-reference]]、[[specdojo:command-reference-setup]]
- 前提の項目: [[prj-0001:pjr-yjh8-docs-dev-reload-product-repos|PJR-YJH8]]、[[prj-0001:pjr-7jpw-coordinator-scaffold|PJR-7JPW]]
- 後続の項目: [[prj-0001:pjr-3124-docs-dev-reload-navigation|PJR-3124]]
