---
specdojo:
  id: prj-0002:pjr-hswn-lp-init-three-questions
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-24T13:04:25Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-25T11:50:22Z"
  conclusion: 公開中の LP の対話式 init の説明を、0.20.0 の 3 問に直して公開した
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

| No  | 作業                                     | 担当                  | 状態 | メモ                                                             |
| --- | ---------------------------------------- | --------------------- | ---- | ---------------------------------------------------------------- |
| 1   | init の説明を 3 問に直す                 | DEV                   | done | LP の説明と変更履歴を更新した。                                  |
| 2   | 差分と検査を確かめる                     | specdojo-orchestrator | done | 対応結果の「公開の記録」                                         |
| 3   | 利用者の承認を得て公開し、表示を確かめる | specdojo-orchestrator | done | PR 8 で公開し、表示を確かめた                                    |
| 4   | 公開した変更を develop へ取り込む        | specdojo-orchestrator | done | 英訳（PJR-ZJKM）の前に原文をそろえるため、公開より先に取り込んだ |

## 5. 対応結果

LP の対話式 init を言語・provider・ニックネームの 3 問に直し、選択した言語の用途と 0.20.0 対応を記載した。対象は `specdojo-lp:src/components/sections/GetStarted.astro` と `specdojo-lp:CHANGELOG.md`。LP の検査は親 runner が実行する。

作業用ブランチには `main` との差分が既にあるため、オーケストレーターは今回の変更だけを `main` 起点の `hotfix/init-three-questions` へ統合する。push と公開はそれぞれ利用者の承認を得て行い、公開後の表示確認と `develop` への取り込みを行う。

### 5.1. 公開の記録（orchestrator、2026-12-25）

- 変えたのは完了条件の 2 ファイルだけだった。hotfix の版で `format:check`・`lint:ts`・`typecheck`・`build` が通り、`lint:md` は親の検証で通った。英語のページは含まない。
- 利用者の承認を得て `hotfix/init-three-questions` を push した。利用者の依頼で orchestrator が Pull Request を作り、`main` へマージした（<https://github.com/specdojo/specdojo-lp/pull/8>、d2f25ec）。
- 公開の後に <https://specdojo.org> を開き、3 問の説明と、選んだ言語の用途の文が出ることを確かめた。

## 6. 関連ドキュメント

- [[prj-0002:pjr-z6nm-lp-english-version]]: 0.20.0 との違いを見つけた項目
