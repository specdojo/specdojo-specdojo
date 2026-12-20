---
specdojo:
  id: prj-0001:pjr-1eez-notice-modeline-false-positive
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-20T08:36:11Z"
  completed_at: "2026-12-20T09:06:01Z"
  conclusion: お知らせの条件に files_contain を足し、modeline の移行のお知らせを相対の modeline があるときだけ出すようにした。0.19.1 に含め、@specdojo/update 0.1.1 も出す。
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

`files_contain: { glob, pattern }` を CLI・updater・schema に追加した。glob に合う通常ファイルの内容を JavaScript 正規表現（`u` フラグ）で判定し、symlink・`node_modules`・`.git`・`secrets/`・`.env`・`.env.*` は走査から除く。updater の型と条件検証も対応し、不正な正規表現は定義の読み込みで拒否する。

| 作業                                 | 状態 | 実績                                                                                                                                                            |
| ------------------------------------ | ---- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 条件・移行のお知らせ・説明文書の修正 | done | 先頭コメント内に相対 modeline がある場合だけ対象にする。既存の条件は維持。                                                                                      |
| 回帰テストの追加                     | done | 新規 init と相対 modeline 追加後の brief・doctor のチェック・notice list、両実装の glob・内容判定、秘密パス・symlink の読み取り除外、正規表現の入力検証を追加。 |
| 整形と sandbox 内の検証              | done | Prettier、schema 検証、Node による実動確認を実施。全体の型検査・単体テスト・結合テスト・文書検査は親 runner が実行する。                                        |

実動確認では `init --yes --provider claude` の URL modeline を確認し、相対 modeline を追加する前はお知らせが表示されず、追加後は brief・doctor のチェック・notice list と updater の判定で対象になることを確認した。秘密パスと symlink の除外も確認した。`packages/update/package.json` の版、`CHANGELOG.md`、登録簿の状態、result は変更していない。

CHANGELOG に書く事項: 相対 modeline が残る場合に限り移行のお知らせを表示する。

オーケストレーターの確かめ（2026-12-20）: cli の develop に --no-ff で取り込み、別の worktree で build した版で、0.19.1 の tarball で init しただけの空のリポジトリでは notice list が「No migration notices apply.」、相対の modeline が残る specdojo-specdojo では yaml-modeline-schema-url-0-19 が applies と出ることを確かめた。@specdojo/update も同じ条件を読めるようにしたため、0.19.1 より先に @specdojo/update 0.1.1 を公開する（PJR-ANGJ）。

## 6. 関連ドキュメント

- [[specdojo:command-reference-setup|CLIコマンドリファレンス（導入と設定）]]
- [[specdojo:schema-versioning-standard|Schema Versioning Standard]]
