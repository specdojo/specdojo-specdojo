---
specdojo:
  id: prj-0001:pjr-c4ky-release-script-update-package
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-21T12:53:42Z"
  due_on: "2026-12-26"
---

# PJR-C4KY publish.mjs を流すだけで、@specdojo/update も含めて公開が進むようにする

## 1. 概要

リリースのスクリプトが @specdojo/update を扱わず、途中で利用者が別にタグ・公開・承認をして待つ必要がある。対象に加えて順番を守り、承認もスクリプトの中から呼ぶ。利用者の操作は 2FA だけにする

## 2. 入力

- indie の依頼（2026-12-21）: いつも途中で @specdojo/update を待って実行するようになっている。単純に mjs を実行するだけで進むようにしたい
- 原因: `cli:tools/release/publish.mjs` の `RELEASE_PACKAGES` に `@specdojo/update` が無い（0.19.0 で増えた package）。0.19.0（PJR-556R）と 0.19.1（PJR-ANGJ）では、specdojo の stage の承認の前に indie が別にタグを付けて公開した
- npm の承認は 2FA が要る。2FA を迂回する token では 401 になる（PJR-5KRY）。手元の npm は 11.12.1 で `stage` が無いため、`npx -y npm@^11.15.0` を使う
- `@specdojo/update` は 0.1.1 から Trusted Publishing で stage へ公開される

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
