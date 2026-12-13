---
specdojo:
  id: prj-0001:pjr-1d7y-kata-contract-testing-schedule
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-13T12:08:24Z"
  due_on: "2026-12-15"
  block_reason: "executor reported incomplete: dct-kata.yaml に cbt-policy-sample と新しい 4 種類の型（cbt-contracts・cbt-consistency・cbt-smoke・cbt-test-code）の sample を足し、sch-strategy-kata-contract-testing.yaml を作って schedule bui…"
  derived_from:
    - PJR-ZQB8
---

# PJR-1D7Y Contract-Based Testing の型の kata ドメインと strategy・schedule を用意する

## 1. 概要

PJR-878A の決定と cbt-policy（PJR-94D8）に沿って、契約一覧・契約の整合性の確認・smoke・テストの実装の 4 種類の新しい型と cbt-policy の recipe・template を作る schedule（track kata-contract-testing）を、成果物カタログと strategy から用意する

## 2. 入力

- PJR-878A の決定と、土台の型 cbt-policy（cli の feature/kata、rulebook 100・sample 98）の定義・用語・段に従う。新しい型の ID は `cbt-<term>` で並べる（94D8 の申し送り）
- 利用者の判断（2026-12-13、indie）: 土台は todo、残りの型は schedule で作る。rate limit に余裕があるので一気に進める。cli の変更は feature/kata へ統合する

## 3. 完了条件

- `dct-kata.yaml` に、新しい 4 種類の型（契約一覧・契約の整合性の確認・smoke・テストの実装）の sample を成果物として足す。型の ID は `cbt-<term>` で並べ、選んだ ID と理由を個票の対応結果に書く。`cbt-policy-sample` も、recipe・template の段の対象として足す。
- 各成果物の `done_criteria` は、型に共通の条件（rulebook の章立てと必須の表に沿う、sample の作成標準と共通のサンプル文脈に沿う、rulebook の禁止事項に当たらない）に、cbt-policy に沿うこと（定義・用語・段・関門を言い直さず参照する、出典のない下位の用語を作らない、ケースの一覧を書き写さない、grade の数え方で rulebook・sample とも 5,000 字以内）を足し、型に固有の条件を足す。
- `docs/ja/projects/prj-0001/schedule/sch-strategy-kata-contract-testing.yaml` を作り、`schedule build --track kata-contract-testing` で track を生成する。track は手で編集しない。
- 段は、新しい型について rulebook を作る → sample を作る → recipe を作る → template を作る → 型の grade → review とし、`cbt-policy` は recipe と template の段だけにする。新しく作る段に合う approach が無ければ、既存の approach（rulebook-maintenance など）の流用か新しい approach の追加かを決め、理由を対応結果に書く。型ごとの段の鎖が互いに待たずに並べて流れるようにし、`depends_on` は sample が本文で参照する関係だけにする。人の確定は track に入れない。
- 段の説明に、PJR-76N9 の決まり（成果物と sample の本文に文書の役割の割り当てと承認の進み具合を書かない）を入れる。
- 段ごとの agent は strategy の `phase_overrides[].agent` で決める。edit の段は `opus-executor`、review の段は `opus-review-executor`、reporter は `gemma26-reporter` とする。
- この項目では schedule のタスクを実行しない。
- `npm run validate:schema`（`task_suffix` などの文字列が数値に変わっていないことを含む）・`npx specdojo catalog validate`・`npx specdojo exec validate`・`npm run lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。対応結果に「CHANGELOG に書く事項」の小節を作り、影響がなければ「なし」と書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json` など）は変えない。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
