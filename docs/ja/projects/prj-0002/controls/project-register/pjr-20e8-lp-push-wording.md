---
specdojo:
  id: prj-0002:pjr-20e8-lp-push-wording
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: DEV
  registered_at: "2026-12-25T11:58:38Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-25T12:13:42Z"
  conclusion: LP の push の説明を、承認を得た決まった範囲のブランチに限る内容に日英とも直して公開した
  derived_from:
    - PJR-Z6NM
---

# PJR-20E8 LP の「オーケストレーターは git push を行わない」の説明を今の動きに合わせる

## 1. 概要

LP の始め方にある「オーケストレーターは…git push や破壊的な操作は行いません」という説明が、今の動きとずれている。オーケストレーターは、承認を得れば決まった範囲へ push でき（`guarded-push`）、登録簿の同期を有効にした project では記帳も自動で push される。読む人が誤解しないように、日本語と英語の文を合わせて直す。

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

## 3. 完了条件

- 始め方の説明が、specdojo 0.20.0 の配布のオーケストレーターの動き（承認を得た範囲の push、登録簿の同期の push、直接の `git push`・`main` への push・履歴の書き換えをしないこと）と矛盾しない。
- 直した日本語の文と英語の文を、適用の前に利用者が確かめている。
- 日本語と英語の文が、同じ範囲・条件・強さを述べている。同じ説明がほかの節に残っていない。
- specdojo-lp の format-check・lint-md・lint-ts・typecheck・build が親の検証として通る。
- specdojo-lp の `CHANGELOG.md` の `Unreleased` に 1 行書く。

## 4. 作業内容

| No  | 作業                                                    | 担当                  | 状態 | メモ                                  |
| --- | ------------------------------------------------------- | --------------------- | ---- | ------------------------------------- |
| 1   | 0.20.0 の動きと照らして日英の文を作り、利用者に確かめる | specdojo-orchestrator | done | 2026-12-25 に利用者が日英とも承認した |
| 2   | LP の文と `CHANGELOG.md` を直し、検査と表示を確かめる   | specdojo-orchestrator | done | 利用者の指定で orchestrator が直した  |
| 3   | 利用者の承認を得て公開し、表示を確かめる                | specdojo-orchestrator | done | PR 10 で公開し、表示を確かめた        |

## 5. 対応結果

利用者の指定で orchestrator が直した（2026-12-25、specdojo-lp の `feature/push-wording`）。

- 日本語: 「オーケストレーターは、状態を変える操作を承認を得てから実行します。push は決まった範囲のブランチに限り、main への push や破壊的な操作は行いません。」
- 英語: "The orchestrator executes operations that change state only after obtaining approval. It pushes only to a defined set of branches, and does not push to main or perform destructive operations."
- 0.20.0 の公開文書（オーケストレーター運用ガイド、Git ブランチ標準、コマンドリファレンス）と照らし、矛盾がないことを確かめた。登録簿の同期の push は専用ブランチに限られ、「決まった範囲」に含まれるため、個別には書いていない。
- `format:check`・`lint:md`・`lint:ts`・`typecheck`・`build` が通った。orchestrator が直したため、親の検証の代わりに手元で流した。
- 公開中の HTML との違いは日英の 1 文ずつだけで、同じ説明はほかに残っていない。幅 1280px と 320px で崩れはない。
- `CHANGELOG.md` の `Unreleased` に 1 行書き、公開済みの行を 2026-12-25 の節へ移した。

- 公開: 利用者の承認を得て push し、Pull Request を `main` へマージした（<https://github.com/specdojo/specdojo-lp/pull/10>、74adaf6）。公開された日英のページが、確かめた build と同じであることを確かめた。

## 6. 関連ドキュメント

- [[prj-0002:pjr-z6nm-lp-english-version]]: 公開の前の確かめで、このずれを見つけた項目
