---
specdojo:
  id: prj-0001:pjr-en3c-external-register-add-section
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: low
  owner: DEV
  registered_at: "2026-12-26T23:48:31Z"
  completed_at: "2026-12-27T01:21:37Z"
  conclusion: 別リポジトリの project への register add で --section を使えるようにし、起票と章の記入を 1 件の commit にした
  commit_type: feat
  commit_scope: register
---

# PJR-EN3C 別リポジトリの project への register add でも --section を使えるようにする

## 1. 概要

external_projects の project への register add は --section をエラーで拒む。--batch では章を渡せるため、--section も同じように渡せるようにし、起票と章の記入を 1 件の commit で済ませる

## 2. 入力

- 利用者の承認（2026-12-27）: 別リポジトリへの起票で --section を使えない制限の改善を起票する。優先度は低、担当は DEV、期限は未定
- きっかけ（2026-12-26）: prj-0002 から PJR-QFTZ を起票したとき、`--section` が `Cross-repository register add for external project prj-0001 does not support --section.` で止まり、起票と章の記入の commit が 2 件に分かれた
- 経緯: `--section` は PJR-5N1Q で足し、外部の project への起票では使えない（エラーにする）とした。使えなくした理由は個票に書かれていない
- 確認（0.20.0 の実装）: PJR-SS31 で直した外部の project への `--batch` は、YAML の `sections` を読み込んで相手の CLI に渡す（`src/register/external-project.ts`）
- 仕分け（2026-12-27、specdojo-orchestrator）: 理由: 完了条件がそろった小さな改善のため、そのまま着手する。次の版に間に合えば含める

## 3. 完了条件

- `external_projects` の project への `register add --commit` に `--section` と `--section-file` を付けると、起票と同時に章が埋まり、記帳の commit が 1 件で済む。
- `--section-file` の相対パスは、呼び出し元の cwd から解決する。
- 章名とファイルの数が合わない、ファイルが読めない、相手の template に無い章名である、のどれかの場合は、相手の登録簿に何も書かずにエラーで止まる。
- 相手の specdojo の版が章の受け渡しに対応していない場合は、必要な版を示して起票の前に止まる。
- `--from`・`--depends-on` の別名の置き換えと、`-m` の `{id}` の置き換えは、`--section` を付けないときと同じ結果になる。
- 単体テストで、委譲する内容の組み立てと、上のエラーの場合を確かめる。
- コマンドリファレンスと登録簿運用ガイドの「外部 project への `register add` では使えません」などの説明を、日本語版と英語版で直す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 型検査・lint・単体テストは、親の検証で確かめる。

## 4. 作業内容

| No  | 作業                                     | 担当 | 状態 | メモ                                                                         |
| --- | ---------------------------------------- | ---- | ---- | ---------------------------------------------------------------------------- |
| 1   | 章の渡し方を決めて実装する               | DEV  | done | `--batch` には変換せず、`--section` と絶対パスの `--section-file` で委譲する |
| 2   | 単体テストを足す                         | DEV  | done | 実際の CLI へ委譲する統合テストも 1 件足した                                 |
| 3   | コマンドリファレンスとガイドを日英で直す | DEV  | done | ガイドに「使えない」の記述は無く、必要な版の説明を足した                     |

## 5. 対応結果

### 5.1. 実施内容

- 渡し方: 相手の `register add` が 0.10.0 から持つ `--section` / `--section-file` をそのまま使う。`--batch` への変換は、必要な版が 0.12.0 に上がり、ほかの項目の渡し方も変わるため採らない。
- 呼び出し元の検査: 組の数・ファイルの読み取り・見出しは、相手の CLI を起動する前に確かめる。`--section-file` は呼び出し元の cwd から絶対パスにして渡す。
- 版の検査: 相手が 0.10.0 より古いときは、必要な版を示して起票の前に止まる。
- 章名の検査: 相手の template に無い章名は、相手の CLI が書き込みの前にエラーにし、その終了コードと出力を呼び出し元へ引き継ぐ。
- `--from`・`--depends-on`・`-m` の渡し方は変えていない。章の指定を除いた引数が、付けないときと同じになることを単体テストで確かめる。

### 5.2. 変更ファイル

- `cli:src/register/external-project.ts`
- `cli:tests/src/register/external-project.test.ts`
- `cli:tests/src/register/external-project.integration.test.ts`
- `cli:docs/ja/specdojo/references/command-reference-register.md`、`cli:docs/en/specdojo/references/command-reference-register.md`
- `cli:docs/ja/specdojo/guides/register-operation-guide.md`、`cli:docs/en/specdojo/guides/register-operation-guide.md`

### 5.3. CHANGELOG に書く事項

区分は「追加」。

- 別のリポジトリの project（`external_projects`）への `register add` でも `--section` / `--section-file` を使えるようにしました。起票と章の記入が 1 件の commit で済みます。相手のリポジトリには SpecDojo 0.10.0 以上が必要です（PJR-EN3C）。

### 5.4. 残課題

- 外部の project への単体の `register add` は、`--commit-type`・`--commit-scope`・`--target-path`・`--target-rulebook` を相手へ渡さず、エラーにもしない（この項目の前からの動作）。完了条件の外のため直していない。起票するかは利用者が決める。

## 6. 関連ドキュメント

- [[specdojo:command-reference-register|CLIコマンドリファレンス（register）]]
- [[specdojo:register-operation-guide|登録簿運用ガイド]]
