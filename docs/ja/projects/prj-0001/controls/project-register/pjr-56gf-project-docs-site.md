---
specdojo:
  id: prj-0001:pjr-56gf-project-docs-site
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-10T12:13:06Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-11T11:52:14Z"
  conclusion: projects.specdojo.org に prj-0001・prj-0002 の project の文書を公開した（workflow publish-project-docs.yml、Cloudflare の DNS only の CNAME、Enforce HTTPS）。設計書・運用手順・tsd-docs-site-hosting を書いた。docs-site は案 B（cli の develop）のままで、公開版への切り替えは別の todo で行う。解決されない wikilink の 3 件は、どこにも無い id を古い記録が指すもので直さない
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

2 回目（2026-12-10、オーケストレーターの手元の組み立てで解決されない wikilink が 90 件残った）:

- project の ID が付いた wikilink（例: `[[prj-0001:cdfd-overview]]`）が project の文書に無く、`repos` のプロダクトの文書に同じ id があるときは、その製品の文書へ向ける（docs.specdojo.org、または `SPECDOJO_DOCS_PRODUCT_LINKS` の GitHub）。分割の前に prj-0001 の中にあった製品の文書を指す古い参照で、80 件ある。
- docs.specdojo.org にページの無い SpecDojo の文書（例: `[[specdojo:xp-common-conventions-template]]`・`[[specdojo:pm-review-viewpoints-template]]`・`[[specdojo:ifx-file-sample]]`）は、`node_modules/specdojo` の中にあれば specdojo-cli の GitHub の正本へ向ける。どこにも無い id は、今までどおり警告を出す。10 件ある。
- 同じ id が複数のプロダクトのリポジトリにある（例: `tsd-index` が cli と specdojo-lp にある）ときは、リンクを書いた文書の project が `repos` に宣言しているリポジトリを優先する。それでも決まらないときは、決め打ちせず警告を出す。リポジトリ名の付いた wikilink（`[[specdojo-lp:tsd-index]]`）は今までどおりそのリポジトリを指す。
- 3 つの場合をユニットテストで確かめ、環境変数を設定しない docs.specdojo.org の組み立ての動きが変わらないことも確かめる。
- workflow の案を、隣に取り出した specdojo-cli（`develop`）の `packages/docs-site` を `npm ci` して、その `bin/specdojo-docs-site.js` で組み立てる形に直す（利用者の判断、案 B）。`@specdojo/docs-site` の次の版の公開の後に、`package.json` に足した公開版で組み立てる形へ戻すことを注記と対応結果に書く。
- 手元での組み立て直しと、解決されない wikilink が 0 件になることの確かめは、オーケストレーターが行う。

3 回目（2026-12-10、利用者の判断: 公開の形と設定の手順を設計書と運用手順に残す）:

- 設計書 `cli:docs/ja/product/030-architecture/020-infrastructure/ifd-specdojo.md` の文書配信ゾーンと `PATH-08`〜`PATH-10`・「メモ / 将来課題」を、決まった形に更新する。docs.specdojo.org（製品の文書、specdojo-cli から GitHub Actions で公開、stable と next）と projects.specdojo.org（project の文書、specdojo-specdojo から GitHub Actions で公開）の 2 つのサイト、それぞれの構築の主体・公開の対象と対象外（SpecDojo の文書・製品の文書・private のリポジトリ・plan と result の実行記録）・wikilink の向き先を書く。閲覧の認証は扱わず、PJR-PST5 で扱うことを書く。
- 運用手順 `cli:docs/ja/product/090-operations/opr-docs-site-publishing.md` を新しく作る。`opr` の rulebook と `opr-agent-cli-update` の形に従い、2 つのサイトについて次を書く: 公開のきっかけ（`v*` のタグ・`site/next`・`project/prj-0001/develop` への push・定期・手動）、workflow の段の要点（隣のリポジトリの取り出し・prj-0002 の重ね・生成物の作成・組み立て・公開）、GitHub の設定（Pages の Source・独自ドメインと verified domain・`github-pages` の environment の公開してよいブランチ）と DNS の設定（CNAME）、docs-site の版の切り替え（案 B から公開版へ）、公開した後の確かめ（未解決の wikilink の件数・`ja/specdojo` と `ja/product` が無いこと・サイドバー）、止まったときの切り分けと戻し方。手順はコマンドと画面の操作で書き、担い手（利用者・オーケストレーター）を手順ごとに書く。
- 個票の対応結果の 5.4〜5.6 の案と手順は、運用手順を正本にし、個票からは wikilink で参照する。
- 文書の検査（lint-md・frontmatter・wikilink）が親の検証で通る。
- 4 回目: 文書のサイトを置く基盤の構成と初期の準備（provisioning）の手順を、技術スタック定義 `cli:docs/ja/product/030-architecture/020-infrastructure/tsd-docs-site-hosting.md`（id `tsd-docs-site-hosting`、置き場は既存の `tsd-*` に合わせる）として新しく書く。`tsd-rulebook` に従い、既存の `tsd-home-mac-dev-server` の書き方を参考にする。前提は次のとおり（利用者が確かめた事実）:
  - ドメイン `specdojo.org` は onamae.com（お名前.com）で取得している。
  - サイトは Cloudflare で公開している（DNS と公開の入口が Cloudflare）。組み立てと配置の元（origin）は、各リポジトリの workflow が `actions/deploy-pages` で配置する GitHub Pages である。
- `tsd-docs-site-hosting` は、docs.specdojo.org（specdojo-cli）と projects.specdojo.org（specdojo-specdojo）の 2 つのサイトについて、次を担い手（利用者・オーケストレーター）付きで書く。
  - 構成: onamae.com（登録）→ Cloudflare（ネームサーバー・DNS・公開の入口）→ GitHub Pages（origin）のつながりと、各所で持つ設定の一覧。
  - 初期の準備の手順: onamae.com でのネームサーバーの Cloudflare への向け先、Cloudflare の DNS レコード（サイトごとの CNAME）、GitHub Pages の有効化・`github-pages` の環境の許可するブランチとタグ・独自ドメイン・HTTPS の強制、反映の確かめ方（`dig`・`curl -I` など）。
  - 会話や文書で確かめられない値（Cloudflare のアカウント・ゾーンの設定、proxy の有無、SSL/TLS の暗号化のモード、onamae.com の契約の更新の扱いなど）は推測で埋めず `_TODO_` のまま残し、何が足りないかを対応結果に一覧で書く。認証情報や API トークンの値は書かない。
- `opr-docs-site-publishing` の「GitHub の設定」と「DNS の設定」の手順を `tsd-docs-site-hosting` への参照に替え、opr にはサイトを足す・ドメインを替えるときの変更作業の流れだけを残す。DNS の記述は Cloudflare の前提に合わせて直す。`ifd-specdojo` は構成図から `tsd-docs-site-hosting` へつなぐ。`tsd-index` に `tsd-docs-site-hosting` を足す。
- 成果物カタログ（prj-0001 の `dct-*.yaml` のうち tsd を持つもの）に `tsd-docs-site-hosting` を足し、`npx specdojo catalog validate` が通る。
- 親の検証（文書の検査を含む）が通る。

## 4. 作業内容

| No  | 作業                                                                                                                  | 担当                  | 状態 | メモ                                                                                                                                        |
| --- | --------------------------------------------------------------------------------------------------------------------- | --------------------- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 載せるもの・載せないものとリンク先の扱いを決め、要れば docs-site に設定を足す                                         | executor              | done | cli の docs-site に `SPECDOJO_DOCS_SCOPE=projects` を足した。docs-site の単体テストは手元で通過                                             |
| 2   | CI と同じ並びの clone から手元で組み立て、結果を書く                                                                  | executor              | done | executor の sandbox で流せず、オーケストレーターが流した（対応結果の「手元の組み立ての結果」）                                              |
| 3   | workflow・設定・package.json の案と、GitHub・DNS の設定の手順を書く                                                   | executor              | done | 保護された設定は変えず、案を対応結果に書いた                                                                                                |
| 4   | 案を反映し、利用者が GitHub・DNS を設定した後に公開して確かめる                                                       | specdojo-orchestrator | done | workflow を反映し（0893bf48）、利用者の GitHub・DNS・Enforce HTTPS の設定の後に公開して確かめた（run 48773123895）。docs-site は案 B のまま |
| 5   | 2 回目: 古い project の ID 付きの参照・ページの無い SpecDojo の文書・同じ id の扱いを直し、workflow の案を案 B に直す | executor              | done | 対応結果の「2 回目の対応」。docs-site の単体テストは手元で通過                                                                              |
| 6   | 2 回目: 手元で組み立て直し、解決されない wikilink が 0 件になることを確かめる                                         | specdojo-orchestrator | done | 90 件から 3 件。残りはどこにも無い id への古い参照（対応結果）                                                                              |
| 7   | 3 回目: 設計書 ifd-specdojo を更新し、運用手順 opr-docs-site-publishing を作る                                        | executor              | done | cli `80538ce` まで。develop へ `ee22635` で取り込み（未 push）                                                                              |
| 8   | 4 回目: tsd-docs-site-hosting を書き、opr・ifd・tsd-index・カタログを合わせる                                         | executor              | done | 対応結果の「4 回目の対応」。未確定の値は利用者が確かめる                                                                                    |

## 5. 対応結果

作業 1・3・5・7・8 を終えた。作業 2（手元の組み立て）は executor の sandbox で流せず、オーケストレーターが流した。作業 4・6 はオーケストレーターと利用者が行う。公開の形・workflow の段・GitHub と DNS の設定・公開した後の確かめは、3 回目から [[opr-docs-site-publishing|運用手順: 文書のサイトの公開]] を正本とする。

### 5.1. 載せるもの・載せないものとリンク先

- 載せる: prj-0001 と prj-0002 の `docs/ja/projects/` と、サイトの入口（docs-site が用意する `docs/index.md` と project のトップ）。
- 載せない: SpecDojo の文書（`node_modules/specdojo` の kata・guide・reference）と、`repos` のプロダクトの文書（cli・vscode・specdojo-lp・specdojo-assets の `docs/ja/product/`）。
- prj-0002 の LP の製品の文書（specdojo-lp、PJR-FZQA）は載せない。製品の文書は docs.specdojo.org の側に置く分け方（案 C・PJR-W008）を保ち、wikilink は specdojo-lp（public）の GitHub の URL へ向ける。
- wikilink とリンクの向き先:
  - `specdojo:` の文書: docs.specdojo.org の同じパスのページ（YAML は yaml-pages の表示のページ `generated/<name>.html`）。
  - cli の `docs/ja/product/`: docs.specdojo.org の `/ja/product/...`。
  - vscode・specdojo-lp: 各リポジトリの GitHub のファイル表示。
  - specdojo-assets（private）: `SPECDOJO_DOCS_PRODUCT_LINKS` に書かないため、リンクを作らず、文書も取り出さない。
  - サイトから外した実行記録（plan・result）: specdojo-specdojo の各 project のブランチの GitHub のファイル表示。今までの docs-site は specdojo-cli の main へ固定で向けていた。

### 5.2. docs-site に足したもの（cli）

- `cli:packages/docs-site/.vitepress/site-scope.ts`（新規）: 環境変数 `SPECDOJO_DOCS_SCOPE`（`all` が既定、`projects`）・`SPECDOJO_DOCS_PRODUCT_SITE_URL`（既定 `https://docs.specdojo.org/`）・`SPECDOJO_DOCS_PRODUCT_LINKS` を読む。載せない文書の id を外の URL へ引く表、相対の Markdown のリンクの付け替え、doc index の project の文書だけの選び出しを持つ。
- `cli:packages/docs-site/.vitepress/kata-staging.ts`: `scope: "projects"` では project の文書と入口だけをステージングし、kata とプロダクトの文書を写さない（dev の同期も同じ）。
- `cli:packages/docs-site/.vitepress/exec-record-links.ts`: 正本の URL を `SPECDOJO_DOCS_SOURCE_REPOSITORY_URL`・`SPECDOJO_DOCS_SOURCE_BRANCH`・`SPECDOJO_DOCS_SOURCE_PROJECT_BRANCHES` で変えられるようにした。
- `cli:packages/docs-site/.vitepress/config.mts`: projects では SpecDojo の節をサイドバーに作らず、上のメニューの「SpecDojo」を docs.specdojo.org へ向ける。外の URL の表を wikilink・frontmatter のリンクに使う。
- `cli:tests/packages/docs-site/site-scope.test.ts`（新規）: 環境変数を設定しないとき、範囲・正本の URL・ステージング（kata とプロダクトの文書を載せる）が今までどおりであることを確かめる。docs.specdojo.org の組み立てが変わらないことの確かめはこのテストと、既存の docs-site のテストの通過による。
- `cli:packages/docs-site/README.md`・`cli:CHANGELOG.md`: 環境変数の説明を足した。
- 手元の確かめ: docs-site の typecheck（`npm --prefix packages/docs-site run typecheck`）と、`tests/packages/docs-site/` の単体テスト（17 ファイル・194 件）が通った。cli の `typecheck`・`lint-ts`・`test-unit`・`test-integration` は親の検証で確かめる。

### 5.3. 手元の組み立ての手順（作業 2、未実施）

CI と同じ並び（本体の checkout の隣に `specdojo-cli`・`specdojo-vscode`・`specdojo-lp`・`specdojo-prj-0002`）を `tmp/ci/` に作り、公開前の docs-site は cli の作業版から流す。公開した後は `npx --no-install specdojo-docs-site build .` に置き換える。

```sh
set -euo pipefail
base="$PWD/tmp/ci"
mkdir -p "$base"
git clone --depth 1 --branch project/prj-0001/develop "file://$PWD" "$base/specdojo-specdojo"
git clone --depth 1 --branch project/prj-0002/develop "file://$PWD" "$base/specdojo-prj-0002"
git clone --depth 1 --branch develop "file://$SPECDOJO_REPO_CLI" "$base/specdojo-cli"
git clone --depth 1 --branch develop "file://$SPECDOJO_REPO_VSCODE" "$base/specdojo-vscode"
git clone --depth 1 https://github.com/specdojo/specdojo-lp.git "$base/specdojo-lp"
cd "$base/specdojo-specdojo"
# 以降は workflow の案の「Overlay prj-0002」「Generate the project documents」の段と同じ
cp -R ../specdojo-prj-0002/docs/ja/projects/prj-0002 docs/ja/projects/
# ここで workflow の案の「Overlay prj-0002」の node -e をそのまま流す
npm ci --ignore-scripts
npx --no-install specdojo register build --project prj-0002
npx --no-install specdojo build
npm --prefix "$SPECDOJO_REPO_CLI/packages/docs-site" ci
export NODE_OPTIONS=--max-old-space-size=8192 SPECDOJO_DOCS_SCOPE=projects
export SPECDOJO_DOCS_PRODUCT_LINKS='{"cli":"site","vscode":"https://github.com/specdojo/specdojo-vscode/blob/develop","specdojo-lp":"https://github.com/specdojo/specdojo-lp/blob/HEAD"}'
/usr/bin/time -v node "$SPECDOJO_REPO_CLI/packages/docs-site/bin/specdojo-docs-site.js" build . 2> ../build-time.log
find .vitepress/dist -name '*.html' | wc -l
grep -E 'Elapsed|Maximum resident' ../build-time.log
test ! -e .vitepress/dist/ja/specdojo && test ! -e .vitepress/dist/ja/product && echo "excluded: ok"
grep -rl 'href="https://docs.specdojo.org/ja/specdojo/' .vitepress/dist | wc -l
```

書く結果: ページ数（HTML の数）・所要時間（Elapsed）・最大のメモリ（Maximum resident set size）・`ja/specdojo`・`ja/product` が出力に無いこと・docs.specdojo.org へ向いた wikilink の数・`[external-links]`・`[site-scope]` の警告の数。

予想される止まり所:

- `docs/ja/projects/prj-0001/execution/reports/watch-scan/` の 5 つの報告（11/27〜12/07）に、手元の絶対パス（`/workspaces/...`）への Markdown のリンクがある。VitePress の dead link の検査で止まる見込みが高い。止まったら、報告の生成元を直す項目を別に起こし、既存の報告のリンクを相対のパスか wikilink へ直す。
- `specdojo build` が段のどれかで止まる場合は、`--only register`・`--only yaml-pages`・`--only dashboard`・`--only index` を順に流す形へ替える（PJR-G24N で deploy に入れた形）。prj-0001 の `repos` は public の cli・vscode だけで、private の specdojo-assets は prj-0002 の `repos` にだけあり、prj-0002 は register build だけを流すため、取り出せないリポジトリで止まる段は無い見込み。

### 5.4. workflow の案（`.github/workflows/publish-project-docs.yml`、全文）

段の要点・公開のきっかけ・止まったときの切り分けは [[opr-docs-site-publishing|運用手順: 文書のサイトの公開]] を正本とする。運用手順の作成ルールは設定の全文を本文に貼らないため、反映する中身の全文だけをここに残す。反映した後は workflow のファイルが全文の正本になる。

```yaml
name: Publish project documents site

# prj-0001・prj-0002 の project の文書を 1 つのサイトに組み立て、projects.specdojo.org へ公開する（PJR-56GF）。
# SpecDojo の文書とプロダクトの文書は載せず、wikilink は docs.specdojo.org か各リポジトリの GitHub へ向ける。
# prj-0002 の文書は project/prj-0002/develop から組み立ての複製の中だけで重ねる（commit しない）。
# prj-0002 のブランチへは workflow を置かないため、prj-0002 の更新は次の組み立て（prj-0001 への push・定期・手動）で反映される。
# docs-site は案 B（2026-12-10）: @specdojo/docs-site の次の版の公開までは、隣に取り出した specdojo-cli（develop）の
# packages/docs-site で組み立てる。公開の後は package.json に足した公開版の
# `npx --no-install specdojo-docs-site build .` へ戻し、「Install the docs-site」の段を消す。
on:
  push:
    branches:
      - project/prj-0001/develop
  schedule:
    - cron: "30 18 * * *" # 毎日 03:30 JST
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

# 実行中の 1 回は止めず、待っている分は最新の 1 回にまとめる。
concurrency:
  group: pages-projects
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    timeout-minutes: 90
    env:
      PUPPETEER_SKIP_DOWNLOAD: "true"
    steps:
      # schedule は既定のブランチの workflow で動くため、どのきっかけでも prj-0001 の develop を組み立てる。
      - uses: actions/checkout@v5
        with:
          ref: project/prj-0001/develop

      - uses: actions/setup-node@v5
        with:
          node-version: 24

      # repos・external_projects の参照先のうち public のものを、本体の checkout の隣へ取り出す。
      # CLI は linked worktree でも本体の checkout から ../<name> を解決する（PJR-G24N）。
      # private の specdojo-assets は取り出さない。
      - name: Check out the sibling repositories
        shell: bash
        run: |
          set -euo pipefail
          parent="$(dirname "$GITHUB_WORKSPACE")"
          git clone --depth 1 --branch develop https://github.com/specdojo/specdojo-cli.git "$parent/specdojo-cli"
          git clone --depth 1 --branch develop https://github.com/specdojo/specdojo-vscode.git "$parent/specdojo-vscode"
          git clone --depth 1 https://github.com/specdojo/specdojo-lp.git "$parent/specdojo-lp"
          if git ls-remote --exit-code --heads https://github.com/specdojo/specdojo-specdojo.git \
            project/prj-0002/develop >/dev/null; then
            git clone --depth 1 --branch project/prj-0002/develop \
              https://github.com/specdojo/specdojo-specdojo.git "$parent/specdojo-prj-0002"
          fi

      # 設定の書き換えはこの複製の中だけで行い、commit しない。
      - name: Overlay prj-0002 documents
        shell: bash
        run: |
          set -euo pipefail
          src="$(dirname "$GITHUB_WORKSPACE")/specdojo-prj-0002/docs/ja/projects/prj-0002"
          if [ ! -d "$src" ]; then
            echo "skip: project/prj-0002/develop has no prj-0002"
            exit 0
          fi
          cp -R "$src" docs/ja/projects/
          node -e '
            const fs = require("node:fs");
            const file = ".specdojo/specdojo.config.json";
            const config = JSON.parse(fs.readFileSync(file, "utf8"));
            // 同じ ID を external_projects にも持つと設定の検査で止まるため外す。
            if (config.external_projects) delete config.external_projects["prj-0002"];
            config.projects["prj-0002"] = {
              base_path: "docs/ja/projects/prj-0002",
              project_register_path: "controls/project-register",
              // wikilink を GitHub へ向けるためだけに宣言する。specdojo-assets（private）は宣言しない。
              repos: [{ name: "specdojo-lp", path: "../specdojo-lp" }],
            };
            fs.writeFileSync(file, JSON.stringify(config, null, 2) + "\n");
          '

      - run: npm ci --ignore-scripts

      # git の管理外の生成物（登録簿の一覧・yaml-pages・dashboard・doc index）を作る（PJR-G24N）。
      - name: Generate the project documents
        shell: bash
        run: |
          set -euo pipefail
          if [ -d docs/ja/projects/prj-0002 ]; then
            npx --no-install specdojo register build --project prj-0002
          fi
          npx --no-install specdojo build

      # 案 B: 公開版に PJR-56GF の変更が入るまでの段。lockfile は specdojo-cli の packages/docs-site のもの。
      - name: Install the docs-site of specdojo-cli (develop)
        run: npm --prefix "$(dirname "$GITHUB_WORKSPACE")/specdojo-cli/packages/docs-site" ci

      - name: Install Japanese fonts for mermaid
        run: sudo apt-get update && sudo apt-get install -y fonts-noto-cjk fonts-noto-color-emoji

      - name: Install pinned D2 CLI
        run: |
          sh "$(dirname "$GITHUB_WORKSPACE")/specdojo-cli/.devcontainer/install-d2.sh" "$RUNNER_TEMP/d2-bin"
          echo "$RUNNER_TEMP/d2-bin" >> "$GITHUB_PATH"

      - name: Resolve system Chrome for puppeteer (mermaid)
        run: |
          chrome_path="$(command -v google-chrome || command -v google-chrome-stable || command -v chromium-browser || command -v chromium || true)"
          if [ -z "$chrome_path" ]; then
            echo "No system Chrome/Chromium found on the runner" >&2
            exit 1
          fi
          echo "PUPPETEER_EXECUTABLE_PATH=$chrome_path" >> "$GITHUB_ENV"

      # ヒープは docs.specdojo.org と同じ 8 GB（PJR-2SRR）。public のリポジトリの ubuntu-latest は 4 vCPU・16 GB。
      - name: Build the site
        env:
          NODE_OPTIONS: --max-old-space-size=8192
          SPECDOJO_DOCS_SCOPE: projects
          SPECDOJO_DOCS_PRODUCT_SITE_URL: https://docs.specdojo.org/
          SPECDOJO_DOCS_PRODUCT_LINKS: '{"cli":"site","vscode":"https://github.com/specdojo/specdojo-vscode/blob/develop","specdojo-lp":"https://github.com/specdojo/specdojo-lp/blob/HEAD"}'
          SPECDOJO_DOCS_SOURCE_REPOSITORY_URL: https://github.com/specdojo/specdojo-specdojo
          SPECDOJO_DOCS_SOURCE_BRANCH: project/prj-0001/develop
          SPECDOJO_DOCS_SOURCE_PROJECT_BRANCHES: '{"prj-0002":"project/prj-0002/develop"}'
        shell: bash
        run: |
          set -euo pipefail
          docs_site="$(dirname "$GITHUB_WORKSPACE")/specdojo-cli/packages/docs-site/bin/specdojo-docs-site.js"
          /usr/bin/time -v node "$docs_site" build . 2> >(tee "$RUNNER_TEMP/build-time.log" >&2)
          echo "pages: $(find .vitepress/dist -name '*.html' | wc -l)"
          grep -E 'Elapsed|Maximum resident' "$RUNNER_TEMP/build-time.log"

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v5
        with:
          path: .vitepress/dist

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v5
```

### 5.5. 設定・package.json・.gitignore の案

運用手順の「運用変更作業」を正本とする。要点だけを残す。

- `package.json`: 案 B の間は変えない。`SPECDOJO_DOCS_SCOPE` を持つ docs-site の次の版（0.11.0 の見込み、今の公開版 0.10.1 は持たない）の公開の後の切り替えは、運用手順の「docs-site の版の切り替え（案 B から公開版へ）」に従う。
- `.specdojo/specdojo.config.json`: 変えない。prj-0002 を重ねる設定は workflow の中の複製だけで書き換える（運用手順の「workflow の段の要点」）。
- `.gitignore`: 足す行は運用手順の「projects.specdojo.org を始める」に書いた。

### 5.6. GitHub と DNS の設定の手順（利用者）

設定値と初期の準備の手順は 4 回目から [[tsd-docs-site-hosting|文書のサイトの公開基盤 技術スタック定義]]、変更の流れは運用手順の「GitHub の設定と DNS の設定」、反映の順は「projects.specdojo.org を始める」を正本とする。

### 5.7. 申し送り

- 作業 2 の手元の組み立て（ページ数・所要時間・最大のメモリ・載らなかったものの確かめ）は未実施。オーケストレーターが「手元の組み立ての手順」で流し、この節に結果を書く。
- 公開の前に、cli の変更を含む `@specdojo/docs-site` の版の公開が要る。
- 公開した後の確かめ（サイドバーに prj-0001・prj-0002 が出る、wikilink が docs.specdojo.org・GitHub へ向く、`ja/specdojo`・`ja/product` が無い）はオーケストレーターが行う。
- docs.specdojo.org の上のメニューの「プロジェクト」の入口は、公開した後に projects.specdojo.org の prj-overview へ向け直す（cli の `external_projects` の `source_url` か project-nav の変更、別の項目）。

### 5.8. 手元の組み立ての結果（オーケストレーター、2026-12-10）

- 並び: `project/prj-0001/develop` の clone に `project/prj-0002/develop` の prj-0002 を重ね、隣に specdojo-cli（`feature/project-docs-site`）・specdojo-vscode・specdojo-lp を置いた。設定の書き換えは 5.4 の案と同じ。手順は `tmp/orchestrator/56gf/local-build.sh`・`site-build.sh`（git の管理外）。
- `npm ci --ignore-scripts`・`register build --project prj-0002`・`specdojo build` は、npm の specdojo 0.15.1 で通った。5.3 で心配した段の停止は起きなかった。
- サイトの組み立て: 157 秒、最大のメモリ（プロセスのまとまりの RSS の合計を 2 秒ごとに測った最大）約 6.4 GB、ページ 1,966。出力は `ja/projects/prj-0001`・`ja/projects/prj-0002` だけで、`ja/specdojo`・`ja/product` は無かった。docs.specdojo.org へのリンクを含むファイルは 2,795。watch-scan の報告の絶対パスのリンクでは止まらなかった。
- 警告: 解決されない wikilink 90 件（`prj-0001:` の製品の文書への古い参照 80 件、ページの無い `specdojo:` の文書 10 件）、`[site-scope]` 3 件（範囲の表示、vscode に `docs/ja/product` が無い、`tsd-index` が cli と specdojo-lp の両方にある）。2 回目の完了条件で扱う。
- 利用者の判断（2026-12-10）: docs-site の版は案 B。公開を待たずに、隣に取り出した cli の develop の docs-site で組み立て、次の版の公開の後に公開版へ切り替える。

### 5.9. 2 回目の対応（作業 5）

cli の docs-site（`SPECDOJO_DOCS_SCOPE=projects` のときだけ働く）に次を足した。

- 古い project 修飾の id: project の文書に無い `[[<project-id>:<id>]]` は、プロダクトの文書の同じ id へ向ける。修飾が設定の `projects` の id のときだけ読み替え、`specdojo:`・`<リポジトリ名>:` は今までどおり。
- SpecDojo の文書: id を持たない文書は `[[specdojo:<ファイル名>]]` で引き、OpenAPI 形式の YAML は `x-spec-meta` の id を読む（yaml-pages と同じ順）。Markdown と id のある YAML は docs.specdojo.org のページへ、ページの作られない id の無い YAML は `SPECDOJO_DOCS_SPECDOJO_SOURCE_URL`（既定 `https://github.com/specdojo/specdojo-cli/blob/main`）の正本へ向ける。package のどこにも無い id は今までどおり警告する。
- 同じ id が複数のリポジトリにあるとき: リンクを書いた文書の project が `repos` に宣言したリポジトリを選ぶ（project 修飾の id では、続けて修飾の project の `repos` も見る）。決まらないときはリンクにせず、文書と id の組ごとに 1 回 `ambiguous wikilink` を警告する。組み立ての始めに出していた id ごとの曖昧の警告はこの警告に替えた。frontmatter の値は警告せずに同じ規則で引く。
- 例に挙がった id の確かめ: docs.specdojo.org に `ja/specdojo/samples/generated/ifx-file-sample.html` と `ja/specdojo/exec-templates/xp-common-conventions-template.html` のページがある（2026-12-10 に取得して確かめた）ため、この 2 つは GitHub ではなく docs.specdojo.org へ向く。前者は `x-spec-meta` の id を読めずに解決されていなかった。`specdojo:pm-review-viewpoints-template` は `node_modules/specdojo` に無いため、警告が残る（project の文書の古い参照を直すかは別に決める）。
- 変えたファイル: `cli:packages/docs-site/.vitepress/site-scope.ts`（`createProductScopeLinkResolver`・`readDocFileId`・`SPECDOJO_DOCS_SPECDOJO_SOURCE_URL`）、`cli:packages/docs-site/.vitepress/product-repos.ts`（project ごとの `repos` の名前を返す `loadProjectRepoNames`）、`cli:packages/docs-site/.vitepress/config.mts`（wikilink と frontmatter のリンクで引き直す）、`cli:tests/packages/docs-site/site-scope.test.ts`、`cli:packages/docs-site/README.md`、`cli:CHANGELOG.md`。
- テスト: 3 つの場合（古い project 修飾の id、ページの無い SpecDojo の文書、同じ id）と `x-spec-meta` の id・`loadProjectRepoNames` を足した。環境変数を設定しないときの `resolveSiteScope` の値と、既存のステージング・リンクのテストが変わらないことで、docs.specdojo.org の組み立てが変わらないことを確かめる。手元で `tests/packages/docs-site/`（17 ファイル・199 件）と docs-site の typecheck が通った。cli の `typecheck`・`lint-ts`・`test-unit`・`test-integration` は親の検証で確かめる。
- workflow の案（5.4）は案 B に直した。隣の specdojo-cli（develop）の `packages/docs-site` を `npm ci` し、その `bin/specdojo-docs-site.js` で組み立てる。次の版の公開の後に公開版へ戻すことを workflow の注記と 5.5 に書いた。
- 手元での組み立て直しと、解決されない wikilink が 0 件（`pm-review-viewpoints-template` の分を除く見込み）になることの確かめは、作業 6 でオーケストレーターが行う。

### 5.10. 2 回目の後の手元の組み立て（オーケストレーター、2026-12-10）

- cli の `feature/project-docs-site`（`34c4fc4`）の docs-site で、5.8 と同じ並びから組み立て直した。152 秒、最大のメモリ約 5.0 GB、ページ 1,966。`ja/specdojo`・`ja/product` は無い。
- 解決されない wikilink は 90 件から 3 件になった。残りの `[[specdojo:pm-review-viewpoints-template]]`・`[[specdojo:cli-overview-guide]]`・`[[specdojo:catalog-authoring-standard]]` は、cli のどこにも無い id（消した・名前を変えた文書）を古い個票と実行記録が指しているもので、警告が正しい。`[site-scope]` の `tsd-index` の曖昧さの警告は消えた。

### 5.11. 3 回目の対応（作業 7）

- 設計書 [[ifd-specdojo|インフラ構成図（SpecDojo実行環境）]]（`cli:docs/ja/product/030-architecture/020-infrastructure/ifd-specdojo.md`）: 文書構築を devcontainer から GitHub の側（GitHub Actions）へ移し、文書配信ゾーンを GitHub Pages の 2 つのサイト（docs.specdojo.org・projects.specdojo.org）にした。2 つのサイトの構築の主体・公開の対象と対象外（SpecDojo の文書・製品の文書・private のリポジトリ・plan と result の実行記録）・wikilink の向き先を表にした。`PATH-08`〜`PATH-10` の「仮定」を外し、`PATH-08` の終点を作業リポジトリから GitHub に替え、`PATH-10` に閲覧の認証は持たず PJR-PST5 で扱うことを書いた。「メモ / 将来課題」の文書の構築・公開境界の行を反映前の扱いに替え、閲覧の認証の行を足した。frontmatter の `status`（`ready`）は変えていない。
- 運用手順 [[opr-docs-site-publishing|運用手順: 文書のサイトの公開]]（`cli:docs/ja/product/090-operations/opr-docs-site-publishing.md`、新規、`draft`）: `opr` の rulebook の 12 の章と `opr-agent-cli-update` の形に従い、公開のきっかけ・workflow の段の要点・projects.specdojo.org を始める順・GitHub の設定・DNS の設定・docs-site の版の切り替え・公開した後の確かめ・戻し方・止まったときの切り分けを、コマンドと画面の操作で、担い手ごとに書いた。`opr-index` と `opd-index` は cli に無いため、インラインコードで置いた。
- 個票: 5.5・5.6 を運用手順への参照にした。5.4 の workflow の全文は、運用手順の作成ルールが設定の全文を本文に貼ることを禁じるため、反映する中身として個票に残し、段の要点は運用手順を正本とした。見出しの番号の重なり（5.9 が 2 つ）を直した。
- 確かめ: cli の文書の整形（prettier）は executor の sandbox から cli のリポジトリで流せなかった。`lint-md`・frontmatter・mermaid の検査は親の検証で確かめる。

- 3 回目の確かめ（オーケストレーター、2026-12-11 未明）: `cli:docs/ja/product/030-architecture/020-infrastructure/ifd-specdojo.md`（63 行の変更）と `cli:docs/ja/product/090-operations/opr-docs-site-publishing.md`（新規 220 行）を見た。運用手順は 2 つのサイトの公開のきっかけ・workflow の段・GitHub と DNS の設定・docs-site の版の切り替え・公開した後の確かめ・戻し方を、手順ごとに担い手（利用者・オーケストレーター）付きで書いている。8.3 の手順 1 は workflow の全文を「PJR-56GF の対応結果」から取る形のままで、workflow を入れた後はリポジトリの workflow のファイルが正本になる。親の検証が通った。cli の `feature/project-docs-site` を develop へ `ee22635` で取り込んだ（push していない）。

### 5.12. 4 回目の対応（作業 8）

- 技術スタック定義 [[tsd-docs-site-hosting|文書のサイトの公開基盤 技術スタック定義]]（`cli:docs/ja/product/030-architecture/020-infrastructure/tsd-docs-site-hosting.md`、新規、`draft`）: `tsd-rulebook` の本文要件と `tsd-home-mac-dev-server` の書き方に従い、onamae.com（登録）→ Cloudflare（ネームサーバー・DNS・公開の入口）→ GitHub Pages（origin、`actions/deploy-pages`）のつながりの図、各所で持つ設定の一覧（置き場・採用値・確認方法）、初期の準備の手順（ネームサーバーの向け先・verified domain の TXT・サイトごとの CNAME・Pages の有効化・`github-pages` の environment・独自ドメイン・HTTPS の強制）、`dig`・`curl -I`・`gh api` での確かめ、Cloudflare の proxy と証明書の発行・Flexible のモードの転送の繰り返しなどの切り分け、止める・撤去するときの扱いを、担い手（利用者・オーケストレーター）付きで書いた。認証情報と API トークンの値は書いていない。
- 運用手順 [[opr-docs-site-publishing|運用手順: 文書のサイトの公開]]: 「GitHub の設定」「DNS の設定」の 2 つの節を「GitHub の設定と DNS の設定」1 つにまとめ、手順は `tsd-docs-site-hosting` への参照に替えた。opr にはサイトを足す・ドメインを替えるときの変更の流れだけを残した。必要権限を Cloudflare のゾーンの編集に直し、`based_on` と関連ドキュメントの表に `tsd-docs-site-hosting` を足し、後ろの節の番号を詰めた。
- 設計書 [[ifd-specdojo|インフラ構成図（SpecDojo実行環境）]]: 構成図の説明の後、配置の表の文書配信ゾーンの行、2 つのサイトの表の前置き、`PATH-10`、「メモ / 将来課題」の文書の構築・公開境界の行から `tsd-docs-site-hosting` へつないだ。frontmatter の `status` は変えていない。
- `tsd-index`: 一覧に「文書のサイトの公開」の行を足し、補足に `tsd-docs-site-hosting` への導線を足した。
- 成果物カタログ: `dct-architecture.yaml` のインフラ・技術選定の群に `tsd-docs-site-hosting` を足した（`depends_on` は `ifd-specdojo`、根拠は `cli:.github/workflows/deploy.yml`）。`npx specdojo catalog validate --project prj-0001` が通った（`tsd-docs-site-hosting` への警告は無い。`tsd-specdojo-cli`・`tsd-docs-site` などの文書が無い警告は前から）。
- 確かめられなかった値（`tsd-docs-site-hosting` の「未確定の値」に `_TODO_` で残した。利用者が確かめて埋める）:
  - Cloudflare: ゾーンの plan、割り当てられた 2 つのネームサーバーの名前、`docs`・`projects` の CNAME の Proxy status（proxied か DNS only か）、SSL/TLS の暗号化のモード、Always Use HTTPS の有無、DNSSEC の有無。
  - onamae.com: 契約の更新の扱い（自動更新の有無・期限）、DNSSEC の有無。
  - GitHub: `specdojo.org` が organization の verified domain になっているか、specdojo-cli の `github-pages` の environment の今の許可。
- executor の sandbox からは docs.specdojo.org への `curl -I` を流せず、今の proxy の有無を応答の `server:` から確かめられなかった。cli の 4 つの文書は project の worktree から `npx prettier --write` で整形した。

- 4 回目の確かめ（オーケストレーター、2026-12-11）: `cli:docs/ja/product/030-architecture/020-infrastructure/tsd-docs-site-hosting.md`（新規 193 行）が、onamae.com（登録）→ Cloudflare（ネームサーバー・DNS・公開の入口）→ GitHub Pages（origin）の構成、採用設定の一覧、初期の準備の手順（ネームサーバー・verified domain・CNAME・Pages）、動作確認を担い手付きで書いていることを見た。確かめられない値（ネームサーバーの名前、契約の更新、proxy の有無、SSL/TLS のモード、DNSSEC）は `_TODO_` で残っている。`opr-docs-site-publishing`・`ifd-specdojo`・`tsd-index` も合わせて直っている。参考: 2026-12-11 に `curl -sI https://docs.specdojo.org/` の応答は `server: GitHub.com` で `cf-ray` が無く、今は Cloudflare の proxy を通っていない（DNS only）と見られる。cli の develop へ `d49dc9e` で取り込んだ（push していない）。

- workflow の反映（オーケストレーター、2026-12-11）: 利用者の承認を得て `.github/workflows/publish-project-docs.yml`（5.4 の案のまま）と `.gitignore` の 5 行を `feature/prj-0001/publish-project-docs`（`20ff7d09`）で入れ、`project/prj-0001/develop` へ取り込んで push した（`0893bf48`）。cli の develop（`9a8a5c1`）も先に push した。
- 最初の実行（run 48771184534、push のきっかけ）: build は通った（2 分 46 秒、最大のメモリ約 4.8 GB、ページ 1,970、解決されない wikilink は 5.10 と同じ 3 件）。deploy は specdojo-specdojo の Pages が未設定のため 404 で止まった。利用者が GitHub と DNS を設定した後に手動で実行する。
- tsd-docs-site-hosting に方針の値（DNS only・DNSSEC を使わない・ネームサーバー）を書き、外から見えない値を「非公開で管理する値」に分けた（cli `e496765`）。

- 手動の実行（run 48773123895、2026-12-11）: build と deploy が通った。利用者が Pages（Source は GitHub Actions、Custom domain は `projects.specdojo.org`）、`github-pages` の環境（`project/prj-0001/develop`）、Cloudflare の `projects` の CNAME（DNS only）を設定した後。
- 公開した後の確かめ（運用手順の「公開した後の確かめ」、HTTP で）: 解決されない wikilink は 3 件で前の回と同じ。`/ja/specdojo/`・`/ja/product/` は 404。prj-0001 の入口が開き、サイドバーに prj-0001 と prj-0002 が出る。製品の文書への wikilink は docs.specdojo.org を指す。docs.specdojo.org の stable と `/next/` は 200。
- 残り: HTTPS の証明書が未発行（GitHub の画面の DNS の確かめが、CNAME を足す前の否定の応答の覚え（SOA の最小値 1800 秒）で失敗していたため）。利用者が「Check again」で通した後に Enforce HTTPS を有効にする。docs.specdojo.org に新しい製品の文書（`tsd-docs-site-hosting` など）はまだ無く、そこへの wikilink は次のリリースか `site/next` の更新まで 404 になる。

## 6. 関連ドキュメント

- [[prj-0001:pjr-dk3q-split-product-repository]]: 分割の方針（案 E）。
- [[prj-0001:pjr-w008-split-docs-site-package]]: 公開サイトと配布物を分けた形。
- [[prj-0001:pjr-g24n-docs-site-generated-wikilinks]]: 組み立ての前に生成物を作る段と、隣へ取り出す規則。
- [[prj-0001:pjr-2srr-docs-build-heap-limit]]: 8 GB のヒープの根拠。
- [[prj-0001:pjr-6xg2-docs-site-next-prj-0002]]: prj-0002 の文書を重ねる形の元。
- [[prj-0001:pjr-fzqa-docs-site-product-repos]]: プロダクトの文書の取り込み（このサイトでは使わない）。
