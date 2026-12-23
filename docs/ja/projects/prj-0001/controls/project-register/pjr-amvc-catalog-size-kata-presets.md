---
specdojo:
  id: prj-0001:pjr-amvc-catalog-size-kata-presets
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
  registered_at: "2026-12-23T14:01:59Z"
  due_on: "2026-12-31"
  block_reason: executor rate limit reached
  derived_from:
    - PJR-5TZS
---

# PJR-AMVC 成果物カタログの規模の選択を、規模別の型の組に合わせる

## 1. 概要

catalog scaffold --size の small が 26 件の文書を作り、小さく始める組になっていない。PJR-5TZS で決めた小 5・中 10・大 15 の組に合わせ、いまの全部入りは full として残す

## 2. 入力

- 2026-12-23 に indie が PJR-5TZS の小・中・大の組を採用し、既存の規模の選択をこの組に合わせることと、全部入りを full として残すことを承認した
- 2026-12-23 の実測: small 26 件、medium 57 件、large 62 件。small には prj-issues-and-approach と登録簿が無く、名前が要る br はどの規模でも作られない
- 組の対象・選ぶ目安・広げる目安は PJR-5TZS の対応結果にある

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。

- `catalog scaffold --size` と `init --catalog` の規模が、次の組になる。大きい組は小さい組を含む。`full` を新しく足し、いまの `large` と同じ全部入りにする。

| 規模     | 足す型                                                                                                     |
| -------- | ---------------------------------------------------------------------------------------------------------- |
| `small`  | `prj-overview`・`prj-issues-and-approach`・`br`・`sf-index`・登録簿（`pjr-index` と、登録簿に要る文書）    |
| `medium` | `prj-scope`・`sf`・`uis`・`nfr-index`・`bac`                                                               |
| `large`  | `sysd-index`・`ifx-index`・`dmd-index`・`atc-index`・`trc-requirements-to-specs`                           |
| `full`   | 残りすべて。いまの `large` で作られる文書が 1 件も減らない（直す前と後の一覧を比べた結果を対応結果に書く） |

- `large` の 5 種は、それぞれの型が前提にする文書（`depends_on` と rulebook）を確かめ、足りない前提があれば、同じ組に足すか参照を外すかを決めて理由を書く。カタログの雛形に無い型（`atc-index`・`trc-requirements-to-specs` など）は、載せる場所を決めて足す。
- 組に入らない文書への `depends_on` が、作ったカタログに残らない。作ったカタログが `catalog validate` を通る。中身の無い `dct-*.yaml` を作らない。
- `br`・`sf`・`uis`・`bac` のように名前を決めないと作れない文書は、黙って抜かさず、どの文書が残っていて、どう足すか（コマンドの例を含む）を画面で案内する。案内は `output_locale` の言語で出す。
- カタログの雛形の `min_size` を、日本語版 `cli:docs/ja/specdojo/templates/dct-*-template.yaml` と英語版 `cli:docs/en/specdojo/templates/dct-*-template.yaml` の両方で直し、2 つの版の値が同じことをテストで確かめる。`min_size` を書いていないものが `small` に入る今の決まりは、書き忘れで小さい組が膨らまないように見直す。
- すでに作ったカタログは変わらない。`dct-index.yaml` の `size` が `large` の既存のプロジェクトで `catalog scaffold` を流したときの動き（足りない文書を足すか、何も変えないか）を確かめ、いまより文書が減ったり消えたりしない。`size` の schema と検査は `full` を受ける。
- 4 つの規模それぞれで作られる文書の一覧を、テストで固定する。
- `cli:docs/ja/specdojo/rulebooks/dct-index-rulebook.md`・`cli:docs/ja/specdojo/rulebooks/dct-rulebook.md`・`cli:docs/ja/specdojo/references/command-reference-deliverables.md`・`cli:docs/ja/specdojo/references/command-reference-setup.md`・`cli:docs/ja/specdojo/guides/waza-guide.md` と、それぞれの英語版の説明を合わせる。規模ごとに、対象・選ぶ目安・次へ広げる目安を 1 か所に表で書き、ほかはそこを参照する。シビックテック入門ガイドの「入門の型の組」と `small` が同じことを書く。
- 直すコードは `cli:src/catalog/` と `cli:src/init/init.ts` の規模の選択だけにする。`CHANGELOG.md` は変えない。保護された設定は変えない。前より少なく作られることを含め、CHANGELOG に書く事項を対応結果に書く。
- 整形・lint・関係する単体テストが通る。流せない検査は親の検証とオーケストレーターに任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。全件のテストも validations に載せない。一時ファイルを残さない（消せなかったものは、パスを申し送りに書けばよい）。

## 4. 作業内容

| No  | 作業                                       | 担当 | 状態 | メモ |
| --- | ------------------------------------------ | ---- | ---- | ---- |
| 1   | いまの一覧を取り、文書ごとの規模を決める   | DEV  | open | -    |
| 2   | 雛形とコードを直し、足し方の案内を出す     | DEV  | open | -    |
| 3   | テストと、日本語版・英語版の説明を合わせる | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
