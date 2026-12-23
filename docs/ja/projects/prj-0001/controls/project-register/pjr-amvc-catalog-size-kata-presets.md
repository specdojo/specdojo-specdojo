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
  block_reason: "integrate failed: cli: pre-integration check failed (no repository was integrated in this attempt): cli: merge conflicts with feature/v0.20.0-i18n: docs/en/specdojo/references/command-reference-setup.…"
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

| No  | 作業                                       | 担当 | 状態 | メモ                                          |
| --- | ------------------------------------------ | ---- | ---- | --------------------------------------------- |
| 1   | いまの一覧を取り、文書ごとの規模を決める   | DEV  | done | 5.1 と 5.2                                    |
| 2   | 雛形とコードを直し、足し方の案内を出す     | DEV  | done | 5.3                                           |
| 3   | テストと、日本語版・英語版の説明を合わせる | DEV  | done | 5.4。全件のテストと lint は親の検証で確かめる |

## 5. 対応結果

### 5.1. 規模ごとに作られる文書

| 規模     | カタログに入る文書                                                                                                                       | 名前を決めると入る文書    | 直す前にカタログに入った数 | 直した後の数 |
| -------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- | -------------------------- | ------------ |
| `small`  | `prj-overview`・`prj-issues-and-approach`・`sf-index`・`pjr-index`・`pjr-entry`                                                          | `br`                      | 26                         | 5            |
| `medium` | `small` に `prj-scope`・`nfr-index` を足す                                                                                               | `sf`・`uis`・`bac` を足す | 57                         | 7            |
| `large`  | `medium` に `sysd-index`・`ifx-index`・`dmd-index`・`atc-index`・`trc-requirements-to-specs` と、前提の `mip-index`・`cbt-policy` を足す | 増えない                  | 62                         | 14           |
| `full`   | 雛形のすべて                                                                                                                             | 雛形のすべて              | -（新設）                  | 64           |

直す前の `large` の 62 件は、すべて `full` に残る。増えた 2 件は、雛形に無かった `atc-index` と `trc-requirements-to-specs` である。4 つの規模の一覧は `cli:tests/src/catalog/catalog-sizes.test.ts` で、日本語版と英語版の両方について固定した。

### 5.2. `large` の前提と、載せる場所の判断

| 型                          | 確かめた前提            | 判断と理由                                                                                                                                                                                                                                                    |
| --------------------------- | ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `sysd-index`・`ifx-index`   | 必須の前提なし          | そのまま入れる                                                                                                                                                                                                                                                |
| `dmd-index`                 | `mip-index`・`imp-data` | `mip-index` は同じ組に足す。rulebook が、移行の対象・成功条件・停止許容時間を受け、対象一覧を一致させるよう求めるため。`imp-data` と、`mip-index` の前提の `imp-business` は参照を外す。既存の業務を変えるときの影響調査で、rulebook の必須の根拠ではないため |
| `atc-index`                 | `tsp-index`             | テストの雛形（`dct-test-specs-template.yaml`）に「受入テスト」の章を作って載せた。`tsp-index` は非推奨で雛形にも無いため、テスト方針の後継の `cbt-policy` を前提にし、同じ組に足す                                                                            |
| `trc-requirements-to-specs` | 仕様と `bac`            | 生成物なので、プロジェクト管理の雛形の「管理ビュー」に `kind: generated` で載せた。置き場は rulebook が薦める `controls/generated/traceability/` とし、前提は `sf-index` とした                                                                               |

前提を足したため、`large` が加える型は 5 種でなく 7 種になる。

### 5.3. 動きの変更

- `min_size` を書いていない成果物は `full` だけに入る。章の `min_size` は中の成果物にも効き、成果物の側で小さくはできない。
- 規模に入らない文書への `depends_on` は、その文書の依存先へつなぎ替える（例: `small` の `prj-issues-and-approach` は `prj-overview` に依存する）。
- 作る文書が無い領域のファイルは作らず、`init --catalog` の `dct-index.yaml` にも宣言しない。
- 名前が要る文書は、残っている文書と足すコマンドの例を `output_locale` の言語で示す。
- `size: large` の既存のプロジェクトで `catalog scaffold` を流すと、既存のファイルは変えず、足りないファイルだけを `large` の組で作る。`--force` を付けても、今ある文書が消えるファイルは書き直さず、終了コード 1 で消える文書を示す。
- `catalog scaffold --plan` は、規模の外の型でも plan で採用と決めたものを作る。今のカタログにある文書を plan の判定なしに落とす場合はエラーにする。小さい規模で plan が使えなくなることと、黙って文書が減ることを防ぐためである。

### 5.4. 文書とテスト

- 規模ごとの対象・選ぶ目安・次へ広げる目安は [[specdojo:dct-index-rulebook|成果物カタログ（インデックス）作成ルール]] の「メタ情報と規模の決め方」に表で書き、ほかの文書はそこを参照する。英語版も合わせ、`translated_from` を更新した。
- 完了条件に挙がっていない 2 つの文書も、食い違いをなくすために 1 文ずつ直した。シビックテック入門ガイドに `small` と同じ組であることを書き、`trc-requirements-to-specs` の rulebook の「成果物カタログの管理対象外です」を実態に合わせた。
- 関係する単体テスト（`tests/src/catalog`・`tests/src/init` など 59 ファイル、1033 件）と、`init --catalog small` の直後の build の結合テスト（5 件）が通った。

### 5.5. CHANGELOG に書く事項

- Changed: 「`catalog scaffold --size` と `init --catalog` の `small`・`medium`・`large` を、規模別の型の組（入門の 5 種から始め、段階ごとに足す）に変えた。どの規模も前より少ない文書を作る。これまでの `large` と同じ全部入りは `full` を指定する。作成済みのカタログは変わらない。」
- Added: 「規模 `full` を足した。名前を決めないと作れない文書（`br`・`sf`・`uis`・`bac` など）は、足すコマンドの例を画面に示す。」
- Changed: 「`catalog scaffold --force` は、今のカタログにある文書が消えるファイルを書き直さず、エラーにする。中身の無い `dct-*.yaml` は作らない。」

### 5.6. 申し送り

- `atc-index` の確認: rulebook は 0.18.0 から非推奨で、新しい文書の根拠にしないと書かれている（PJR-7GYB の決定）。完了条件に従って `large` に入れたが、`cbt-contracts` などの後継に替えるかを indie が決める。
- `dmd-index` の確認: PJR-5TZS の表は「データモデル」と書いているが、実際の型は「データ移行設計」である。移行の無いプロジェクトでは `large` でも要らない。データの持ち方を共有する目的なら、別の型に替えるかを indie が決める。
- 直していないコードの文言: `cli:src/commands/init.ts` の `--catalog` の説明と、`cli:src/shared/messages/ja.ts`・`cli:src/shared/messages/en.ts` の `--size <small|medium|large>` に `full` が無い。完了条件が直すコードを `cli:src/catalog/` と `cli:src/init/init.ts` に限っているため残した。指定は `full` も受け付ける。別の todo で `|full` を足す。
- 消せなかった一時ファイル: 前の実行が作った `cli:tmp/amvc/list.ts`（commit の対象外）。
- 保護された設定の変更は不要。

## 6. 関連ドキュメント

- [[prj-0001:pjr-5tzs-kata-presets-by-scale|PJR-5TZS 規模別の kata の組を用意する]]
- [[prj-0001:pjr-7gyb-cbt-switchover|PJR-7GYB]]
- [[specdojo:dct-index-rulebook|成果物カタログ（インデックス）作成ルール]]
- [[specdojo:civic-tech-starter-guide|シビックテック入門ガイド]]
