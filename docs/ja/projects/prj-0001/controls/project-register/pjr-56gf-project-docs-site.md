---
specdojo:
  id: prj-0001:pjr-56gf-project-docs-site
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
  registered_at: "2026-12-10T12:13:06Z"
  due_on: "2026-12-17"
---

# PJR-56GF specdojo-specdojo から project の文書のサイトを公開する

## 1. 概要

分割の後、prj-0001・prj-0002 の文書は docs.specdojo.org に載らず、GitHub のページへのリンクでは図・wikilink・表が描画されない。公開済みの @specdojo/docs-site を使い、specdojo-specdojo の GitHub Pages に prj-0001 と prj-0002 の文書を 1 つのサイトとして組み立て、projects.specdojo.org で公開する

## 2. 入力

- 利用者の判断（2026-12-10）: 案 C。製品の文書（docs.specdojo.org）と project の記録を分けたまま、project の文書を別のサイトで描画して読めるようにする。prj-0002 もこのサイトに載せる
- 推奨どおりに決めたこと（2026-12-10）: URL は projects.specdojo.org（DNS の設定は利用者が行う）。公開のきっかけは project/prj-0001/develop・project/prj-0002/develop への push とし、続けて流れた分は 1 回にまとめる（concurrency）
- 組み立ての前に、git の管理外の生成物（register build・yaml-pages build）を作る（PJR-G24N で docs.specdojo.org の deploy に入れた段と同じ考え方）。prj-0001 は数千の文書があり、docs.specdojo.org の組み立てでは 8 GB のヒープが要った（PJR-2SRR）
- 製品の文書への wikilink は docs.specdojo.org の URL にする。prj-0002 の LP の製品の文書（specdojo-lp、PJR-FZQA）を載せるかも決める
- 分割の方針: PJR-DK3Q（案 E）、PJR-W008（公開サイトと配布物を分けた形）。今は docs.specdojo.org の上のメニューのプロジェクトの入口が prj-0001 の prj-overview の GitHub のページを指す

## 3. 完了条件

- specdojo-specdojo で、公開済みの `@specdojo/docs-site`（`npx specdojo-docs-site build .`）を使い、prj-0001 と prj-0002 の文書を 1 つのサイトとして組み立てられる。prj-0001 は `project/prj-0001/develop` を、prj-0002 は `project/prj-0002/develop` の `docs/ja/projects/prj-0002/` を重ねて使う。重ねるための設定の書き換えは組み立ての複製の中だけで行い、commit しない。
- サイトには project の文書だけを載せる。SpecDojo の文書（kata・guide・reference）と、`repos` に宣言したプロダクトのリポジトリ（cli・vscode・specdojo-lp・specdojo-assets）の `docs/ja/product/` は載せず、そこへの wikilink とリンクは docs.specdojo.org の URL（製品の文書）か、各リポジトリの GitHub の URL にする。`@specdojo/docs-site` に載せないための設定や、リンク先を外へ向ける仕組みが無い場合は、cli の `packages/docs-site` に足してよい（足したときは docs.specdojo.org の組み立てが変わらないことをテストで確かめる）。private のリポジトリの文書は、どの形でも公開しない。
- 組み立ての前に `specdojo build`（`specdojo-docs-site build` が流す段を含む）が CI で通る。CI には project リポジトリのほか、`repos` と `external_projects` の参照先のうち public のリポジトリ（specdojo-cli・specdojo-vscode）を、本体の checkout の隣（`$GITHUB_WORKSPACE/..`）へ取り出す（PJR-G24N で分かった、linked worktree でも本体の checkout から解決する規則）。取り出せない private のリポジトリで止まる段があれば、止まらない形を決めて書く。
- 公開の workflow の案: `project/prj-0001/develop` への push・`workflow_dispatch`・1 日 1 回の定期で動き、`concurrency` で続けて流れた分を 1 回にまとめる。prj-0002 のブランチへ workflow は置かない（prj-0002 の作業はしない）。prj-0002 の更新は次の組み立てで反映されることを書く。ヒープは docs.specdojo.org と同じく 8 GB を基準にし、GitHub の標準の runner で足りるかを確かめる。
- 手元の worktree で、CI と同じ並びの clone から組み立てを 1 回通し、ページ数・所要時間・最大のメモリ・載らなかったもの（SpecDojo の文書・プロダクトの文書）の確かめ方と結果を個票の対応結果に書く。
- `.github/workflows/` の workflow、`.specdojo/specdojo.config.json`、`package.json`（`@specdojo/docs-site` の追加）は executor が変えない。変える中身の案（workflow の全文・設定の差分・`npm install` するパッケージと版）を個票の対応結果に書く。反映はオーケストレーターが利用者の承認のもとで行う。
- GitHub の設定（specdojo-specdojo の Pages の Source を GitHub Actions にする、独自ドメイン `projects.specdojo.org`、`github-pages` の environment の公開してよいブランチ）と DNS の設定（`projects.specdojo.org` の CNAME を `specdojo.github.io` へ）の手順を、利用者向けに個票の対応結果に書く。
- cli を変えた場合は、親の検証で `typecheck`・`lint-ts`・`test-unit`・`test-integration`（cli）と文書の検査が通る。公開した後の確かめ（サイドバーに prj-0001・prj-0002 が出る、wikilink が外へ向く）はオーケストレーターが行う。

## 4. 作業内容

| No  | 作業                                                                          | 担当                  | 状態 | メモ                     |
| --- | ----------------------------------------------------------------------------- | --------------------- | ---- | ------------------------ |
| 1   | 載せるもの・載せないものとリンク先の扱いを決め、要れば docs-site に設定を足す | executor              | open | -                        |
| 2   | CI と同じ並びの clone から手元で組み立て、結果を書く                          | executor              | open | -                        |
| 3   | workflow・設定・package.json の案と、GitHub・DNS の設定の手順を書く           | executor              | open | 保護された設定は変えない |
| 4   | 案を反映し、利用者が GitHub・DNS を設定した後に公開して確かめる               | specdojo-orchestrator | open | 反映は利用者の承認の後   |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
