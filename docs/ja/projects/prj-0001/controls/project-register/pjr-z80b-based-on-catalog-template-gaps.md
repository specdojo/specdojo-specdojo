---
specdojo:
  id: prj-0001:pjr-z80b-based-on-catalog-template-gaps
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: DEV
  registered_at: "2026-12-28T05:02:46Z"
  completed_at: "2026-12-28T17:08:02Z"
  conclusion: 同梱のカタログ・雛形と型の例の食い違いを直し、4 つの大きさと日英の 8 通りで catalog validate がエラー 0 件になった。0.23.0 に入る。
  derived_from:
    - PJR-QZ03
  depends_on:
    - PJR-BDKR
---

# PJR-Z80B based_on と同梱のカタログ・雛形の食い違いを直す

## 1. 概要

同梱のカタログと template をそのまま展開すると、pm-organization・pm-communication-plan で catalog validate が止まる（大きい構成）。ほかにも、ステークホルダー登録簿の rulebook が、足すと循環する憲章を根拠の例に挙げているなど、型と雛形の食い違いが残る。確定済みの型を含むため、直し方は利用者の承認を得てから流す。

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

- 2026-12-28、indie が案 A（同梱カタログの順を正とし、型の側の例から食い違うものを外す）を承認した。案が 1 つの行は、その案で直す
- 入れる版は 0.23.0。型の多くを 0.23.0 で直して確定しており、パッチで同じ行を直すと取り込みで衝突するため
- `issue-*` の例は PJR-FCGR で、検査のコマンドは PJR-YTRC で直してある。残りが無いことだけを確かめる
- PJR-Y7TN・PJR-Q6ET・PJR-P6D6・PJR-FCGR の後に確定した型が多い。確定済みの型は、該当する行だけを直す

## 3. 完了条件

- 由来の PJR-QZ03 の対応結果「型ごとに違う注意が要る場合の扱いの案」の各行を、案 A（推奨）か、案が 1 つの行はその案で直してある。利用者が別の案を選んだ行は、その案に従う
- 同梱のカタログと template を展開した使い捨てのリポジトリで、`catalog validate` が `based_on` の範囲のエラーを出さない（小・中・大の大きさで確かめる）
- `dmd`・`opd`・`opr` の `issue-*` の例を、登録項目の個票の ID に直してある
- PJR-QZ03 の残課題にある、`pm-roles`・`mtp`・`cop`・`cop-index`・`bps` の検査のコマンドが、利用者のリポジトリで動く形になっている
- 確定済みの型は、該当する行だけを直す。英語版と翻訳元のハッシュをそろえる
- 文書の `status`・`CHANGELOG.md`・保護された設定は変えない。対応結果に「CHANGELOG に書く事項」を書く。全件のテストと lint は親の検証で確かめる

## 4. 作業内容

| No  | 作業                                              | 担当 | 状態 | メモ                                                                                   |
| --- | ------------------------------------------------- | ---- | ---- | -------------------------------------------------------------------------------------- |
| 1   | 由来の案と今の型を突き合わせ、エラーを再現する    | DEV  | done | 直す前は小・中・大・全体（`full`）のすべてで `catalog validate` が止まることを確かめた |
| 2   | カタログ・雛形・rulebook を直し、英語版をそろえる | DEV  | done | 対象は「実施内容」の表のとおり。翻訳元のハッシュも更新した                             |
| 3   | テストを足す                                      | DEV  | done | 展開から `catalog validate` までのテストと、`pm-roles` の検査コマンドのテストを足した  |
| 4   | 対応結果にまとめる                                | DEV  | done | 「対応結果」に書いた                                                                   |

## 5. 対応結果

同梱のカタログと雛形を展開した使い捨てのリポジトリで、`catalog validate` が `based_on` のエラーを出さなくなった。変更は `cli` リポジトリの型の日英とテストだけで、実装は変えていない。

### 5.1. 実施内容

| 対象                                       | 直した内容                                                                                                                                               |
| ------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `prj-stakeholder-register`                 | 案 A。rulebook の `based_on` の例から憲章を外した                                                                                                        |
| `pm-organization`・`pm-communication-plan` | 案 A。カタログの `pm-organization` の `depends_on` に `prj-stakeholder-register` を足した。`pm-communication-plan` は `pm-plan` を経て範囲に入る         |
| `prj-assumptions-constraints-dependencies` | カタログは変えない。rulebook の例を「スコープなど」にし、憲章も根拠にするときは先に `prj-charter` を `depends_on` に足すと書いた                         |
| `cdfd-overview`                            | カタログに `cdfd-overview` を加え、`cdfd-_TERM_` の `depends_on` に入れた。案の 2 つの書き方のうち、雛形の `based_on` がそのまま通る方を採った           |
| `opr-_TERM_`                               | カタログの `depends_on` に `opd-_TERM_` を足し、名前が違うときと無いときの直し方を `note` に書いた                                                       |
| `prj-issues-and-approach`                  | 由来の表に無い食い違い。雛形の固定の `based_on` を `_BASED_ON_` に変え、カタログの `depends_on` に `prj-overview` を足した。小・中・大が止まる原因だった |
| `pm-roles`                                 | rulebook の検査のコマンドを `npx specdojo-docs-lint yaml-schema --schema ...` に直した                                                                   |
| 対象別の正本を根拠にする型全般             | 案のとおり変更なし。範囲の決まりは標準と `catalog validate` のエラー文にある                                                                             |

### 5.2. 確かめたこと

- 小・中・大・全体の 4 つの大きさと日英の 8 通りで、`catalog scaffold`（名前を決める文書も含む）、`deliverable scaffold`、`catalog validate` を続けて流し、エラー 0 件になった。直す前は 8 通りとも失敗した。`cli:tests/src/catalog/catalog-sizes.test.ts` に残した。
- `pm-roles` のコマンドは、独自の script を持たない使い捨てのリポジトリで、正しいデータが終了コード 0、`roles` の無いデータが 1 になった。`cli:tests/docs/specdojo/documented-lint-commands.integration.test.ts` に残した。
- `dmd`・`opd`・`opr` に `issue-*` の例は残っておらず、登録簿の個票 `pjr-*` になっている。
- `mtp`・`cop`・`cop-index`・`bps` は、ドキュメントメタ情報標準の `バリデーション` の検査を参照する形になっており、`npm run` の案内は残っていない。
- 翻訳のテストが通り、翻訳元のハッシュに古いものは無い。

### 5.3. CHANGELOG に書く事項

- 区分「修正」: 「同梱の成果物カタログと雛形をそのまま展開すると、`specdojo catalog validate` が `based_on` の範囲のエラーで止まる問題を直しました。`pm-organization`・`prj-issues-and-approach`・`cdfd-<term>`・`opr-<term>` の `depends_on` を補い、`prj-issues-and-approach` の雛形の `based_on` は、カタログの `depends_on` から作るようにしました。」
- 区分「変更」: 「成果物カタログの雛形に `cdfd-overview`（概念データフロー図の全体概要）を加えました。規模 `full` で新しく作るカタログに入ります。作成済みのカタログは変わりません。」
- 区分「修正」: 「`prj-stakeholder-register` と `prj-assumptions-constraints-dependencies` の rulebook の `based_on` の例を同梱カタログの順に合わせ、`pm-roles` の rulebook の検査コマンドを、利用者のリポジトリで動く形に直しました。」

### 5.4. 残課題

- `prj-issues-and-approach` の雛形の本文は、`prj-scope` と `prj-assumptions-constraints-dependencies` へのリンクを固定で持つ。小さい規模ではリンク先の文書が無い。`based_on` の範囲の外なので変えていない。
- `dct-plan-operations.yaml` から `opr-<term>` を作るときに同じ名前の `opd-<term>` が無いと、`depends_on` に無い成果物の名前が残る。計画で `depends_on` を書けば避けられる。`sac-_TERM_` と `bac-_TERM_` など、既存の雛形と同じ動きである。

## 6. 関連ドキュメント

- 由来: [[prj-0001:pjr-qz03-based-on-range-standard]]
- 先に直した項目: [[prj-0001:pjr-fcgr-operations-kata-fixes]]、[[prj-0001:pjr-ytrc-kata-check-commands]]
- 範囲の決まり: [[specdojo:document-metadata-standard]]
- 直した rulebook: [[specdojo:prj-stakeholder-register-rulebook]]、[[specdojo:prj-assumptions-constraints-dependencies-rulebook]]、[[specdojo:pm-roles-rulebook]]
