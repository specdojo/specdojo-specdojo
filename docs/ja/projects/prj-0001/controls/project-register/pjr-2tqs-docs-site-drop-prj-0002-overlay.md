---
specdojo:
  id: prj-0001:pjr-2tqs-docs-site-drop-prj-0002-overlay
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
  registered_at: "2026-12-10T12:13:29Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-11T12:58:15Z"
  conclusion: docs.specdojo.org/next から prj-0002 の project の文書を外し、specdojo-lp を製品のリポジトリとして取り込んだ。サイドバーはプロダクト（cli・lp）ごとの区画、メニューと project への wikilink は projects.specdojo.org を指す。stable には次のリリースで出る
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

| No  | 作業                                                               | 担当                  | 状態 | メモ                                                                                                          |
| --- | ------------------------------------------------------------------ | --------------------- | ---- | ------------------------------------------------------------------------------------------------------------- |
| 1   | docs-site で製品のリポジトリの取り込み・サイドバー・リンク先を直す | executor              | done | 環境変数 3 つを足し、ユニットテストを足した（対応結果の「docs-site の変更」）                                 |
| 2   | `deploy.yml` の案と運用手順・設計書の記述を書く                    | executor              | done | 案は対応結果の「`deploy.yml` の案」。運用手順・設計書・docs-site の README を合わせた                         |
| 3   | `deploy.yml` を反映し、`/next/` を組み立てて確かめる               | specdojo-orchestrator | done | deploy.yml を反映し（cli 2605066、dbd7d4c を push）、site/next の deploy の後に /next/ を確かめた（対応結果） |

## 5. 対応結果

作業 1・2 を終えた。作業 3（`deploy.yml` の反映と `/next/` の確かめ）はオーケストレーターが行う。

### 5.1. 決めたこと

- 製品のリポジトリの宣言は、docs-site の環境変数 `SPECDOJO_DOCS_PRODUCT_REPOS` にした。理由: specdojo-cli の `.specdojo/specdojo.config.json` は project を持たず（`projects` が空）、`repos` は project の下にしか書けない。設定に新しいトップレベルの項目を足すと CLI の設定の型・検査（`src/shared/specdojo-config.ts`）まで変わり、ほかのリポジトリの利用者にも影響する。取り込みは公開の組み立てだけの関心事のため、ほかの `SPECDOJO_DOCS_*` と同じく組み立ての段で与える。手元の `docs:dev` は変数を設定しなければ今までどおり。リポジトリが手元に無いときは `repos` と同じ仕組み（`stageProductRepoDocs`）で警告して飛ばし、組み立てを止めない。
- サイドバーの区画の見出しは「プロダクト: `<名前>`」にした。取り込んだリポジトリは `SPECDOJO_DOCS_PRODUCT_REPOS` の `label`（無ければリポジトリ名）、specdojo-cli 自身の `docs/ja/product/` は `SPECDOJO_DOCS_PRODUCT_LABEL` で決める。URL は今までどおり `/ja/product/specdojo-lp/`（リポジトリ名）にし、projects.specdojo.org の `SPECDOJO_DOCS_PRODUCT_LINKS` のキーとそろえる。
- 上のメニューと wikilink の向き先は、`external_projects` の `source_url` を変えず、docs-site 側で `SPECDOJO_DOCS_PROJECT_SITE_URL` によって読み替えることにした。理由: CLI の中で `source_url` を読むのは設定の検査（`src/shared/specdojo-config.ts`）だけで、`exec`・`register` は使っていない。それでも、`source_url` の意味は「リポジトリ相対のパスを足すとファイルの URL になる基点」であり、サイトのページの URL（`docs/` を外し `.md` を `.html` にする、YAML は `generated/` の表示のページ）はこの形に合わない。また、projects.specdojo.org に載らない plan・result の実行記録・grade の作業物・`trash/` の文書と、行番号付きの YAML の中の id は GitHub の表示へ向け続ける必要があり、`source_url` はその受け皿として残す。

### 5.2. docs-site の変更

- `cli:packages/docs-site/.vitepress/product-repos.ts`: `SPECDOJO_DOCS_PRODUCT_REPOS` を読む `parseProductReposEnv` を足し、`loadProductRepos` で project の `repos` の後に足す（同じ名前は project の宣言を優先し、見出しだけ引き継ぐ）。`ProductRepo` に `label` を足し、`buildProductRepoSidebarSection` の見出しに使う。`SPECDOJO_DOCS_PRODUCT_LABEL` を読む `resolveOwnProductLabel` と、自身の区画の見出しを替える `labelOwnProductSection` を足した。
- `cli:packages/docs-site/.vitepress/external-links.ts`: `SPECDOJO_DOCS_PROJECT_SITE_URL` を読む `resolveProjectSiteUrl` と `projectSitePageUrl` を足し、`externalEntryHref`・`collectExternalDocLinks` に任意の `projectSiteUrl` を足した。サイトに載らないもの（exec の plan・result、grade の作業物、`trash/`、`docs/` の外、行番号付きのエントリ）は `source_url` のまま。上のメニューの入口（`project-nav.ts`）は同じ表を引くため、変更なしで projects.specdojo.org を指す。
- `cli:packages/docs-site/.vitepress/config.mts`: 上の 3 つの変数をつないだ。
- `cli:packages/docs-site/README.md`: 3 つの変数の意味を足した。
- テスト（`cli:tests/packages/docs-site/product-repos.test.ts`・`cli:tests/packages/docs-site/external-links.test.ts`）: 変数を設定しない既定の組み立てが今までどおりであること（project の `repos` だけ・GitHub の URL のまま・見出しを変えない）、`SPECDOJO_DOCS_SCOPE=projects` の範囲では環境変数で宣言したリポジトリを取り込まないこと、手元に無いリポジトリを警告して飛ばすこと、サイトのページの URL と `source_url` に残すものの分け方を確かめる。executor の sandbox で `vitest run` を流し、変更した 4 つのテストファイル（`product-repos`・`external-links`・`project-nav`・`site-scope`）の 71 件が通った。docs-site の `typecheck` も通った。

### 5.3. 文書の変更

- 設計書 [[ifd-specdojo|インフラ構成図（SpecDojo実行環境）]]: docs.specdojo.org の公開の対象を「SpecDojo の文書と製品の文書（specdojo-cli と specdojo-lp）、プロダクトごとの区画」に、対象外に prj-0001・prj-0002 の project の文書を、wikilink の向き先を projects.specdojo.org（載らない実行記録は `source_url`）にした。図に docs.specdojo.org から projects.specdojo.org への wikilink の破線を足した。frontmatter の `status` は変えていない。
- 運用手順 [[opr-docs-site-publishing|運用手順: 文書のサイトの公開]]: 2 つのサイトの表の「載せるもの」、docs.specdojo.org の段の注記、「projects.specdojo.org を始める」の 4、ドメインを替えるときの URL の変数を直し、「公開した後の確かめ」に `/next/` の確かめ（prj-0002 が 404、specdojo-lp がある、区画・上のメニュー・wikilink）を足した。

### 5.4. `deploy.yml` の案

`cli:.github/workflows/deploy.yml` の変える段の全文。ほかの段（refs の解決・生成物の作成・フォント・D2・Chrome・upload・deploy）は変えない。

- 先頭の注記の 7・8 行目（`#   prj-0002 の project の文書は ...` から `... 重ねる（PJR-6XG2）。` まで）を次に替える。

```yaml
#   project の文書は載せない（projects.specdojo.org に載せる。PJR-56GF・PJR-2TQS）。specdojo-lp の
#   product の文書は製品のリポジトリとして、その既定のブランチから取り込む（PJR-MJMJ）。
```

- 「Check out the project repository for external links」の段を次に替える（specdojo-lp の取り出しを足し、注記を直す）。

```yaml
# 製品の文書から project の文書（prj-0001・prj-0002 の個票・実行記録など）への wikilink は、
# .specdojo/specdojo.config.json の external_projects で相手のリポジトリの索引を引き、
# SPECDOJO_DOCS_PROJECT_SITE_URL（projects.specdojo.org）のページへ置き換える。サイトに載らない
# 実行記録は source_url（GitHub のページ）へ向ける。CLI は linked worktree（stable・next）の中でも
# path（../specdojo-specdojo・../specdojo-prj-0002）を本体の checkout（$GITHUB_WORKSPACE）から
# 解決するため、その隣へ project の統合ブランチを置く。$RUNNER_TEMP の下に置くと見つからず、
# wikilink が [[...]] のまま公開される（PJR-S3PZ 作業 9、2026-12-09・2026-12-10）。
# 索引を引くためだけに取り出し、サイトには重ねない（PJR-2TQS）。ブランチが無ければ取り出さない。
# specdojo-lp は製品のリポジトリとして SPECDOJO_DOCS_PRODUCT_REPOS で取り込む。path は組み立てる
# worktree（$RUNNER_TEMP/stable・$RUNNER_TEMP/next）からの ../specdojo-lp。既定のブランチを取り込む
# （利用者の判断、2026-11-25）。取り出せなければ docs-site が警告して飛ばす。
- name: Check out the project repository for external links
  run: |
    git clone --depth 1 --branch project/prj-0001/develop \
      https://github.com/specdojo/specdojo-specdojo.git "$GITHUB_WORKSPACE/../specdojo-specdojo"
    if git ls-remote --exit-code --heads https://github.com/specdojo/specdojo-specdojo.git \
      project/prj-0002/develop >/dev/null; then
      git clone --depth 1 --branch project/prj-0002/develop \
        https://github.com/specdojo/specdojo-specdojo.git "$GITHUB_WORKSPACE/../specdojo-prj-0002"
    fi
    git clone --depth 1 https://github.com/specdojo/specdojo-lp.git "$RUNNER_TEMP/specdojo-lp" \
      || echo "::warning::specdojo-lp could not be cloned; its product documents are skipped"
```

- 「Build the stable site」の段の `env` に次の 3 行を足す（`STABLE_REF` の後）。`run` は変えない。stable のタグの docs-site がこの変数を知らない間は無視され、今までどおりに組み立てる。

```yaml
SPECDOJO_DOCS_PRODUCT_REPOS: '{"specdojo-lp":{"path":"../specdojo-lp","label":"lp"}}'
SPECDOJO_DOCS_PRODUCT_LABEL: cli
SPECDOJO_DOCS_PROJECT_SITE_URL: https://projects.specdojo.org/
```

- 「Build the next site」の段を次に替える（prj-0002 を重ねる段と、設定の `projects` に prj-0002 を足す書き換えを外す）。

```yaml
- name: Build the next site
  if: steps.refs.outputs.next_ref != ''
  env:
    NODE_OPTIONS: --max-old-space-size=8192
    NEXT_REF: ${{ steps.refs.outputs.next_ref }}
    SPECDOJO_DOCS_CHANNEL: next
    SPECDOJO_DOCS_BASE: /next/
    SPECDOJO_DOCS_STABLE_URL: https://docs.specdojo.org/
    # specdojo-lp は製品のリポジトリとして取り込み、サイドバーはプロダクトごとの区画に分ける。
    # project の文書は載せず、上のメニューと wikilink は projects.specdojo.org を指す（PJR-2TQS）。
    SPECDOJO_DOCS_PRODUCT_REPOS: '{"specdojo-lp":{"path":"../specdojo-lp","label":"lp"}}'
    SPECDOJO_DOCS_PRODUCT_LABEL: cli
    SPECDOJO_DOCS_PROJECT_SITE_URL: https://projects.specdojo.org/
  shell: bash
  run: |
    set -euo pipefail
    git worktree add --detach "$RUNNER_TEMP/next" "$NEXT_REF"
    cd "$RUNNER_TEMP/next"
    npm ci
    npm --prefix packages/docs-site ci
    node tools/lint-d2.mjs
    npm run test:integration -- tests/tools/d2-cli.integration.test.ts
    npm run docs:build
    mkdir -p "$RUNNER_TEMP/site/next"
    cp -R .vitepress/dist/. "$RUNNER_TEMP/site/next/"
```

### 5.5. 残課題

- 作業 3（オーケストレーター）: 上の案を利用者の承認のもとで `deploy.yml` へ反映し、この変更を含む develop を `site/next` へ進めて `/next/` を組み立て、[[opr-docs-site-publishing|運用手順: 文書のサイトの公開]] の「公開した後の確かめ」の 5 を行う。
- 親の検証（cli の `typecheck`・`lint-ts`・`test-unit`・`test-integration` と文書の検査）の結果は runner の記録を正とする。

- `/next/` の確かめ（オーケストレーター、2026-12-11、cli の deploy の run 48784438521、`site/next` は `dbd7d4c`）: build と deploy が通った。`/next/ja/projects/prj-0001/`・`/next/ja/projects/prj-0002/` は 404 で project の文書は載っていない。`/next/ja/product/specdojo-lp/` は 200 で、LP の `tsd-index`・`tsd-cloudflare-workers` が載る。サイドバーは cli の文書で「プロダクト: cli」、LP の文書で「プロダクト: lp」の区画になる。上のメニューの「プロジェクト」は `https://projects.specdojo.org/ja/projects/prj-0001/020-project-definition/prj-overview.html` を指し、製品の文書の `[[prj-0001:...]]`（例: `bps-derived-project-scoped`）は projects.specdojo.org の個票のページを指す。
- 気づいたこと: LP の入口のページの見出しは「プロダクト: specdojo-lp」で、サイドバーの「プロダクト: lp」と呼び方が揃っていない。動きの問題ではないため、この項目では直さない。stable は次のリリースまで今の版のまま。

## 6. 関連ドキュメント

- [[prj-0001:pjr-mjmj-keep-lp-product-docs-on-docs-site|PJR-MJMJ]]（prj-0002 からの依頼。この項目で対応する）
- [[prj-0001:pjr-56gf-project-docs-site|PJR-56GF]]（project の文書のサイト）
- [[opr-docs-site-publishing|運用手順: 文書のサイトの公開]]（公開の手順と確かめ）
- [[ifd-specdojo|インフラ構成図（SpecDojo実行環境）]]（2 つのサイトの公開の対象と wikilink の向き先）
