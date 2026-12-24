---
specdojo:
  id: prj-0001:pjr-5t5a-bump-specdojo-0200
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: DEV
  registered_at: "2026-12-24T11:34:54Z"
  completed_at: "2026-12-24T11:53:51Z"
  conclusion: specdojo 0.20.0・docs-lint 0.9.0・docs-site 0.13.0 と配布の写しを取り込んだ
  derived_from:
    - PJR-RZN9
---

# PJR-5T5A specdojo-specdojo の依存を 0.20.0 の版に上げる

## 1. 概要

公開した 0.20.0 の specdojo・docs-lint・docs-site と、配布の写しをこのリポジトリに取り込む

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

## 3. 完了条件

- `package.json` と lock の `specdojo` が 0.20.0、`@specdojo/docs-lint` が 0.9.0、`@specdojo/docs-site` が 0.13.0 になっている。
- `npx specdojo update --files-only` の差分を読み、未編集の写し（オーケストレーターの本文・skill など）を取り込んでいる。このリポジトリに合わせて変えた写しは、残すか合わせるかを 1 件ずつ決めて理由を書く。
- `npx specdojo doctor`・`npm run lint:md`・`npx specdojo exec validate --project prj-0001`・文書サイトの組み立てが通る。
- `package.json` と配布の写しは保護された設定なので、差分を示して indie の承認を得てから、feature ブランチで反映する。

## 4. 作業内容

| No  | 作業                                   | 担当         | 状態 | メモ                                         |
| --- | -------------------------------------- | ------------ | ---- | -------------------------------------------- |
| 1   | 版を上げ、配布の写しの差分をまとめる   | orchestrator | done | feature ブランチの worktree で行う           |
| 2   | 検査を流し、indie の承認を得て取り込む | orchestrator | done | 取り込んだ後にオーケストレーターを起動し直す |

## 5. 対応結果

### 実施内容（2026-12-24）

- 版を specdojo 0.20.0、docs-lint 0.9.0、docs-site 0.13.0 に上げ、未編集の配布の写し 23 件と `.specdojo/host/devcontainer-tmux.sh`（違いはコメントだけ）を取り込んだ。
- indie の承認を得て、`905a350af` を `project/prj-0001/develop` へ取り込んだ（`3ab3baaa3`）。
- `.devcontainer/devcontainer.json` は、独自の構成のため残すという 2026-12-23 の indie の決定に従い、変えていない。`doctor` は配布元が変わったことを知らせ続けるため、次に `update --files-only` を端末で流すときに、残す理由を記録し直す。

### 検証結果

- `lint:md`・`lint:fm`・`exec validate`・文書サイトの組み立て（projects の範囲）が通った。`doctor` で足りない前提は無い。
- `npm audit` の指摘は 18 件（critical 1 件は vitepress の `vite`）で、上げる前と同じである。

### 訂正（2026-12-24）

「`doctor` は配布元が変わったことを知らせ続ける」と書いたのは誤りである。取り込んだ後の本体の `develop` では、`doctor` も `update --files-only` も差分を示さない。0.19.2 から 0.20.0 の間で、`devcontainer.json` の雛形と、その中身を作るコードの違いは見つからなかった。通知は確認用の worktree だけで出たもので、フォルダの名前が違うためと考えられる（未確認）。残す理由の記録し直しは要らない。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
