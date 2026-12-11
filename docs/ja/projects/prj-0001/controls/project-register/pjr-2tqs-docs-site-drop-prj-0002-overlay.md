---
specdojo:
  id: prj-0001:pjr-2tqs-docs-site-drop-prj-0002-overlay
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-10T12:13:29Z"
  due_on: "2026-12-17"
  depends_on:
    - PJR-56GF
---

# PJR-2TQS docs.specdojo.org の next から prj-0002 の重ねを外し、project の入口を新しいサイトへ向ける

## 1. 概要

PJR-56GF の公開の後、docs.specdojo.org/next から prj-0002 の project の文書を外して製品の文書だけにする。specdojo-lp の製品の文書は製品のリポジトリとして残し、サイドバーをプロダクト（cli・lp）ごとに分ける（PJR-MJMJ）

## 2. 入力

- 利用者の判断（2026-12-10）: docs.specdojo.org/next には prj-0002 を載せない。prj-0002 は project の文書のサイト（PJR-56GF）へ移す
- 利用者の判断（2026-12-11、PJR-MJMJ）: prj-0002 の依頼を 3 つとも受ける。外すのは prj-0002 の project の文書だけで、specdojo-lp の製品の文書は残す。specdojo-lp は prj-0002 の repos を通さず docs.specdojo.org の製品のリポジトリとして取り込む。サイドバーはプロダクト（cli・lp）ごとの区画に分ける
- specdojo-lp の製品の文書の今の形（2026-12-10、PJR-MJMJ）: docs/ja/product/030-architecture/020-infrastructure/ の tsd-index と tsd-cloudflare-workers の 2 件。wikilink と図は使っていない
- 今の作り: cli:.github/workflows/deploy.yml の Build the next site の段が、project/prj-0002/develop の文書と specdojo-lp の製品の文書を重ね、設定の projects に prj-0002 を足している（PJR-6XG2・PJR-FZQA）。wikilink と入口は `external_projects` の `source_url`（GitHub のページ）を使う
- deploy.yml は executor が変えられない保護された設定。変える文面の案を個票に書き、反映はオーケストレーターが利用者の承認のもとで行う

## 3. 完了条件

- docs.specdojo.org の組み立て（cli の `deploy.yml` の stable と `/next/`）に、prj-0002 の project の文書を載せない。`project/prj-0002/develop` を取り出して重ねる段と、設定の `projects` に prj-0002 を足す書き換えを外す。
- specdojo-lp の製品の文書（`docs/ja/product/`）は、prj-0002 の `repos` を通さず、docs.specdojo.org の製品のリポジトリとして取り込む。どのリポジトリを製品として取り込むかの宣言の仕方（docs-site の設定か環境変数か）は executor が決め、理由を対応結果に書く。製品のリポジトリが手元に無いときは、警告を出して飛ばし、組み立てを止めない。
- サイドバーの製品の文書を、プロダクト（cli・lp）ごとの区画に分ける。区画の見出しはプロダクトの名前にし、どちらの文書かが分かる。
- 上のメニューの「プロジェクト」の入口と、製品の文書から project の文書への wikilink（`[[prj-0001:...]]`・`[[prj-0002:...]]`）を、GitHub のページではなく projects.specdojo.org の描画されたページへ向ける。cli の設定の `external_projects` の `source_url` は、GitHub のページを使うほかの場面（`exec`・`register` など）への影響を確かめてから変えるか、docs-site 側で読み替えるかを決め、理由を対応結果に書く。
- docs-site の変更は、環境変数を設定しない既定の組み立てと、`SPECDOJO_DOCS_SCOPE=projects` の projects.specdojo.org の組み立ての動きを変えないことを、ユニットテストで確かめる。
- `deploy.yml` は executor が変えない保護された設定。変える段の全文の案を対応結果に書き、反映はオーケストレーターが利用者の承認のもとで行う。
- 反映の後、オーケストレーターが `/next/` を組み立てて確かめる: prj-0002 の文書が無い（`/next/ja/projects/prj-0002/` が 404）、specdojo-lp の製品の文書がある、サイドバーがプロダクトごとに分かれている、上のメニューと wikilink が projects.specdojo.org を指す。
- 親の検証で `typecheck`・`lint-ts`・`test-unit`・`test-integration`（cli）と文書の検査が通る。運用手順 `opr-docs-site-publishing` と設計書 `ifd-specdojo` の、docs.specdojo.org に載せるものの記述を合わせる。

## 4. 作業内容

| No  | 作業                                                               | 担当                  | 状態 | メモ |
| --- | ------------------------------------------------------------------ | --------------------- | ---- | ---- |
| 1   | docs-site で製品のリポジトリの取り込み・サイドバー・リンク先を直す | executor              | open | -    |
| 2   | `deploy.yml` の案と運用手順・設計書の記述を書く                    | executor              | open | -    |
| 3   | `deploy.yml` を反映し、`/next/` を組み立てて確かめる               | specdojo-orchestrator | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
