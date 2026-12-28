---
specdojo:
  id: prj-0001:pjr-qz03-based-on-range-standard
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-28T02:38:20Z"
  due_on: null
  completed_at: "2026-12-28T05:02:25Z"
  conclusion: based_on に書ける範囲の決まりをドキュメントメタ情報標準に 1 か所で定め、37 の rulebook から参照し、catalog validate の文と検査のコマンドを直した
  derived_from:
    - PJR-B1WJ
  commit_type: fix
  commit_scope: kata
---

# PJR-QZ03 based_on に書ける範囲の決まりを標準に書き、型から参照する

## 1. 概要

勧められた根拠を書くと検査で止まる型が多いため、決まりを標準に書いて型から参照する。動かない検査のコマンドも直す。

## 2. 入力

- 由来: PJR-B1WJ の残課題
- 成果物カタログの検査は、`based_on` に書いた文書が `depends_on` をたどった範囲に入ることを求める。この決まりが文書の標準に無く、多くの型の rulebook が、範囲の外の根拠を勧めている。型ごとに足すより、標準に 1 か所書いて参照するほうが漏れない
- `bdd`・`pm-members`・`ifx-file` の rulebook とドキュメントメタ情報標準が、利用者のリポジトリに無い script を案内している。`gl` は PJR-B1WJ で直した
- 入れる版: 0.23.0

### 2.1. 範囲を知らずに間違える型（PJR-B1WJ の写し）

rulebook の `based_on` の説明に範囲の注意が無く、勧める根拠が同梱カタログの `depends_on` の推移閉包に入らない型を挙げる。rulebook の行とカタログを目で突き合わせた結果で、実際のエラーは起こしていない。エラーになるのは、根拠の成果物も同じプロジェクトのカタログに載せた場合である。

| 型                                                                                                                                        | 勧める根拠                                          | 同梱カタログの `depends_on`                                                 |
| ----------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- | --------------------------------------------------------------------------- |
| `cop-index`                                                                                                                               | 切替判断に使った成果物（例は無い）                  | `mip-index`・`mtp-index`。`opd-*`・`nfr-*`・`dmd-<term>` は外               |
| `otp-index`                                                                                                                               | 作成済み文書（例の `cop-index` は範囲の中）         | `cop-index`。監視や体制の根拠になる `opd-*` は外                            |
| `dmd`                                                                                                                                     | `br-*`・`nfr-*`                                     | `dmd-index`                                                                 |
| `opd`・`opr`                                                                                                                              | `opd` は `nfr-*`・`sac-*`・`br-*`、`opr` は `nfr-*` | `opd-index`、`opr-index`                                                    |
| `bes-index`                                                                                                                               | 概念データフロー図（全体概要）                      | なし                                                                        |
| `br`・`uis`・`bds`                                                                                                                        | 先行成果物、業務プロセス・機能・イベント            | なし                                                                        |
| `nfr-index`                                                                                                                               | 業務仕様・アーキテクチャ方針・運用方針              | なし                                                                        |
| `nfr-availability`・`nfr-integrity`・`nfr-maintainability`・`nfr-operations`・`nfr-performance`・`nfr-reliability`・`nfr-security-safety` | 業務や規程などの根拠文書                            | `nfr-index`                                                                 |
| `cbt-policy`                                                                                                                              | 受入条件・非機能要件・I/F 仕様                      | なし                                                                        |
| `cbt-contracts`・`cbt-consistency`・`cbt-smoke`                                                                                           | 契約や突き合わせの正本                              | `cbt-*` だけ                                                                |
| `sysd-index`・`tsd-index`・`tsd`・`ifd-mermaid`                                                                                           | 直接の根拠、上位設計、上位構成図                    | なし                                                                        |
| `cdfd-overview`                                                                                                                           | 目的・範囲・業務要求の根拠                          | 同梱カタログは `cdfd-_TERM_` で、なし                                       |
| `prj-stakeholder-register`                                                                                                                | 憲章                                                | `prj-overview`。憲章がこの文書に依存するため、`depends_on` へ足すと循環する |
| `prj-assumptions-constraints-dependencies`                                                                                                | 憲章                                                | `prj-scope`                                                                 |
| `pm-communication-plan`                                                                                                                   | ステークホルダー登録簿                              | `pm-plan`                                                                   |

- 同梱カタログに載っていないが、カタログへ足すと同じことが起きうる型は、`cop`（例に `dmd-*` がある）・`otp`・`tsp-index`・`etc-index`・`stc-index`・`sysd`・`dss`・`cdr` である。`atc-index`・`itc-index`・`utc-index` には注意がある。
- 根は、検査の決まりが [[specdojo:document-metadata-standard|ドキュメントメタ情報標準]] と [[specdojo:rulebook-authoring-standard|Rulebook 記述標準]] に無いことにある。型ごとに足すより、標準に 1 か所書いて参照するほうが漏れない。

## 3. 完了条件

- `based_on` に書ける範囲の決まりが、文書の標準に 1 か所あり、カタログを使う場合と使わない場合を分けてある。範囲の外の成果物を根拠にするときに、先に `depends_on` へ足すことも書いてある。
- 2.1 の型の rulebook から、その決まりを参照してある。型ごとに違う注意が要る場合（足すと依存が循環する `prj-stakeholder-register` など）は、扱いの案を対応結果に書いてある。
- 検査のエラーの文から、直し方がわかる。わからなければ直してある。
- `bdd`・`pm-members`・`ifx-file` の rulebook とドキュメントメタ情報標準の検査のコマンドが、利用者のリポジトリで動く。使い捨てのリポジトリで確かめてある。
- ドキュメントメタ情報標準に残る一覧の略号 `BEL` を、一覧の型の呼び方に合わせてある。
- 確定済みの型は、上の直しの行だけを直す。英語版をそろえ、翻訳元のハッシュを更新してある。
- 文書の `status`・`CHANGELOG.md`・保護された設定は変えない。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ                                                                                                                               |
| --- | -------------------------------------- | ---- | ---- | ---------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 由来の項目の対応結果を読み、再現を試す | DEV  | done | `PJR-B1WJ` の対応結果・同梱カタログ・`validateBasedOn` の実装を突き合わせ、使い捨てのリポジトリで検査コマンドの成否を確かめた      |
| 2   | 直してテストを足す                     | DEV  | done | 標準・日英の rulebook・`catalog validate` のエラー文を直し、エラー文の単体テストと使い捨てのリポジトリで確かめる統合テストを足した |
| 3   | 対応結果にまとめる                     | DEV  | done | 実施内容、確かめたこと、型ごとの扱いの案、CHANGELOG に書く事項、残課題をまとめた                                                   |

## 5. 対応結果

[[specdojo:document-metadata-standard|ドキュメントメタ情報標準]] に `based_on` に書ける範囲の決まりを 1 か所定義して 2.1 の 37 本の rulebook から参照し、`catalog validate` のエラー文と `bdd`・`pm-members`・`ifx-file`・同標準の検査コマンド、および略号 `BEL` を日英ともに直してテストを足した。

### 5.1. 実施内容

- [[specdojo:document-metadata-standard|ドキュメントメタ情報標準]]（日英）:
  - 「`based_on` に書ける範囲」（`6.4`）を追加し、成果物カタログを使わない場合（実在する作成済み文書の ID をそのまま書ける）と使う場合（`kind: work` の成果物に対する同じプロジェクトのカタログ成果物の `depends_on` 推移閉包検査、範囲外の成果物を直接の根拠にするときの `depends_on` への先行追加、足すと依存が循環するときの本文参照への切り替え、カタログ外文書・登録項目の個票・他プロジェクト・型の文書の対象外）を分けて明記した。
  - `6.3` に残っていた一覧の略号 `BEL` を、一覧の型の呼び方に合わせて `BES Index` に直した。
  - `2`・`2.4`・`10. バリデーション` の検査コマンドとプラグイン名を、利用者のリポジトリでそのまま動く `npx specdojo-docs-lint`（`markdownlint "docs/**/*.md"`、`remark "docs/**/*.{md,mdx}" --quiet --frail`、`yaml-schema --modeline`、`yaml-schema --schema <schema-path> --data <file>`）と公開 export（`@specdojo/docs-lint/remark/...`）に改めた。
- 2.1 の型の rulebook（表の 29 本と同節箇条書きの 8 本の計 37 本。英語版のある 34 本は日英とも）:
  - 「推奨 Frontmatter 項目」の `based_on`（または `specdojo.based_on`）の説明列から、[[specdojo:document-metadata-standard|ドキュメントメタ情報標準]] の「`based_on` に書ける範囲」を参照した。確定済みの型はその行だけを直した。
- `bdd`・`pm-members`・`ifx-file` の rulebook（日英）:
  - `npm run validate:schema:file` と `npm run validate:schema` を、`npx specdojo-docs-lint yaml-schema --schema ...` と `npx specdojo-docs-lint yaml-schema --modeline` に直した（確定済みの型のため該当行のみ変更）。
- `specdojo catalog validate` のエラー文とテスト:
  - `cli:src/catalog/build-references.ts` と `cli:src/catalog/messages/ja.ts`・`en.ts` の `basedOn.outsideClosure` で、カタログのこの項目の `depends_on` に足す `local_id` と、足すと依存が循環するときは `based_on` から外して本文で参照する旨を示すようにした。スナップショット（`cli:tests/fixtures/catalog-locale/ja-validate.snap`・`en-validate.snap`）を更新し、`cli:tests/src/catalog/based-on.test.ts` に日英のテストを足した。
- 使い捨てのリポジトリで検査コマンドを確かめる統合テスト:
  - `cli:tests/docs/specdojo/documented-lint-commands.integration.test.ts` を追加し、`cli:vitest.docs.config.ts` にも登録した。
- 英語版と翻訳元のハッシュ:
  - 変更した英語版 38 ファイル（標準 1 本、rulebook 37 本）をそろえ、`translated_from` の `source_hash` と `date` を更新した。
- 文書の `status`・`CHANGELOG.md`・保護された設定は変えていない。

### 5.2. 確かめたこと

- 使い捨てのリポジトリでの動作確認: `specdojo` と `@specdojo/docs-lint`（および remark の直接依存）だけを `node_modules` に置き、独自の `package.json` script を持たない使い捨てディレクトリ（OS の一時領域）で、`bdd`・`pm-members`・`ifx-file` の rulebook と [[specdojo:document-metadata-standard|ドキュメントメタ情報標準]] の本文から取り出した全コマンドを `npx --no-install` で実行した。日英とも、正常データで終了コード 0、スキーマ違反・`type` 不一致・未閉じタグ（`MD063`）の異常データで終了コード 1 になることを確かめた。その過程で `markdownlint "**/*.md"` は `.markdownlintignore` の無いリポジトリで `node_modules` 配下も走査することを確認し、標準のコマンドは `"docs/**/*.md"` とした。
- 翻訳と参照表の確認: 変更した英語版 38 ファイルに対する `specdojo-docs-lint translation-structure` が error 0 件、`index stale-translations` が 469 件すべて fresh（stale 0 件）であることを確かめた。

### 5.3. 型ごとに違う注意が要る場合の扱いの案

確定済みの型や同梱の雛形に踏み込む判断が要るものについて、扱いの案を整理する。

| 対象                                                   | 起きること                                                                                                                                                                                                                                                            | 扱いの案                                                                                                                                                                                                                                                                          |
| ------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `prj-stakeholder-register`（確定済み）                 | 同梱カタログ（`dct-project-definition-template.yaml`）と `prj-charter-template.md` は `prj-overview` → `prj-stakeholder-register` → `prj-charter` の順だが、rulebook の `based_on` は「概要・憲章など」を例示する。`depends_on` に `prj-charter` を足すと循環する     | **案 A（推奨）**: 同梱カタログと template の順にそろえ、rulebook の `based_on` の例示から「憲章」を外す（憲章との関係は本文の参照で扱う）。**案 B**: 憲章を先に作る流儀を既定にする場合、同梱カタログと両 template の依存の向きを逆にする（既存文書への影響が大きい）             |
| `pm-communication-plan`（および `pm-organization`）    | 両方の成果物 template が初期値の `based_on` に `_PROJECT_ID_:prj-stakeholder-register` を持つ一方、`dct-project-management-template.yaml` の `depends_on` には入っておらず、両方の雛形をそのまま展開すると `catalog validate` で止まる（いずれも `--size full` 対象） | **案 A（推奨）**: `dct-project-management-template.yaml`（`draft`）の `pm-organization` の `depends_on` に `prj-stakeholder-register` を足す（循環せず、`pm-plan` 経由で `pm-communication-plan` の推移閉包にも入る）。**案 B**: 両成果物 template の初期値の `based_on` から外す |
| `prj-assumptions-constraints-dependencies`（確定済み） | rulebook は「スコープ・憲章など」を例示し、同梱カタログは `depends_on: [prj-scope]` のみ（`prj-charter` を足しても循環はしない）                                                                                                                                      | 憲章を根拠にするプロジェクトだけカタログの `depends_on` に `prj-charter` を足す運用（今回の標準の規則どおり）とし、同梱カタログは変えない                                                                                                                                         |
| `cdfd-overview`（確定済み）                            | `dct-data-flow-template.yaml` には `cdfd-_TERM_`（`depends_on: []`）しか無く、一方で `cdfd-template.md`・`cdfd-uc-template.md` は `based_on: [cdfd-overview]` を初期値に持つ                                                                                          | `dct-data-flow-template.yaml` に `cdfd-overview` を加えるか、またはプロジェクトで `cdfd-overview` をカタログに足す際に各 `cdfd-<term>` の `depends_on` へ `cdfd-overview` を入れ、`cdfd-overview` が `prj-overview` 等を根拠にする場合はその `depends_on` にも足す旨を案内する    |
| `dmd`・`opd`・`opr`（`draft`）                         | 3 本とも `based_on` の例に `issue-*` があるが、課題の正本は登録簿の個票（`pjr-xxxx-<topic>`）であり `issue-*` は解決できない。また `dct-operations-template.yaml` の `opr-_TERM_` は `depends_on: [opr-index]` のみで個別 `opd-<term>` が閉包に入らない               | 3 本の確定前の見直しで `issue-*` の例を登録項目の個票 ID に改め、`dct-operations-template.yaml` の `opr-_TERM_` またはプロジェクト別展開で対応する `opd-<term>` を `depends_on` に含める                                                                                          |
| 対象別の正本（`_TERM_` 等）を根拠にする型全般          | `cbt-*`・`bes-index`・`br`・`uis`・`bds`・`nfr-*`・`sysd-index`・`tsd-*`・`ifd-mermaid`・`cop-index`・`otp-index` などは、上流の具体的な `local_id` がプロジェクトの分割単位ごとに決まるため同梱カタログに固定で書けない                                              | 同梱カタログの雛形は最小の固定依存にとどめ、各プロジェクトでカタログを具体化するとき（`dct-plan-<domain>.yaml` または手編集）に、実際に `based_on` に書く上流成果物を `depends_on` へ加える（今回の標準の規則と `catalog validate` のエラー文で案内済み）                         |

### 5.4. CHANGELOG に書く事項

- 区分「修正」: 「ドキュメントメタ情報標準に、`based_on` に書ける範囲（成果物カタログを使う場合の `depends_on` の推移閉包と、範囲外の成果物を根拠にするときの `depends_on` への追加・循環時の扱い）を明記し、37 種の rulebook から参照するようにしました。あわせて、`specdojo catalog validate` のエラー文に、カタログの `depends_on` へ足す `local_id` と循環時の対処を示すようにしました。」
- 区分「修正」: 「`bdd`・`pm-members`・`ifx-file` の rulebook とドキュメントメタ情報標準が案内する検査コマンドを、利用者のリポジトリでそのまま動く `npx specdojo-docs-lint` の形に直しました。また、ドキュメントメタ情報標準に残っていた業務イベント一覧の旧略号 `BEL` を `BES Index` にそろえました。」

### 5.5. 残課題

- 「5.3. 型ごとに違う注意が要る場合の扱いの案」に挙げた、確定済みの型や同梱の template・カタログ雛形の見直し（`prj-stakeholder-register` の例示、`pm-communication-plan`・`pm-organization` のカタログ依存または template 初期値、`dmd`・`opd`・`opr` の `issue-*` 例示など）。
- 完了条件の対象外である他の rulebook（`pm-roles-rulebook.md` の `npm run validate:schema:file`、および `mtp`・`cop`・`cop-index`・`bps` などの `npm run lint:*`）と、[[specdojo:docs-editing-guide|ドキュメント編集ガイド]] の `npx specdojo-docs-lint markdownlint "**/*.md"`（`.markdownlintignore` が無い場合に `node_modules` も走査する点）は、本項目の範囲外のため変更していない。

## 6. 関連ドキュメント

- 由来: [[prj-0001:pjr-b1wj-kata-pre-confirm-fixes-2]]
- 更新した標準: [[specdojo:document-metadata-standard]]
- 検査コマンドを直した型: [[specdojo:bdd-rulebook]]、[[specdojo:pm-members-rulebook]]、[[specdojo:ifx-file-rulebook]]
- 範囲規則への参照を足した型（37 本）: [[specdojo:cop-index-rulebook]]、[[specdojo:otp-index-rulebook]]、[[specdojo:dmd-rulebook]]、[[specdojo:opd-rulebook]]、[[specdojo:opr-rulebook]]、[[specdojo:bes-index-rulebook]]、[[specdojo:br-rulebook]]、[[specdojo:uis-rulebook]]、[[specdojo:bds-rulebook]]、[[specdojo:nfr-index-rulebook]]、[[specdojo:nfr-availability-rulebook]]、[[specdojo:nfr-integrity-rulebook]]、[[specdojo:nfr-maintainability-rulebook]]、[[specdojo:nfr-operations-rulebook]]、[[specdojo:nfr-performance-rulebook]]、[[specdojo:nfr-reliability-rulebook]]、[[specdojo:nfr-security-safety-rulebook]]、[[specdojo:cbt-policy-rulebook]]、[[specdojo:cbt-contracts-rulebook]]、[[specdojo:cbt-consistency-rulebook]]、[[specdojo:cbt-smoke-rulebook]]、[[specdojo:sysd-index-rulebook]]、[[specdojo:tsd-index-rulebook]]、[[specdojo:tsd-rulebook]]、[[specdojo:ifd-mermaid-rulebook]]、[[specdojo:cdfd-overview-rulebook]]、[[specdojo:prj-stakeholder-register-rulebook]]、[[specdojo:prj-assumptions-constraints-dependencies-rulebook]]、[[specdojo:pm-communication-plan-rulebook]]、[[specdojo:cop-rulebook]]、[[specdojo:otp-rulebook]]、[[specdojo:tsp-index-rulebook]]、[[specdojo:etc-index-rulebook]]、[[specdojo:stc-index-rulebook]]、[[specdojo:sysd-rulebook]]、[[specdojo:dss-rulebook]]、[[specdojo:cdr-rulebook]]
