---
specdojo:
  id: prj-0001:pjr-8qpr-docs-site-menu-missing
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: BA
  registered_at: "2026-12-19T23:30:31Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-20T00:50:49Z"
  conclusion: 文書サイトのメニューに guide 3 件・standard 4 件と deprecated の guide 2 件を載せ、「技で回す」を 5 群に分けた。docs:build で確かめ、cli の develop に取り込んだ。
---

# PJR-8QPR 文書サイトのメニューに載っていない guide・standard 7 件を載せる

## 1. 概要

guide 3 件（coordinator-orchestrator・job-sequence・record-event-versioning）と standard 4 件（exec-human-finalize・job-definition・philosophy-authoring・schema-versioning）が文書サイトのメニューに無い。メニューに載せ、詰め込みすぎの「技で回す」の群の分け方も見直す。

## 2. 入力

- 12/20 の読み取りの見直しで見つけた。壊れた wikilink は 0 件（420 id）。
- coordinator-orchestrator は experimental。載せる場所と experimental の示し方を決める。

## 3. 完了条件

- specdojo-cli の文書サイトのメニュー（`packages/docs-site/.vitepress/sidebar-config.ts`）に、guide 3 件（coordinator-orchestrator・job-sequence・record-event-versioning）と standard 4 件（exec-human-finalize・job-definition・philosophy-authoring・schema-versioning）を載せる。
- 載せる群は、各文書の内容と、同じ群の既存の文書との並びから決め、決めた理由を個票の対応結果に書く。
- coordinator-orchestrator は experimental であることがメニューの表示名か文書の冒頭で分かるようにする。示し方は既存の experimental の機能の書き方に合わせる。
- 「技で回す」の群は、載せる文書が増えても一覧で探せるように分け方を見直す。分けるかどうかと分け方は executor が決め、理由を対応結果に書く。既存の文書をメニューから外さない。
- メニューに載っていない guide・standard・reference・philosophy が、意図して外したもの以外に残っていないことを確かめ、残りと外す理由を対応結果に書く。
- 検査: specdojo-cli で `npm run typecheck`、`npm run lint:ts`、`npm run docs:build` を通す（親の検証で）。
- CHANGELOG は変えない。個票の対応結果の「CHANGELOG に書く事項」の小節に区分と行の文案を書く。

## 4. 作業内容

| No  | 作業                                                    | 担当 | 状態 | メモ                                                                                                 |
| --- | ------------------------------------------------------- | ---- | ---- | ---------------------------------------------------------------------------------------------------- |
| 1   | メニュー未掲載の文書を洗い出す                          | BA   | done | guides 31 件・standards 16 件・references 5 件・philosophy 2 件を `sidebar-config.ts` と突き合わせた |
| 2   | `sidebar-config.ts` に 7 件を載せ「技で回す」を分け直す | BA   | done | cli の `packages/docs-site/.vitepress/sidebar-config.ts`                                             |
| 3   | 検査（`typecheck`・`lint:ts`・`docs:build`）            | BA   | open | executor は実行せず、親の検証で行う                                                                  |

## 5. 対応結果

### 5.1. 実施内容

`cli:packages/docs-site/.vitepress/sidebar-config.ts` を変更した。

- guide 3 件
  - `coordinator-orchestrator-guide` は「オーケストレーター」群へ、`orchestrator-operation-guide` と並べた。登録簿・routine・project 移行を土台にする統括の設計で、`orchestrator` コマンドの運用と同じ読み手が引くため。
  - `job-sequence-guide` は「定期実行・常時稼働」群へ、`routine-operation-guide` と並べた。夜間・routine から起動する Job の例のため。
  - `record-event-versioning-guide` は「登録簿」群へ、`register-operation-guide`・`project-move-guide` と並べた。登録簿の event と exec のイベントの版、別リポジトリへ記録を移す前後の照合を扱うため。
- standard 4 件は「標準」の群に載せた。`philosophy-authoring-standard` は他の記述標準の並びに、`schema-versioning-standard`・`job-definition-standard`・`exec-human-finalize-standard` は記述標準の後ろ、「人・組織定義」の前に置いた。
- experimental の示し方: 表示名を「統括オーケストレーター設計（experimental）」とした。`command-reference` の安定度の区分が `[experimental]` の印を使うことに合わせた。文書の冒頭は変えていない。
- 「技で回す」の分け方: 技の全体の下を、直下の項目 12 件から次の 5 群へ分けた。既存の文書は外していない。
  - オーケストレーター
  - 登録簿
  - exec（旧「exec共通」を統合）
  - Schedule設計・実行
  - 定期実行・常時稼働
  - 理由: 運用の対象（オーケストレーター・登録簿・exec・Schedule・routine）で探せるようにするため。「exec共通」は exec 運用と同じ対象なので一つにした。

### 5.2. 載せていない文書の確認

- guide・standard・reference・philosophy を突き合わせ、7 件のほかに載っていなかったのは guide 2 件だった。
  - `release-v0-3-0-migration-guide` と `timeline-design-guide` は、どちらも `status: deprecated`。
  - 意図して外したものではなかったので、既存の「標準」の旧（deprecated）群の書き方に合わせ、「付録」配下の「旧（deprecated）」群に載せた。
- reference・philosophy に載っていない文書は無い。

### 5.3. CHANGELOG に書く事項

- 区分: Changed（文書サイト）
- 文案: 文書サイトのメニューに、統括オーケストレーター設計・順次実行 Job の例・記録のイベントの版と移行の guide 3 件と、考え方記述・Schema 版管理・Job 定義・Human Finalize 実行の standard 4 件を載せた。「技で回す」はオーケストレーター・登録簿・exec・Schedule・定期実行の群に分けた。

### 5.4. 残課題

- `npm run typecheck`・`npm run lint:ts`・`npm run docs:build`（specdojo-cli）は親の検証で行う。

オーケストレーターの確かめ（2026-12-20）: cli の feature/prj-0001/docs-site-menu-missing（f08c111）を別の worktree で docs:build し、成功した（dead link 0 件）。7 件のページが生成され、メニュー（waza-guide のページの sidebar）から 7 件すべてへのリンクがあることを確かめた。typecheck・lint:ts は親の検証で通っている。差分は sidebar-config.ts だけで、既存の文書をメニューから外していない。

## 6. 関連ドキュメント

- [[specdojo:coordinator-orchestrator-guide|統括オーケストレーター設計ガイド]]
- [[specdojo:command-reference|CLIコマンドリファレンス]]
