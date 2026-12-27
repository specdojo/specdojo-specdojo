---
specdojo:
  id: prj-0001:pjr-9212-external-add-dropped-options
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-27T02:14:55Z"
  due_on: "2026-12-29"
  completed_at: "2026-12-27T02:50:22Z"
  conclusion: 別リポジトリの project への起票で、commit の種別・範囲と、成果物のパス・rulebook の指定を相手へ渡すようにした
  commit_type: fix
---

# PJR-9212 別リポジトリの project への起票で、指定が黙って捨てられる不具合を直す

## 1. 概要

別リポジトリの project への単体の register add で、受け取った指定の一部が黙って捨てられる。相手へ渡すか、渡せないときはエラーで止める。

## 2. 入力

- PJR-EN3C の残課題で見つかった。利用者が 2026-12-27 に起票と対応を承認した

## 3. 完了条件

- `external_projects` の project への単体の `register add` で、`--commit-type`・`--commit-scope`・`--target-path`・`--target-rulebook` を付けると、相手の個票に入る。相手の CLI の検査で落ちたときは、相手の登録簿に何も書かず、その理由と終了コードを返す。
- 相手の版が、付けられた指定に対応していない場合は、必要な版を示して起票の前に止まる。必要な版は、変更履歴と実装の履歴で確かめて決める。
- `register add` のほかの全ての指定を調べ、外部の project への起票で「渡す・エラーにする・意味が無い」のどれかを一覧にして対応結果に書く。黙って捨てられる指定を残さない。今後に指定を足したとき、扱いを決め忘れるとテストで落ちる。
- `--batch` と、同じリポジトリの別の project への起票の動きは変えない。
- 上の場合分けのテストがある。コマンドリファレンスなど、外部の project への起票の説明を日英で合わせる。
- 変更履歴のファイル・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 英語版も同じ内容に直し、翻訳元のハッシュを更新する。`index stale-translations --strict` を流し、古い翻訳が 0 件であることを確かめる。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                 | 担当 | 状態 | メモ                                                                 |
| --- | ------------------------------------ | ---- | ---- | -------------------------------------------------------------------- |
| 1   | 指摘の場所を読み、今の動きを確かめる | DEV  | done | 4 つの指定のほか、`--origin-repository` にも黙って消える場合があった |
| 2   | 直してテストを足す                   | DEV  | done | 実際の CLI へ委譲する統合テストも足した                              |
| 3   | 検証し、対応結果にまとめる           | DEV  | done | 全件のテストと lint は親の検証で確かめる                             |

## 5. 対応結果

### 5.1. 実施内容

- `--commit-type`・`--commit-scope`・`--target-path`・`--target-rulebook` を相手の CLI へ渡す。値は相手の CLI が書き込みの前に検査し、落ちたときはその出力と終了コードを引き継ぐ。
- 相手の版が足りないときは、足りない指定をすべて挙げ、必要な版を示して起票の前に止まる。
- `--origin-repository` が黙って消える場合を 2 つ直した。`--origin-project` を決められないときはエラーにし、別名が同じリポジトリを指すときは `--origin-project` と組で渡す。どちらも、委譲しない `register add` と同じ扱いである。
- 必要な版は次のとおり決めた。変更履歴の記載と、npm で公開済みの版の `dist/register/create-commands.js` に指定があるかを照らした。cli の Git 履歴は、承認が要る操作のため見ていない。

| 指定                                 | 必要な版 | 変更履歴         | 公開済みの実装             |
| ------------------------------------ | -------- | ---------------- | -------------------------- |
| `--target-path`・`--target-rulebook` | 0.4.7    | 0.4.7 (PJR-6WQY) | 0.4.6 に無く、0.4.7 にある |
| `--commit-type`・`--commit-scope`    | 0.6.0    | 0.6.0 (PJR-TC62) | 0.5.0 に無く、0.6.0 にある |

### 5.2. 全ての指定の扱い

外部の project への単体の `register add` での扱い。「意味が無い」に当たる指定は無い。

| 指定                                                                                                                         | 扱い                                                                                                            |
| ---------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `--type`・`--title`                                                                                                          | 渡す。無ければエラー                                                                                            |
| `--description`・`--priority`・`--difficulty`・`--status`・`--owner`・`--registered`・`--due`・`--completed`・`--conclusion` | 渡す                                                                                                            |
| `--track`・`--domain`・`--start-on`・`--input`・`--approach`・`--target`・`--id`・`--topic`・`--by`・`--reason`              | 渡す                                                                                                            |
| `--force`・`--dry-run`                                                                                                       | 渡す                                                                                                            |
| `--target-path`・`--target-rulebook`・`--commit-type`・`--commit-scope`                                                      | 渡す。相手の版が足りなければエラー（この項目で直した）                                                          |
| `--source`・`--section`・`--section-file`                                                                                    | 渡す。相手の版が足りなければエラー                                                                              |
| `--from`・`--depends-on`                                                                                                     | 参照の別名を置き換えて渡す。置き換えられなければエラー                                                          |
| `--project`                                                                                                                  | 相手の実 project ID に置き換えて渡す                                                                            |
| `--commit`                                                                                                                   | 渡す。無ければエラー                                                                                            |
| `--message`                                                                                                                  | 渡す。空白だけの値は除く                                                                                        |
| `--origin-project`                                                                                                           | 渡す。相手が 0.17.0 より古ければ警告して外す。同じリポジトリの同じ project なら、委譲しない起票と同じく残さない |
| `--origin-repository`                                                                                                        | 渡す。`--origin-project` を決められなければエラー（この項目で直した）。相手が知らなければ警告して外す           |
| `--allow-owner-mismatch`                                                                                                     | 渡す。相手が知らなければ警告して外す                                                                            |
| `--batch`                                                                                                                    | 今までどおり。項目の指定との併用はエラー                                                                        |

扱いの決め忘れは、単体テストで見つける。実際の `register add` の指定の一覧とテストの表を突き合わせ、指定ごとに相手へ渡る引数を確かめる。

### 5.3. 変更ファイル

- `cli:src/register/external-project.ts`
- `cli:src/register/create-commands.ts`（注記だけ）
- `cli:tests/src/register/external-project.test.ts`、`cli:tests/src/register/external-project.integration.test.ts`
- `cli:docs/ja/specdojo/references/command-reference-register.md`、`cli:docs/en/specdojo/references/command-reference-register.md`
- `cli:docs/ja/specdojo/guides/register-operation-guide.md`、`cli:docs/en/specdojo/guides/register-operation-guide.md`

### 5.4. 迷った点

- 警告して外す指定（`--origin-project`・`--origin-repository`・`--allow-owner-mismatch`）は、エラーに変えなかった。黙って捨ててはおらず、古い相手への起票を続けるための既存の動作だからである。
- `--track`・`--depends-on`・`--input` なども 0.4.2 より後に入ったが、版の検査は足していない。知らない指定は相手の CLI が書き込みの前にエラーにするため、黙って捨てられない。
- `--batch` の動きを変えないため、`--origin-repository` の直しは単体の起票だけに当てた。

### 5.5. CHANGELOG に書く事項

区分は「修正」。

- 別のリポジトリの project（`external_projects`）への `register add` で、`--commit-type`・`--commit-scope`・`--target-path`・`--target-rulebook` が黙って捨てられる不具合を直しました。相手の個票に入ります。相手のリポジトリには、`--target-path`・`--target-rulebook` は SpecDojo 0.4.7 以上、`--commit-type`・`--commit-scope` は 0.6.0 以上が必要で、古い場合は起票の前に止まります。明示した `--origin-repository` が渡らない場合があったのも直しました（PJR-9212）。

### 5.6. 残課題

なし。

## 6. 関連ドキュメント

- [[prj-0001:pjr-en3c-external-register-add-section|PJR-EN3C]]
- [[specdojo:command-reference-register|CLIコマンドリファレンス（register）]]
- [[specdojo:register-operation-guide|登録簿運用ガイド]]
