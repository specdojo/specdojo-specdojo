---
specdojo:
  id: prj-0001:pjr-ergc-same-project-id-across-repos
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
  registered_at: "2026-12-13T05:43:14Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-13T10:57:10Z"
  conclusion: 起票元のリポジトリを origin_repository に残し、受信箱・--from・wikilink で別のリポジトリの同じ ID の project を区別できるようにした（cli develop fcf445c、0.18.0 に入れる）
  derived_from:
    - PJR-H9JD
    - PJR-5B42
  commit_type: fix
---

# PJR-ERGC 別のリポジトリに同じ ID の project があると、受信箱と参照で起票元を区別できない

## 1. 課題内容

別のリポジトリの prj-0001 から external_projects の別名で specdojo-specdojo の prj-0001 へ起票すると、origin_project が受け手と同じ ID のため記録されず受信箱に載らない。起票元の項目への --from・wikilink も受け手の項目として読まれる

## 2. 入力

- 2026-12-13 の確認（orchestrator がコードで確かめた）: cli:src/register/create-commands.ts は originProject が受け手の project ID と同じなら add event に `origin_project` を残さない。cli:src/register/inbox.ts の registerItemOriginProjects も受け手と同じ ID を起票元から外す。`derived_from` の `<project>`:PJR-XXXX も project ID だけで判定する
- 既存の設計の確認（2026-12-13）: PJR-5B42 は別名とローカルの project ID の重なりを設定の検証で止めるだけで、起票元と参照の区別は扱っていない。PJR-KGZY の同名 ID の曖昧さの拒否は repos で宣言したリポジトリの doc id が対象で、`external_projects` と手元の同じ名前の project は扱っていない。PJR-H9JD の `origin_project` は project ID だけを持つ
- 利用者の要望（2026-12-13、indie）: 受信箱と参照（--from・`derived_from`・wikilink）でも、2 つの prj-0001 を区別したい。区別の仕方（起票元のリポジトリの識別を記録するなど）は設計で決めてよい
- 実例（2026-12-13）: coderdojo-lessons-specdojo の prj-0001 から起票された PJR-TDCD は受信箱に載らず、起票元は --from を使えないため入力に書かれていた

## 3. 影響範囲

| 観点         | 影響                                                                                                        |
| ------------ | ----------------------------------------------------------------------------------------------------------- |
| スコープ     | cli の register（起票・受信箱・`--from` の受け渡し）、register event の schema、文書サイトの wikilink、文書 |
| スケジュール | 期限内（2026-12-13 に対応）                                                                                 |
| コスト       | 追加の依存なし。外部への起票ごとに相手の CLI の help を 1 回引く                                            |
| 品質         | 今までの記録（`origin_repository` の無いもの）の読み方は変えない。結合テストで 2 つの prj-0001 を確かめた   |
| 関係者       | 同じ ID の project を持つ別のリポジトリから起票する利用者（coderdojo-lessons-specdojo など）                |

## 4. 対応方針

| 項目     | 内容                                                                                                                                                                          |
| -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 原因     | 起票元（`origin_project`）と参照（`--from`・`derived_from`・wikilink）が project ID だけで項目と文書を指すため、別のリポジトリにある同じ ID の project を受け手と区別できない |
| 対応策   | 起票元と参照に、リポジトリの識別を足す。形と名前は executor が設計で決め、理由を個票の対応結果に書く                                                                          |
| 依存事項 | なし                                                                                                                                                                          |
| 完了条件 | 次の「完了条件」の一覧のとおり                                                                                                                                                |

完了条件:

- 起票元のリポジトリの識別を add event に残し、受け手と同じ ID の project を持つ別のリポジトリから来た項目も、受信箱（`generated/pjr-inbox.md`）に載る。
- `--from` と `derived_from` で、外部の同じ ID の project の項目を、受け手の項目と区別して記録・表示できる。
- wikilink で、外部の同じ ID の project の文書を区別して引ける。引けない場合は曖昧として警告する。
- 今の起票の記録（リポジトリの識別の無いもの）は、今までどおり読める。
- 2 つの一時のリポジトリの両方に prj-0001 を置いた結合テストで、上を確かめる。
- 文書: 登録簿運用ガイドの別リポジトリへの起票・受信箱の節と、設定リファレンスの `external_projects` を新しい形に合わせる。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 親の検証で `typecheck`・`lint-ts`・`test-unit`・`test-integration`（cli）と文書の検査が通る。

## 5. 対応結果

### 5.1. 設計の判断

- リポジトリの識別: 起票元のリポジトリの名前（主の作業ツリーのディレクトリ名。使えない文字は `-`）を、add event の新しい項目 `origin_repository` に `origin_project` と組で残す。新しい設定のキーは足さない。受け手は、自分の `external_projects` の別名のうち、`path` のディレクトリ名と `project_id` が一致するものへ引いて起票元を表示する。リモートの URL は持たないリポジトリがあり、ディレクトリ名が利用者の呼び方（coderdojo-lessons-specdojo など）に合うため、この形にした。
- 参照の形: `--from`・`derived_from` の外部の同じ ID の項目は、新しい書式を足さず、受け手の `external_projects` の別名で `<別名>:PJR-XXXX` と書く。受け手の検証（`derived_from` の相手の git の参照の読み取り）は、別名による引き当てを前からできるためである。送り手は、自分の項目への `<project-id>:PJR-XXXX` を、相手の設定から引いた別名へ書き換えて渡す。別名が無いときは、相手の項目と取り違えるため起票前に止める。
- wikilink: 別名で修飾した `[[<別名>:<id>]]` で外部の文書を引けるようにした。手元と外部の両方にある project 修飾の id は手元へリンクし、曖昧として警告する。手元に無い id は今までどおり外部へリンクする。
- 版の確認: 相手が `--origin-repository` を持つかを、版の番号ではなく相手の `register add --help` で確かめる。次の版の番号はまだ決まっていないためである。持たない相手には警告して渡さない。

### 5.2. 実施内容

- cli:src/register/events.ts: add event の `origin_repository`（`origin_project` と組のときだけ）の記録と検証、`registerOriginRepositoryName` を足した。
- cli:docs/specdojo/schemas/v1/register-events.schema.yaml: `origin_repository` と、`origin_project` を伴う制約を足した。
- cli:src/register/create-commands.ts: `register add --origin-repository <name>` を足した。`origin_repository` があれば、受け手と同じ ID の `origin_project` も残す。`--origin-project` の無い指定は拒否する。
- cli:src/register/cross-project.ts: 外部の project への起票では、相手が同じ ID でも起票元を返すようにした。
- cli:src/register/external-project.ts: 相手が別のリポジトリなら `--origin-repository` を渡し、`--from`・`--depends-on`（`--batch` を含む）の呼び出し元の同じ ID の project への参照を相手の別名へ書き換える。同じリポジトリ（`path: "."`）への同じ project の起票は、今までどおり起票元を残さない。
- cli:src/register/inbox.ts: `origin_repository` のある起票を受信箱に載せ、起票元を受け手の別名か `<project-id>@<repository>` で表示する。
- cli:packages/docs-site/.vitepress/external-links.ts・config.mts: 別名の wikilink の解決と、曖昧な wikilink の警告を足した。
- 文書: 登録簿運用ガイド（別リポジトリへの起票・受信箱）、設定リファレンス（`external_projects`・リポジトリをまたぐ wikilink）、コマンドリファレンス（`--origin-repository`・受信箱）を新しい形に合わせた。
- テスト: cli:tests/src/register/inbox.test.ts、cli:tests/packages/docs-site/external-links.test.ts に単体テストを足した。cli:tests/src/register/same-project-id-across-repos.integration.test.ts で、2 つの一時のリポジトリの両方に prj-0001 を置いて確かめる。確かめる内容は、起票元の記録、`--from` の書き換え、受信箱の表示、記録の無い古い起票を受信箱に載せないこと、相手に別名が無い場合の停止。

### 5.3. 確認結果

- executor の手元で、cli の次のテストを個別に流して通った: `tests/src/register` の単体テスト（31 ファイル）、cli:tests/packages/docs-site/external-links.test.ts・project-nav.test.ts、結合テストの same-project-id-across-repos・external-project・derivation-external。
- 変更した文書は prettier と markdownlint を通した。
- `typecheck`・`lint-ts`・`test-unit`・`test-integration`（cli）と文書の検査は、親の検証で確かめる。

### 5.4. CHANGELOG に書く事項

区分は「不具合修正」とする。行の文案:

- 別のリポジトリにある同じ ID の project から `external_projects` の別名で起票した項目を、受け手の項目と区別できるようにしました。`register add` は起票元のリポジトリの名前を add event の `origin_repository` に残し、受け手の受信箱（`generated/pjr-inbox.md`）に載せます。起票元は受け手の `external_projects` の別名か、`<project-id>@<repository>` で表示します。呼び出し元の項目への `--from <project-id>:PJR-XXXX` は、相手の `external_projects` で呼び出し元を指す別名へ置き換えて渡します。別名が無いときは起票前に止まります。文書サイトの wikilink は `[[<別名>:<id>]]` で相手の文書を引けます。手元と相手の両方にある project 修飾の id には曖昧の警告を出します。`origin_repository` の無い今までの記録は、従来どおり読めます。相手の CLI が `--origin-repository` を持たない版のときは、警告して渡しません（PJR-ERGC）。

### 5.5. 再発防止策

- 起票元と参照を project ID だけで扱わない。別のリポジトリにある同じ ID の project を、結合テスト（same-project-id-across-repos）で確かめ続ける。

### 5.6. 申し送り

- `origin_repository` を schema で受け付けるのは、この変更を含む版から。古い CLI のコードは知らない項目を拒まないため、event を読むことはできる。ただし古い版の `register-events.schema.yaml`（`additionalProperties: false`）で event を検査すると、この項目は拒否される。リリースの際は、CHANGELOG に「受け手の全 clone の CLI をそろえる」旨の移行の注意を足すかを判断する（0.17.0 の `origin_project` と同じ扱い）。
- 実例の PJR-TDCD（coderdojo-lessons-specdojo から起票済み）は記録を持たないため、受信箱に載らないまま残る。遡って直すかは利用者が判断する。

- オーケストレーターの確認（2026-12-13）: 親の検証（cli の typecheck・lint-ts・test-unit・test-integration、project の文書の検査）がすべて通り、結合テスト same-project-id-across-repos（2 つの一時のリポジトリの両方に prj-0001）が選ばれて通ったことを parent-validation-metrics で確かめた。起票元の記録・`--from` の書き換え・受信箱の表示・記録の無い古い起票の扱いはこのテストと inbox.test.ts、wikilink の区別と曖昧の警告は external-links.test.ts にある。CHANGELOG は変えず、5.4 の文案をリリースのときに使う。cli の develop へ --no-ff で取り込んだ（fcf445c）。TDCD を遡って直すかは利用者の判断として残す。

## 6. 関連ドキュメント

- [[specdojo:register-operation-guide|登録簿運用ガイド]]: 別リポジトリへの起票と受信箱の節を更新した。
- [[specdojo:specdojo-config-reference|設定リファレンス]]: `external_projects` とリポジトリをまたぐ wikilink を更新した。
- [[specdojo:command-reference|コマンドリファレンス]]: `--origin-repository` と受信箱の説明を更新した。
- PJR-H9JD（受信箱）、PJR-5B42（別名とローカルの project ID の重なり）、PJR-KGZY（同名 ID の曖昧さの拒否）: 本件の前提。
