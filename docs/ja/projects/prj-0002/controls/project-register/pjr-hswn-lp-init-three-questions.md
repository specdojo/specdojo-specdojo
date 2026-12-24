---
specdojo:
  id: prj-0002:pjr-hswn-lp-init-three-questions
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-24T13:04:25Z"
  due_on: "2026-12-31"
---

# PJR-HSWN LP の対話式 init の説明を 0.20.0 の 3 問に直す

## 1. 概要

公開中の LP は、対話式 init が provider とニックネームの 2 問だけを聞くと書いている。0.20.0 では言語を加えた 3 問になったため、説明を直して公開する

## 2. 入力

- 2026-12-24 に公開中の LP（<https://specdojo.org>）で「2 問だけを聞きます」と表示されることを確かめた。0.20.0 の Quick Start ガイドは「言語・provider・ニックネームの 3 問だけ」としている

## 3. 完了条件

- 変えるのは specdojo-lp の `src/components/sections/GetStarted.astro` と `CHANGELOG.md` だけである。
- 対話式の init の説明が、言語・provider（使う AI）・ニックネームの 3 問を聞く内容になっている。答えた言語が、以後の画面・型・CLI が書く文に使われることを短く添える。「2 問だけ」という説明が残っていない。
- コマンドだけで進める手順のコマンドと、ほかの文言は変えない。
- `CHANGELOG.md` の `## Unreleased` に、0.20.0 の init に合わせた変更を 1 行書く。公開済みの節は変えない。
- specdojo-lp の `main` から切った `hotfix/init-three-questions` に統合する。作りかけの英語版が入っている `develop` からは切らない。公開の後に `develop` へ取り込む（orchestrator が行う）。
- specdojo-lp の format-check・lint-md・lint-ts・typecheck・build が親の検証として通る。executor には流させない。
- push と公開は、そのつど利用者の承認を得て行う。公開の後に `https://specdojo.org` で 3 問の説明になっていることを orchestrator が確かめる。

## 4. 作業内容

| No  | 作業                                     | 担当                  | 状態 | メモ |
| --- | ---------------------------------------- | --------------------- | ---- | ---- |
| 1   | init の説明を 3 問に直す                 | DEV                   | open | -    |
| 2   | 差分と検査を確かめる                     | specdojo-orchestrator | open | -    |
| 3   | 利用者の承認を得て公開し、表示を確かめる | specdojo-orchestrator | open | -    |
| 4   | 公開した変更を develop へ取り込む        | specdojo-orchestrator | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
