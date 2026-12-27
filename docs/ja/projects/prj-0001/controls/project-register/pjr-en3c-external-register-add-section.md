---
specdojo:
  id: prj-0001:pjr-en3c-external-register-add-section
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: low
  owner: DEV
  registered_at: "2026-12-26T23:48:31Z"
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

| No  | 作業                                     | 担当 | 状態 | メモ                                             |
| --- | ---------------------------------------- | ---- | ---- | ------------------------------------------------ |
| 1   | 章の渡し方を決めて実装する               | DEV  | open | `--batch` で章を渡す処理を使えるか、先に確かめる |
| 2   | 単体テストを足す                         | DEV  | open | -                                                |
| 3   | コマンドリファレンスとガイドを日英で直す | DEV  | open | -                                                |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
