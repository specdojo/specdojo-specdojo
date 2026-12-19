---
specdojo:
  id: prj-0001:pjr-3ha8-docs-mirror-for-unreachable-domain
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  owner: BA
  registered_at: "2026-12-09T13:10:59Z"
  due_on: null
  derived_from:
    - PJR-S3PZ
---

# PJR-3HA8 docs.specdojo.org に届かない人のために別の URL でも文書を公開する

## 1. 概要

docs.specdojo.org に届かない人がいるため、同じ文書を github.io の URL でも公開する方法と、旧サイト（specdojo.github.io/specdojo/）の扱い（転送・複製・archive）を決めて実施する

## 2. 入力

- 利用者の要望（2026-12-09）: docs.specdojo.org にアクセスできない人もいるので、別の URL でも同じ内容を公開したい。旧サイトは残さなくてもよい
- specdojo-cli の Pages には独自ドメイン docs.specdojo.org を設定しているため、<https://specdojo.github.io/specdojo-cli/> は 301 で docs.specdojo.org へ転送される（2026-12-09 に確かめた）。同じリポジトリでは 2 つの URL に出せない
- 組織の Pages 用のリポジトリ specdojo/specdojo.github.io は未作成で、<https://specdojo.github.io/> は 404（2026-12-09）。作れば公開のパスが docs.specdojo.org と同じ / になり、同じ成果物をそのまま出せる
- 案 1: specdojo-cli の deploy.yml で 1 回組み立て、同じ成果物を specdojo.github.io の gh-pages へも送る（中身と時期が一致、deploy key を secret に置く）。案 2: specdojo.github.io の側の workflow が毎日 specdojo-cli の最新タグを取って組み立てる（鍵は不要、最大 1 日遅れ、workflow が 2 つ）。オーケストレーターの推奨は案 1
- 旧サイトの扱い: 旧リポジトリの Pages を止め、組織の Pages の 404 で /specdojo/ で始まるパスを外したパスへ移すと、古いリンクも github.io のまま開ける。旧サイトの転送のページだけを置く案の下書きは specdojo-specdojo の tmp/orchestrator/old-site-redirect/（git 管理外）にある
- 決めること: 案 1 と案 2、検索エンジンに docs.specdojo.org を正（canonical）と示すか、開発中の版（/next/）も出すか。オーケストレーターの推奨は canonical を付ける
- この項目の方針が決まるまで、旧リポジトリ specdojo/specdojo の archive（PJR-S3PZ の作業 11）は保留する。旧サイトは分割の前（16629f3c48）の文書を出し続ける

版の計画（indie、2026-12-19）: 0.19.0 には含めず 0.20.0 に回す。0.20.0 の期限が決まったら期限を入れる。

## 3. 完了条件

- _TODO_: 完了と判断できる具体的な条件を記載する。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
