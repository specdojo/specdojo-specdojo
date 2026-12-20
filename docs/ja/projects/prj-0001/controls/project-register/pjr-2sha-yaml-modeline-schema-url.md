---
specdojo:
  id: prj-0001:pjr-2sha-yaml-modeline-schema-url
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: waiting
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-20T07:31:23Z"
  due_on: "2026-12-24"
  block_reason: "executor reported incomplete: 生成時の schema URL 化、移行コマンドと notice、stable サイトへの schema 出力、回帰テストを追加。写しの全件 schema 検査で既存データ 72 件が不適合のため未完了。"
---

# PJR-2SHA 利用者のリポジトリで YAML の modeline が schema を辿れない

## 1. 課題内容

型から作った YAML の modeline が、分ける前の置き場 docs/specdojo/schemas/v1/ を相対パスで指し、利用者のリポジトリでは VS Code が schema を読めない（prj-0001 で 1,902 件）。利用者側は docs.specdojo.org の URL を指すように直す

## 2. 入力

- indie が VS Code で pm-members.yaml を開くと schema を読み込めない警告が出た（2026-12-20）。
- 運用の決定（indie、2026-12-20）: 参照先を場所で分ける。cli のリポジトリは相対パス、利用者のリポジトリは docs.specdojo.org の URL。開発中に足したキーの画面の警告はリリースまで受け入れる。next の文書サイトには公開しない。リリースと文書サイトの公開を同時にする。

## 3. 影響範囲

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 関係者       | _TODO_ |

## 4. 対応方針

- 原因: 型（template・sample）から作った YAML の modeline（`# yaml-language-server: $schema=`）が、cli と同じリポジトリだったころの置き場 `docs/specdojo/schemas/v1/` を相対パスで指している。リポジトリを分けた後の利用者のリポジトリにはその置き場が無く（schema は `node_modules/specdojo/docs/specdojo/schemas/v1/` にある）、VS Code が schema を読めない。prj-0001 では modeline を持つ YAML 2,676 件のうち 1,902 件が辿れない。CLI の検査は導入された specdojo の schema を引くため通る。
- 対応策（2026-12-20、indie と決めた運用）: 参照先を場所で分ける。cli のリポジトリの YAML は今のまま相対パス。利用者のリポジトリ（prj-0001・prj-0002 を含む）は `https://docs.specdojo.org/schemas/v1/<name>.schema.yaml` を指す。
  - 文書サイト（cli の `packages/docs-site`）のビルドで `docs/specdojo/schemas/v1/` を `/schemas/v1/` に公開する。
  - 型から利用者のリポジトリへ YAML を作るとき（init・scaffold・exec の生成など）に modeline を URL にする。cli の中の template・sample の modeline は相対パスのままにし、生成時に書き換えるか、別の方法で URL にするかを実装で決めて理由を書く。
  - 既存の利用者の YAML の modeline を URL へ書き換える移行のお知らせと移行のコマンドを用意する（`doctor` が示す移行の道に乗せる）。
  - リリースの手順に、npm の公開と同時に文書サイトを公開することを書く。
  - `v1` の schema は互換を壊さない変更（省略できるキーの追加）に限る約束を、コマンドリファレンスの「約束ごとの一覧」の schema の置き場の行で確かめ、URL の公開を「形を確かめる手段」か備考に足す。開発中に足したばかりのキーは、リリースまで画面に警告が出ることを受け入れる（検査は手元の CLI の schema で行う）と書く。
- 依存事項: 文書サイトの公開の仕組み（docs.specdojo.org）。npm の公開・文書サイトの公開そのものは利用者が行う。
- 完了条件: 文書サイトのビルドの成果物に `schemas/v1/*.schema.yaml` が出る。型から作った YAML の modeline が URL になることをテストで確かめる。移行のコマンドを prj-0001 の写しで流して、modeline が URL に変わり、CLI の検査が通ることを確かめる（prj-0001 の実ファイルへの反映はオーケストレーターが承認のもとで行う）。cli で `npm run typecheck`、`npm run lint:ts`、`npm run lint:md` と足したテストを通し、`npm test` は親の検証で通す。
- CHANGELOG は変えない。対応結果の「CHANGELOG に書く事項」の小節に区分と行の文案を書く。

2 回目（2026-12-20、オーケストレーターの調べ）: 72 件の不適合は移行のせいではなく、schema が今の CLI の書き方に追いついていないため。公開する schema は利用者の VS Code が使うので、この項目で直す。

- `dct.schema.yaml` の `base_path` が、プロダクトリポジトリを指す `<repo>:<path>` の形（例: `cli:docs/ja/product/030-architecture`。リポジトリ名は `[a-z0-9-]+` で、CLI の `src/catalog/rewrite-repo-paths.ts` の `REPO_PREFIX` と同じ）を許す。同じ形を取るほかのパスの項目も、CLI の読み方に合わせて確かめる。
- `grade-result.schema.yaml` の `source_hashes` の `propertyNames` が、CLI が書く `authoring-standard`（`src/grade/targets.ts` の `AUTHORING_STANDARD_SOURCE_KEY`）を許す。CLI が書くほかのキーと schema の一覧が一致していることを、テストで確かめる。
- 写しの全件 schema 検査で、不適合が 0 件になる。
- schema の description（英語）も、許す形に合わせて直す。

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

indie の承認（2026-12-20）: prj-0001 の YAML の modeline を URL へ書き換えてよい。順番は、この項目を取り込む → 文書サイトを公開して /schemas/v1/ に schema が出る → prj-0001 の modeline を書き換える（オーケストレーターが行う）。公開の前に書き換えると URL に中身が無く、VS Code は読めない。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
