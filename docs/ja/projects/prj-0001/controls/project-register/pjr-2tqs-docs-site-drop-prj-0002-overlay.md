---
specdojo:
  id: prj-0001:pjr-2tqs-docs-site-drop-prj-0002-overlay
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
  registered_at: "2026-12-10T12:13:29Z"
  due_on: "2026-12-17"
  depends_on:
    - PJR-56GF
---

# PJR-2TQS docs.specdojo.org の next から prj-0002 の重ねを外し、project の入口を新しいサイトへ向ける

## 1. 概要

project の文書のサイト（PJR-56GF）の公開の後、docs.specdojo.org を製品の文書だけにする。cli の deploy.yml の next の組み立てから prj-0002 の文書と specdojo-lp を重ねる段と設定を書き換える段を外し、上のメニューのプロジェクトの入口と製品の文書の project への wikilink を projects.specdojo.org の描画されたページへ向ける

## 2. 入力

- 利用者の判断（2026-12-10）: docs.specdojo.org/next には prj-0002 を載せない。prj-0002 は project の文書のサイト（PJR-56GF）へ移す
- 今の作り: cli:.github/workflows/deploy.yml の Build the next site の段が、project/prj-0002/develop の文書と specdojo-lp の製品の文書を重ね、設定の projects に prj-0002 を足している（PJR-6XG2・PJR-FZQA）。wikilink と入口は `external_projects` の `source_url`（GitHub のページ）を使う
- deploy.yml は executor が変えられない保護された設定。変える文面の案を個票に書き、反映はオーケストレーターが利用者の承認のもとで行う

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
