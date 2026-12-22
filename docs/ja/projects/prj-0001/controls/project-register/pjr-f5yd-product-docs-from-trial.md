---
specdojo:
  id: prj-0001:pjr-f5yd-product-docs-from-trial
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
  registered_at: "2026-12-21T23:29:30Z"
  due_on: "2026-12-26"
  completed_at: "2026-12-22T02:02:45Z"
  conclusion: 試行で見つかった製品の文書の誤り 4 件（handoff の種類、note の完了、受信箱の仕分け、名簿での記録者の確認）を、先の直しの上で実装に合わせて直した。
  derived_from:
    - PJR-9NRN
---

# PJR-F5YD 試行で見つかった製品の文書の誤りを直す（handoff・note・受信箱・名簿）

## 1. 概要

SpecDojo 自身の試行で既存の製品の文書の誤りと分かった 4 件（handoff の種類、note の完了、受信箱と仕分け、名簿の読み取り）を実装に合わせて直す

## 2. 入力

- SpecDojo 自身を題材にした試行（PJR-9NRN、2026-12-22）の比較の結果から

## 3. 完了条件

- PJR-9NRN の比較の結果（`cli:docs/ja/trials/specdojo-itself/trial-comparison.md`、ブランチ `feature/prj-0001/doc-trial-specdojo-itself`）の「既存の側の誤り」のうち、`B-01`・`B-02`・`B-04`・`B-05` を、`cli:docs/ja/product/` の製品の文書で直す。根拠の実装（`cli:src/register/` など）を読み、直した点と根拠を対応結果に表で書く。
  - `B-01`: 登録簿の種類に handoff を足す（分類一覧・辞書・STSD・用語集・BPS の該当箇所）。
  - `B-02`: 用語集の note の扱いを、結論を付けて完了にできる今の実装にそろえる。
  - `B-04`: 受信箱と仕分けを、CDFD と BPS で扱う。`sf-index` の `Q-05` の該当行も直す。
  - `B-05`: register の CDFD で、名簿を読んで記録者を確かめることを書く。
- `B-03`（完了を確定するのは人だけか）は、`bps-register-response` の `U-01` の決定を待つため、変えない。
- 試行の一式（`cli:docs/ja/trials/`）は読むだけで、取り込まない。
- 範囲の外の文書と、保護された設定は変えない。`status` は変えない。`CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」を書く。
- 整形・lint を流す。全件のテストと `docs:build` は親の検証が流す。報告の validations では、全件のテストを `not_applicable` とし、理由に「親の検証が流す」と書く（`not_run` は runner が失敗と扱う）。

## 4. 作業内容

| No  | 作業                                                                                                                                                                             | 担当     | 状態 | メモ                                                                      |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | ---- | ------------------------------------------------------------------------- |
| 1   | `B-01` handoff の種類を足す                                                                                                                                                      | executor | done | 分類一覧・辞書・用語集・BPS・CDFD。STSD と CDSD は PJR-VC91 で直し済み    |
| 2   | `B-02` note の完了を直す                                                                                                                                                         | executor | done | 用語集。CDSD は PJR-VC91 で直し済み                                       |
| 3   | `B-04` 受信箱と仕分けを扱う                                                                                                                                                      | executor | done | CDFD・BPS・`sf-index`・用語集                                             |
| 4   | `B-05` 名簿の読み取りを書く                                                                                                                                                      | executor | done | register の CDFD                                                          |
| 5   | 整形と schema の検査                                                                                                                                                             | executor | done | 全件のテスト・lint は親の検証が流す                                       |
| 6   | develop に取り込んだ PJR-VC91 の直し（cdsd-planning・stsd-register-entry など）の上で、4 件を直し直す。1 回目の直しは取り込みで食い違ったため、ブランチを develop から作り直した | DEV      | done | STSD と `cdsd-planning` は PJR-VC91 の直しで足りており、残る 7 件を直した |

## 5. 対応結果

PJR-VC91 を取り込んだ develop の上で、4 件を実装に合わせて直し直した（2 回目）。`status`、`CHANGELOG.md`、試行の一式、`B-03`（`bps-register-response` の `U-01`）は変えていない。

| ID     | 直した文書と内容                                                                                                                                                                                                                                                        | 根拠の実装                                                                                                                             |
| ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `B-01` | `cdt-register-type`・`bdd-register-entry`・`gl-register` に handoff を追加。`bps-register-required` に type 別経路、`cdfd-register` に受け取り（`T-43`）の委譲を追加。`stsd-register-entry`・`cdsd-planning` は PJR-VC91 で直し済みのため変えていない                   | `src/register/item.ts` の `VALID_TYPES`・`ITEM_TYPE_ALLOWED_STATUSES`、`src/register/update.ts`、`src/register/transition-commands.ts` |
| `B-02` | `gl-register` の note・`register close`・完了を、結論を必須として `done` にできる記述へ変更                                                                                                                                                                             | `src/register/transition-commands.ts` の close、`src/register/update.ts` の `assertTerminalOperationAllowed`                           |
| `B-04` | `cdfd-register` に `P-02-05`（受信箱の仕分け）と例外 `E-02-10`、`bps-register-required` に `T-03`・`S-06`・`E-03`、`cdfd-orchestrator` に委譲を追加。`sf-index` は仕分けを `SF-REG-01` に割り当て、`Q-05` から外した。`gl-register` に受信箱と `register triage` を追加 | `src/register/inbox.ts`、`src/register/triage-command.ts`、`src/orchestrator/inbox-triage.ts`                                          |
| `B-05` | `cdfd-register` のデータストア・図・主要入出力に名簿の読み取りを追加し、記録者を確かめられない場合を例外 `E-02-09` とした                                                                                                                                               | `src/register/core.ts` の `registerEventActor`、`src/shared/specdojo-members.ts` の `resolveRegisterActor`                             |

再開時の確かめ（文書は変えていない）:

- 作業ツリーの `stsd-register-entry`（`handoff` と `T-43`）、`cdsd-planning`（`handoff` の行）、`stsd-routine-run`（`T-12`〜`T-17`）に PJR-VC91 の直しがあり、直した 7 件の `handoff`・`T-43` の記述はこれと合っている。登録簿の文書に競合の印はない。
- 確かめたのは作業ツリーの本文だけである。cli の `git log`・`git diff` は承認待ちで実行できず、develop の履歴に対する差分は見ていない。

確かめ・判断の残り:

- cli のブランチが PJR-VC91 の統合を含むことと、develop との差分が上の 7 件だけであることを、統合の前に git で確かめる。
- 比較の結果（`trial-comparison.md`）の原文は読めていない。cli の作業ツリーになく、別ブランチを読む `git show` が承認待ちで実行できなかった。完了条件の記述と実装から直したため、`B-01`・`B-02`・`B-04`・`B-05` の原文との突き合わせが要る。
- _ASSUMPTION_: 受信箱の仕分けは `P-02` に属するため、`sf-index` では既存の `SF-REG-01` に割り当てた。`Q-05` の判断者は ARC・BA であり、この割り当ての確認が要る。
- 1 回目に足した handoff の再開（`T-44`）は戻していない。develop の `stsd-register-entry` が、handoff の再開の採否を `M-01` の判断待ちとしているため、それに従った。

CHANGELOG に書く事項:

- 製品の文書を実装に合わせた。登録項目の種類 handoff、note の完了、受信箱の仕分け、記録者の名簿での確認を、データモデル・業務フロー・用語集・機能一覧に反映した。

## 6. 関連ドキュメント

- 起票元: [[prj-0001:pjr-9nrn-doc-trial-specdojo-itself]]
- 根拠の決定・実装の記録: [[prj-0001:pjr-2q86-register-type-handoff]]、[[prj-0001:pjr-ca6g-note-closable]]、[[prj-0001:pjr-h9jd-orchestrator-inbox]]
- 先に取り込まれた直し: [[prj-0001:pjr-vc91-product-docs-grade-r5-data]]
- 直した文書: [[cdt-register-type]]、[[bdd-register-entry]]、[[gl-register]]、[[cdfd-register]]、[[cdfd-orchestrator]]、[[bps-register-required]]、[[sf-index]]
