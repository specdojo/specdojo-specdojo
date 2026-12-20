---
specdojo:
  id: prj-0001:pjr-1eez-notice-modeline-false-positive
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: waiting
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-20T08:36:11Z"
  block_reason: "executor reported incomplete: 内容判定の実装途中。updater 対応とテスト・検証が未完了。"
  derived_from:
    - PJR-2SHA
---

# PJR-1EEZ modeline の移行のお知らせが、新しいリポジトリにも出る

## 1. 課題内容

init しただけで modeline がすでに URL のリポジトリにも yaml-modeline-schema-url-0-19 が出る。お知らせの条件にファイルの中身を見るものを足し、相対の modeline があるときだけ出す。

## 2. 入力

- - 0.19.1 の `npm pack` の確かめ（2026-12-20、オーケストレーター）で、新しく `init --yes --provider claude` しただけのリポジトリの `orchestrator brief` に、お知らせ `yaml-modeline-schema-url-0-19` が出た。init はすでに URL の modeline を書くため、移行の `--dry-run` は 0 件だった。
  - 原因: お知らせの条件が「`docs/specdojo/schemas/v1` が無い」かつ「`{base_path}/**/*.yaml` がある」だけで、modeline の中身を見ていない。お知らせの条件には、ファイルの中身を見るものが無い。
  - 0.19.1 の目玉の直しのため、リリースの前に直す（indie からリリースの準備を任されている、2026-12-20）。

## 3. 影響範囲

- 利用者: 0.19.1 を新しく入れた人の `orchestrator brief`・`doctor` に、することの無い移行のお知らせが出て、`notice apply` で中身の無い todo ができる。
- 直す範囲: `src/notice/`・`docs/specdojo/schemas/v1/notice.schema.yaml`・`templates/notices/yaml-modeline-schema-url-0-19.yaml`・そのテストと、お知らせの条件を説明する文書。

## 4. 対応方針

- 移行のお知らせの条件（`applies_when`）に、glob に合うファイルのうち、どれかの中身が正規表現に合うことを表す条件（例: `files_contain: { glob: <glob>, pattern: <正規表現> }`。名前と形は既存の条件に合わせて決めてよい）がある。`docs/specdojo/schemas/v1/notice.schema.yaml` と `src/notice/notice.ts` の両方で使え、symlink は辿らず、`node_modules`・`.git` と秘密のファイル（`.env`・`secrets/`）は読まない。
- お知らせ `yaml-modeline-schema-url-0-19`（`templates/notices/yaml-modeline-schema-url-0-19.yaml`）は、その条件で、先頭の modeline が `specdojo/schemas/v1/<name>.schema.yaml` を相対パスで指す YAML があるときだけ出る（`src/shared/schema-modeline.ts` の `rewriteSchemaModeline` が書き換える対象と同じ形）。
- 新しく `init --yes --provider claude` しただけのリポジトリ（modeline がすでに URL）では、`orchestrator brief`・`doctor`・`notice list` にこのお知らせが出ない。相対の modeline の YAML が 1 つでもあるリポジトリでは出る。この 2 つをテストで確かめる。
- 既存のお知らせと、新しい条件を使わないお知らせの判定は変わらない。
- コマンドリファレンスなど、お知らせの条件を説明している文書があれば、新しい条件を書き足す。
- 確かめは、足したテストと関係するテストを流す。typecheck・全体のテストは親の検証で通す。`CHANGELOG.md`・`package.json` と保護された設定は変えない。対応結果の「CHANGELOG に書く事項」に文案を書く（0.19.1 の modeline の移行の行に含める形でよい）。

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
