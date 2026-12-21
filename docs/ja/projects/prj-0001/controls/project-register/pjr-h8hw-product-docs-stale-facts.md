---
specdojo:
  id: prj-0001:pjr-h8hw-product-docs-stale-facts
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: ARC
  registered_at: "2026-12-21T21:04:12Z"
  due_on: "2026-12-26"
---

# PJR-H8HW 実装と食い違っている製品の文書 9 件を直す

## 1. 概要

git の push・fetch、公開済みのサイト、データの置き場など、実装や設定と合わない記述を直す

## 2. 入力

- PJR-32DA と PJR-PJHR が、範囲の外で見つけた食い違いの申し送り
- オーケストレーターが、統合の確認と push で見つけた事実から起票した（2026-12-22）

## 3. 完了条件

対象は次のファイルだけとする。

- `cli:docs/ja/product/020-external-interface-specs/ifx-cmd-git-cli.yaml`
- `cli:docs/ja/product/020-external-interface-specs/ifx-cmd-github-cli.yaml`
- `cli:docs/ja/product/030-architecture/010-c4/cnd-specdojo.md`
- `cli:docs/ja/product/030-architecture/020-infrastructure/ifd-specdojo.md`
- `cli:docs/ja/product/090-operations/opr-docs-site-publishing.md`
- `cli:docs/ja/product/040-system-design/sysd-opencode-agent-settings.md`
- `cli:docs/ja/product/010-business-specs/020-data-model/sld-specdojo.md`
- `cli:docs/ja/product/010-business-specs/020-data-model/bdd-job-run.yaml`
- `cli:docs/ja/product/010-business-specs/020-data-model/stsd-task-execution.md`

直すこと（それぞれ、実装と設定を読んで確かめてから直す。申し送りの記述が当たらなければ、直さず理由を書く）:

- git と GitHub の連携仕様: 「SpecDojo は push・fetch を呼ばない」とするが、`cli:src/register/branch-push.ts`・`cli:src/routine/sync.ts`・`cli:src/git/guarded-push.ts` は呼ぶ。呼ぶ操作・相手・条件を書く。
- コンテナ図とインフラ図: 作成済みの `ifx-cmd-git-cli` を未作成と書いている。
- インフラ図と文書サイトの公開手順: projects.specdojo.org の公開前の記述が残る。
- OpenCode の設定の文書: モデルの表に、`project:opencode.json` にある Gemma 4 26B と oMLX のモデルが無い。
- データストア一覧: job run の置き場が旧配置で、足し終えたデータストアを追加の候補として扱っている。
- 業務データ辞書（job run）: 識別子の例が旧形式である。
- 状態遷移（タスク実行）: 作成済みの `bdd-exec-state`・`bdd-exec-event` を未作成と書いている。
- 直した点ごとに、確かめた実装や設定の場所を対応結果に表で書く。人の判断が要る点は決めず、残課題に書く。
- 範囲の外の文書は変えない。`status` は変えない。`CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」を書く。一時ファイルを残さない。
- 整形・lint・関係する単体テストを流す。全件のテストと `docs:build` は親の検証で確かめるので、流せないことだけを理由に incomplete にしない。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
