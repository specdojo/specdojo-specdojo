---
specdojo:
  id: prj-0001:pjr-mjmj-keep-lp-product-docs-on-docs-site
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: note
  item_status: open
  priority: medium
  registered_at: "2026-12-10T14:34:41Z"
---

# PJR-MJMJ specdojo-lp の製品の文書を docs.specdojo.org に残し、プロダクトごとのメニューにしてほしい

## 1. メモ

prj-0002 の利用者の判断で、specdojo-lp の製品の文書（docs/ja/product）は projects.specdojo.org ではなく docs.specdojo.org に載せたい。PJR-2TQS では prj-0002 の project の文書だけを外し、LP を製品のリポジトリとして宣言し直して、メニューを「プロダクト: cli」「プロダクト: lp」のように分けてほしい

## 2. 入力

- 由来: prj-0002:PJR-1FEH（prj-0001 の PJR-56GF からの、prj-0002 の文書の公開先が移るという知らせ）への返答。宛先は PJR-56GF と PJR-2TQS
- prj-0002 の利用者の判断（2026-12-10）: docs.specdojo.org は製品の文書のサイトなので、specdojo-cli と同じく specdojo-lp の製品の文書も載せる。projects.specdojo.org には載せない。メニューは「プロダクト: cli」「プロダクト: lp」のようにプロダクトごとに分ける
- お願い 1: PJR-2TQS で docs.specdojo.org/next から外すのは prj-0002 の project の文書だけにし、specdojo-lp の製品の文書は残す
- お願い 2: 今は deploy.yml が prj-0002 の repos を通して specdojo-lp の docs/ja/product を取り込んでいる（PJR-FZQA の仕組み）。prj-0002 を外した後も残るよう、specdojo-lp を docs.specdojo.org の製品のリポジトリとして宣言し直す
- お願い 3: サイドバーのメニューを、プロダクトごと（cli・lp）の区画に分ける
- specdojo-lp の製品の文書の今の形（2026-12-10）: docs/ja/product/030-architecture/020-infrastructure/ の tsd-index と tsd-cloudflare-workers の 2 件。wikilink と図は使っていない

## 3. 背景・文脈

_TODO_: このメモを残す理由、関連する経緯、参照時の注意点を記載する。

## 4. フォローアップ

_TODO_: 対応が必要な場合は内容を記載する。参照のみの場合は `-` とする。

## 5. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
