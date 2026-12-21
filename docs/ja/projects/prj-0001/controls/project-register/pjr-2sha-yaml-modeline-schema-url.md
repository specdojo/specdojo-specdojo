---
specdojo:
  id: prj-0001:pjr-2sha-yaml-modeline-schema-url
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-20T07:31:23Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-20T08:27:56Z"
  conclusion: 利用者の YAML の modeline を docs.specdojo.org の schema の URL にする生成・移行のコマンド・お知らせ・文書サイトでの schema の公開を足し、schema を今の CLI の書き方に合わせた。0.19.1 に含める。
---

# PJR-2SHA 利用者のリポジトリで YAML の modeline が schema を辿れない

## 1. 課題内容

型から作った YAML の modeline が、分ける前の置き場 docs/specdojo/schemas/v1/ を相対パスで指し、利用者のリポジトリでは VS Code が schema を読めない（prj-0001 で 1,902 件）。利用者側は docs.specdojo.org の URL を指すように直す

## 2. 入力

- indie が VS Code で pm-members.yaml を開くと schema を読み込めない警告が出た（2026-12-20）。
- 運用の決定（indie、2026-12-20）: 参照先を場所で分ける。cli のリポジトリは相対パス、利用者のリポジトリは docs.specdojo.org の URL。開発中に足したキーの画面の警告はリリースまで受け入れる。next の文書サイトには公開しない。リリースと文書サイトの公開を同時にする。

## 3. 影響範囲

| 観点         | 影響                                                      |
| ------------ | --------------------------------------------------------- |
| スコープ     | CLI の生成・移行処理、docs-lint、文書サイト、運用文書     |
| スケジュール | npm と stable サイトの同時公開に合わせる                  |
| コスト       | 外部サービスの利用・公開操作なし                          |
| 品質         | modeline の解決、移行の冪等性、オフライン検証を確認       |
| 関係者       | DEV、公開と実ファイル移行を担う利用者・オーケストレーター |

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

### 作業内容

| 作業                     | 状態 | 実績・残作業                                                                                                                |
| ------------------------ | ---- | --------------------------------------------------------------------------------------------------------------------------- |
| schema の公開            | done | stable のビルド終了処理で 52 ファイルを `schemas/v1/` に複写。全ファイルの一致と next の除外を確認                          |
| YAML の生成              | done | 共通処理を init・kata eject・schedule・grade・登録簿イベントへ適用。生成設定の schema 関連付けも URL 化。回帰テストを追加   |
| 移行のコマンドとお知らせ | done | `migrate-schema-modelines.js` と notice を追加。doctor の既存 notice 導線に接続                                             |
| prj-0001 の写しで移行    | done | YAML 2,675 件すべてを URL 化。差分は modeline だけ。再実行の変更は 0 件                                                     |
| 写しの全件 schema 検査   | done | 2,675 件すべて成功。不適合 0 件・schema 未解決 0 件。本文は変更していない                                                   |
| CLI と schema の整合     | done | `base_path` のリポジトリ指定と `source_hashes` の `authoring-standard` を許容。CLI の出力との整合を確認する回帰テストを追加 |
| 公開の手順と互換の約束   | done | npm と stable の同時公開、next での非公開、開発中の警告の扱いを記載                                                         |

### 実装と検証

cli の template・sample は開発中の schema を参照できるよう相対パスを維持し、利用者側に書く際に共通処理で URL に変換する。独自 schema の参照と YAML 本文は維持する。CLI と docs-lint は公開 URL を導入済みの同名 schema に対応付けるため、公開前でもネットワークに依存せず検査できる。`dct.schema.yaml` のルートの `base_path` に `[a-z0-9-]+:<path>` を許し、グループの `base_path`・成果物の `path` も既にこの形を許すことを確認して説明を更新した。`grade-result.schema.yaml` は `source_hashes` に `authoring-standard` を許す。いずれも制約の緩和であり、[[specdojo:schema-versioning-standard|Schema 版管理標準]] に従って `v1` の版を据え置いた。

移行コマンドはリポジトリを走査し、隣の CLI や過去の worktree を指す modeline も扱う。symlink・依存ディレクトリ・秘密情報の置き場は辿らない。実ファイルへの移行は行っていない。

`npm run lint:md`（cli）、文書サイトの typecheck、notice の schema 検査、project の catalog 検査は成功。型からの生成・移行・公開出力に加え、CLI のリポジトリパス変換結果と schema、grade が記録する全種の `source_hashes` キー（未知キーと不正な値の拒否を含む）の整合を確かめるテストを追加し、CLI の typecheck・TypeScript lint・unit / integration / docs テスト等は親 runner の検証に委ねる。ページ全体のサイトビルドは索引を再生成するため executor では実行せず、ビルド終了処理を直接実行して schema の出力を確認した。

3 回目の再開では、親の unit・docs 検証で失敗した grade 詳細ファイルのテストを修正した。CLI 内の `logs/grade-apply-criteria-test/criteria/` では `../../../docs/specdojo/schemas/v1/grade-done-criteria.schema.yaml` を期待し、schema のない利用者リポジトリを模した一時ディレクトリでは公開 URL を期待する。実装は変更せず、両ケースの再検証は親 runner に委ねる。

### 残作業・申し送り

再開後の全件検査は 2,675 件成功、不適合 0 件・schema 未解決 0 件。前回の 72 件（カタログ 22 件、grade 記録 50 件）は schema の遅れによるもので、今回の schema 修正で解消した。prj-0001 の実ファイルから新しく作った写しで移行し、差分が modeline だけであること、再実行の変更が 0 件であることを確認した。導入先を模した写しに今回の CLI を関連付け、docs-lint の modeline 検査を全件実行した。元データの YAML は変更していない。

公開と実ファイルへの移行は利用者・オーケストレーターが行う。npm と stable を同時公開した後に schema URL の取得を確認し、移行の `--dry-run` で対象を確認して承認後に適用する。result には全件検査の成功とこの公開・移行手順を記載する。CLI の unit / integration / docs テスト・型検査・lint は親 runner が実行する。

### CHANGELOG に書く事項

- Fixed: 利用者の YAML の schema modeline を docs.specdojo.org の URL にし、CLI の生成とオフライン検証に対応した。
- 移行の注意: `node node_modules/specdojo/dist/migrations/migrate-schema-modelines.js --dry-run` で対象を確認後、同コマンドから `--dry-run` を外して移行する。npm と文書サイトの stable は同じリリースで公開する。

indie の承認（2026-12-20）: prj-0001 の YAML の modeline を URL へ書き換えてよい。順番は、この項目を取り込む → 文書サイトを公開して /schemas/v1/ に schema が出る → prj-0001 の modeline を書き換える（オーケストレーターが行う）。公開の前に書き換えると URL に中身が無く、VS Code は読めない。

オーケストレーターの確かめ（2026-12-20）: 4 回目で親の検証が通った（3 回目の失敗は cli の中でのテストの期待の誤りで、実装は方針どおり cli の中では相対を書く）。ブランチを別の worktree で build し、prj-0001 で移行を --dry-run で流すと 2,741 件（prj-0001 の文書 2,675 件、.specdojo の 2 件、git 管理外の tmp/ の 64 件）が対象になり、たとえば grade の結果の ../specdojo-cli/... の相対の modeline が <https://docs.specdojo.org/schemas/v1/grade-result.schema.yaml> になった。schema の直し（dct の base_path が `<repo>:` を許す、grade-result の source_hashes が authoring-standard を許す）を差分で確かめ、移行した写しの全件検査が不適合 0 件であることを run の記録で確かめた。文書サイトは stable の版だけ schemas/v1 を出す。cli の develop に --no-ff で取り込んだ。気づいた点: 移行は git 管理外のフォルダ（tmp/ など）も書き換える。prj-0001 の modeline の書き換えは公開の後に行う（PJR-ANGJ の後続）。

## 6. 関連ドキュメント

- [[specdojo:command-reference|CLIコマンドリファレンス]]
- [[specdojo:schema-versioning-standard|Schema 版管理標準]]
- [[opr-docs-site-publishing|文書サイトの公開手順]]
