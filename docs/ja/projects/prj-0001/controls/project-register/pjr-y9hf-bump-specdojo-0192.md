---
specdojo:
  id: prj-0001:pjr-y9hf-bump-specdojo-0192
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: DEV
  registered_at: "2026-12-22T23:19:59Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-23T12:26:57Z"
  conclusion: specdojo 0.19.2・docs-lint 0.8.0・docs-site 0.12.2 に上げ、配布ファイルも 0.19.2 にそろえた。
  derived_from:
    - PJR-NFEK
---

# PJR-Y9HF specdojo-specdojo の specdojo・docs-lint・docs-site を 0.19.2 の版に上げる

## 1. 概要

公開した specdojo 0.19.2・@specdojo/docs-lint 0.8.0・@specdojo/docs-site 0.12.2 を specdojo-specdojo に入れ、配布ファイルの差分も確かめる

## 2. 入力

- 2026-12-23 に indie が、版上げ・配布ファイルの扱い・develop への取り込みを承認し、期限を 12/31 とした

## 3. 完了条件

- `package.json` と `package-lock.json` で、`specdojo` が 0.19.2、`@specdojo/docs-lint` が 0.8.0、`@specdojo/docs-site` が 0.12.2 に解決する。
- `npx specdojo --version` が 0.19.2 を返す。
- `npx specdojo update --files-only` で配布ファイルの差分を確かめ、未編集の写しは新しい版に更新し、編集済みの写しは残すか取り込むかを 1 件ずつ対応結果に書いている。保護された設定の変更は、indie の承認を得てから反映する。
- `npm run lint:md`、`npx specdojo exec validate --project prj-0001`、文書サイトのビルドが通る。docs-lint 0.8.0 で新しく出た指摘は、直すか、理由を書いて残している。
- `package.json` は保護された設定のため、orchestrator が feature ブランチで直し、indie の承認を得て develop に取り込む。

## 4. 作業内容

| No  | 作業                                        | 担当               | 状態 | メモ                     |
| --- | ------------------------------------------- | ------------------ | ---- | ------------------------ |
| 1   | 版を上げて検査し、develop に取り込む        | オーケストレーター | done | -                        |
| 2   | 配布ファイルの差分を 1 件ずつ決めて反映する | オーケストレーター | done | 2 つは更新、1 つは残した |

## 5. 対応結果

- 版: `package.json` と `package-lock.json` を specdojo 0.19.2、`@specdojo/docs-lint` 0.8.0、`@specdojo/docs-site` 0.12.2 に上げ、2026-12-23 に develop に取り込んだ。`npx specdojo --version` は 0.19.2 を返す。
- 配布ファイル（indie が 1 件ずつ承認した）:
  - `tools/specdojo-pre-commit.mjs`: 未編集の写しだったので、新しい版に更新した。commit 前の検査に docs-lint の独自の規則が加わる。
  - `.devcontainer/kill-stale-vscode.sh`: 編集済みの写しだったが、新しい版に置き換えた。実行中のターミナルと agent の CLI を守る直し（PJR-AP49）が入る。
  - `.devcontainer/devcontainer.json`: 独自の構成のため残した。理由は `.specdojo/distributed-files.json` に記録した。
- 検査: `npm run lint:md`・`npm run lint:fm`・`npx specdojo exec validate --project prj-0001`・`npx specdojo build`・公開用の手順と同じ設定での文書サイトのビルドが通った。docs-lint 0.8.0 で新しく出た指摘は無い。
- 残り: 無し。push は別に承認を得て行う。

## 6. 関連ドキュメント

- 0.19.2 のリリースの項目は [[prj-0001:pjr-nfek-release-v0-19-2]]
