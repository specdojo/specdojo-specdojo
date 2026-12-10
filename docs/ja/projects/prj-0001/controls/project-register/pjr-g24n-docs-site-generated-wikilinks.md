---
specdojo:
  id: prj-0001:pjr-g24n-docs-site-generated-wikilinks
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-09T22:27:50Z"
  due_on: "2026-12-17"
  block_reason: "executor reported incomplete: deploy.yml の編集が権限設定で拒否され未反映。版の決定・手元の生成確認・個票の対応結果（段の YAML 案つき）までは完了。"
  derived_from:
    - PJR-S3PZ
---

# PJR-G24N 文書サイトのビルドで project の生成物への wikilink を解決する

## 1. 概要

specdojo-cli の deploy.yml は specdojo-specdojo を clone するだけで生成物を作らないため、git の管理外の generated の文書（pjr-index・pm-decision-log・pm-risk-register・pm-roles など）と成果物カタログの YAML の表示のページへの wikilink 32 件が解決されずに公開される。clone の中で生成物を作ってからサイトを組み立てる

## 2. 入力

- 2026-12-10 の deploy（cli の run 48417994004、deploy.yml の直し 1bbacf2 の後）で、prj-0001 への unresolved wikilink は stable・next とも 170・184 件から 32 件に減った。残りは generated の生成物 20 件（pm-decision-log 6・pjr-index 6・pm-risk-register 4・pm-roles 2・pm-issue-log 2 など）と `dct-*.yaml` の 12 件（dct-operations・dct-non-functional-requirements・dct-business-model-bps・dct-architecture など）
- 原因: `docs/**/generated/*` は specdojo-specdojo の .gitignore で除外され、clone には無い
- 直し方の案: deploy.yml で specdojo-specdojo の clone に依存を入れ（npm ci）、specdojo build などで生成物を作ってから stable・next を組み立てる。deploy の時間が数分延びることは利用者が了承した

## 3. 完了条件

- `cli:.github/workflows/deploy.yml` で、取り出した specdojo-specdojo（prj-0001）と prj-0002 の文書に、git の管理外の生成物（`generated/` の下の登録簿の一覧・決定の記録・リスクの記録・名簿など、成果物カタログの YAML の表示のページ）を作ってから、stable・next のサイトを組み立てる。生成に使う specdojo の版（project リポジトリに導入した版か、組み立てる側の cli か）と理由を、workflow の注記と個票の対応結果に書く。
- 生成は取り出した clone の中だけで行い、commit・push しない。生成に失敗した場合は、理由が分かる形で deploy を止める。
- 2026-12-10 の deploy（cli の run 48420217430）で残った 32 件（`prj-0001:pm-decision-log`・`pjr-index`・`pm-risk-register`・`pm-roles`・`pm-issue-log`・`dct-operations`・`dct-non-functional-requirements`・`dct-business-model-bps`・`dct-architecture`）が、生成物を作った後の手元のビルドで解決されることを確かめ、確かめ方と結果を対応結果に書く。
- deploy の時間の増え方の見込みを対応結果に書く。
- 親の検証（cli）と、workflow の文法の検査（actionlint があればそれ、無ければ YAML の構文）が通る。公開した後の確かめは、オーケストレーターが `site/next` の deploy で行う。

## 4. 作業内容

| No  | 作業                                                           | 担当                  | 状態 | メモ                           |
| --- | -------------------------------------------------------------- | --------------------- | ---- | ------------------------------ |
| 1   | 生成物を作る段を deploy.yml に足し、使う版を決める             | executor              | open | -                              |
| 2   | 手元で clone から生成物を作り、32 件が解決されることを確かめる | executor              | open | -                              |
| 3   | cli の develop へ取り込み、`site/next` の deploy で確かめる    | specdojo-orchestrator | open | `site/next` の push は承認の後 |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
